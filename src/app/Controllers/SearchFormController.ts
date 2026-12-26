import Swal from "sweetalert2";
import type IBGEClientService from "../Services/IBGEClientService";
import type ViaCepClientService from "../Services/ViaCepClientService";
import ButtonForm from "../Support/ButtonFom";
import InputForm from "../Support/InputForm";
import SelectForm from "../Support/SelectForm";
import DataTable, { Api, type Options } from "datatables.net-dt";
import type CEP from "../Support/CEP";
import RadioForm from "../Support/RadioForm";
import DivElement from "../Support/DivElement";
import type LocalStorageService from "../Services/LocalStorageService";

export default class SearchFormController {
  private ufSelect: SelectForm = new SelectForm('#uf', []);
  private cidadeSelect: SelectForm = new SelectForm('#cidades', []);
  private logradouroInput: InputForm = new InputForm('#buscaPorLogradouro')
  private cepInput: InputForm = new InputForm('#buscaPorCEP')
  private buscaEnderecoBotao: ButtonForm = new ButtonForm('#botaoBuscaEndereco')
  private buscaCEPBotao: ButtonForm = new ButtonForm('#botaoBuscaCEP')
  private limparBotao: ButtonForm = new ButtonForm('#limpar')
  private atualizarBotao: ButtonForm = new ButtonForm('#atualizar')
  private radioTipo: RadioForm = new RadioForm('tipoBusca')
  private dataTable: Api<any> | null = null
  private cidadesRequestId = 0;
  private containerBuscaPorEndereco: DivElement = new DivElement('#containerBuscaPorEndereco')
  private containerBuscaPorCEP: DivElement = new DivElement('#containerBuscaPorCEP')

  constructor(private apiIBGE: IBGEClientService, private apiViaCEP: ViaCepClientService, private localStorageService: LocalStorageService) {
    this.init();

  }

  private async setUFSelectOption() {

    const ufs = await this.apiIBGE.getEstados();
    ufs.map(uf => ({ value: uf.id.toString(), text: uf.nome }))
    this.ufSelect.setOptions(ufs.map(uf => ({ value: uf.id.toString(), text: uf.nome })));

  }
  private async setCidadeSelectOption(ufId: string) {
    const requestId = ++this.cidadesRequestId;
    this.cidadeSelect.clearOptions();
    try {
      const cidades = await this.apiIBGE.getCidades(ufId);
      if (requestId !== this.cidadesRequestId) return;
      this.cidadeSelect.setOptions(cidades.map(cidade => ({ value: cidade.id.toString(), text: cidade.nome })));
    } catch (error) {
      if (requestId !== this.cidadesRequestId) return;
      console.error(error);
      void Swal.fire({
        title: 'Não foi possível carregar as cidades',
        icon: 'error',
        text: 'Selecione o estado novamente para tentar carregar as cidades.'
      });
    }
  }

  public getFiltroBuscaEndereco(): { uf: string, cidade: string, logradouro: string } {
    const uf = this.apiIBGE.getSiglaEstadoPorId(this.ufSelect.getValue())?.sigla;
    if (!uf) {
      throw new Error('Para buscar por endereço insira uma UF')
    }
    const cidade = this.apiIBGE.getNomeCidadePorId(this.cidadeSelect.getValue())?.nome;
    if (!cidade) {
      throw new Error('Para buscar por endereço insira uma Cidade')
    }
    const logradouro = this.logradouroInput.getValue().trim();
    if (!logradouro) {
      throw new Error('Para buscar por endereço insira uma rua')
    }
    return {
      uf, cidade, logradouro
    }
  }
  public getFiltroBuscaCEP() {
    const cep = this.cepInput.getValue().trim();
    if (!cep) {
      throw new Error('Para buscar insira um cep')
    }
    if (!/^\d{5}-?\d{3}$/.test(cep)) {
      throw new Error('Informe um CEP com oito dígitos, no formato 00000000 ou 00000-000');
    }
    return { cep }
  }

  private validaFormulario(id: string): boolean {
    const form = document.getElementById(id);
    return form instanceof HTMLFormElement && form.reportValidity();
  }

  private async getCEPPorEndereco() {
    if (!this.validaFormulario('formSearchByAddress')) return;
    try {
      const { cidade, uf, logradouro } = this.getFiltroBuscaEndereco()
      const data = await this.apiViaCEP.getCEPPorEndereco(uf, cidade, logradouro)
      this.addItemsDataTable(data)
    } catch (error) {
      if (error instanceof Error) {
        Swal.fire({
          title: 'Atenção!',
          icon: 'error',
          text: error.message
        })
      } else {
        console.error(error)
      }
    }

  }
  private async getEnderecoPorCEP() {
    if (!this.validaFormulario('formSearchByCEP')) return;
    try {
      const { cep } = this.getFiltroBuscaCEP()
      const data = await this.apiViaCEP.getEnderecoPorCEP(cep)
      if (!data) {
        console.log('CEP já existente na lista local, não será adicionado novamente')
        Swal.fire({
          title: 'Sucesso!',
          icon: 'success',
          text: 'CEP já existente na lista local, não será adicionado novamente'
        })
      }
      if (data) {
        this.addItemDataTable(data)
      }
    } catch (error) {
      if (error instanceof Error) {
        Swal.fire({
          title: 'Atenção!',
          icon: 'error',
          text: error.message
        })
      } else {
        console.error(error)
      }
    }

  }

  private createDataTable(id: string, options: Options) {

    return new DataTable(id, options)
  }


  private dataTableOptions(data?: Array<CEP>): Options {
    return {
      data,
      columns: [
        { data: 'cep', title: 'CEP' },
        { data: 'logradouro', title: 'Logradouro' },
        { data: 'bairro', title: 'Bairro' },
        { data: 'localidade', title: 'Cidade' },
        { data: 'complemento', title: 'Complemento' },
        { data: 'uf', title: 'UF' },
        {
          data: null, title: 'Ações', render: () => {

            return '<div class="flex gap-2"><button data-action="info" class="border rounded-lg p-2 font-bold border-emerald-700 text-emerald-700 hover:bg-emerald-700 hover:text-white hover:cursor-pointer pointer-events-auto"> + </button> <button data-action="remover" class="border border-red-600 text-red-600 bg-white  hover:bg-red-600  hover:text-white font-bold rounded-lg p-2 hover:cursor-pointer pointer-events-auto"> x </button></div>'
          }
        }
      ]
    }
  }
  private limpaDataTableListaLocal() {
    this.dataTable?.clear().draw()
    this.localStorageService.removeListaCEPs()
  }

  private addItemDataTable(item: CEP) {
    this.dataTable?.row.add(item).draw()
  }
  private addItemsDataTable(items: Array<CEP>) {
    this.dataTable?.rows.add(items).draw()
  }

  private verInfoItemDataTable(data: CEP) {
    Swal.fire({
      html: `<ul>
            <li><strong>CEP</strong>: ${data.cep}</li>
            <li><strong>Logradouro</strong>: ${data.logradouro}</li>
            <li><strong>Complemento</strong>: ${data.complemento}</li>
            <li><strong>Unidade</strong>: ${data.unidade}</li>
            <li><strong>Bairro</strong>: ${data.bairro}</li>
            <li><strong>Localidade</strong>: ${data.localidade}</li>
            <li><strong>UF</strong>: ${data.uf} - ${data.estado}</li>
            <li><strong>Região</strong>: ${data.regiao}</li>

            </ul>`
    });
  }
  private async init() {

    this.radioTipo.addOnChange((value) => {

      if (value === 'cep') {
        this.containerBuscaPorCEP.addClass('block')
        this.containerBuscaPorCEP.removeClass('hidden')
        this.containerBuscaPorEndereco.addClass('hidden')
        this.containerBuscaPorEndereco.removeClass('block')
      } else if (value === 'endereco') {
        this.containerBuscaPorCEP.addClass('hidden')
        this.containerBuscaPorCEP.removeClass('block')
        this.containerBuscaPorEndereco.addClass('block')
        this.containerBuscaPorEndereco.removeClass('hidden')
      }
    })
    this.ufSelect.addOnChange(async (ufId) => {
      await this.setCidadeSelectOption(ufId);
    })

    this.buscaEnderecoBotao.addOnClick(async () => {
      await this.getCEPPorEndereco()
    })
    this.buscaCEPBotao.addOnClick(async () => {
      await this.getEnderecoPorCEP()
    })

    this.limparBotao.addOnClick(() => {
      this.limpaDataTableListaLocal()
    })
    this.atualizarBotao.addOnClick(() => {
      const listaAtual = this.localStorageService.getListaCEPs();
      this.dataTable?.clear();
      this.dataTable?.rows.add(listaAtual).draw(false);
    })
    const listaAtual = this.localStorageService.getListaCEPs();
    const dataTableOptions = this.dataTableOptions(listaAtual)
    this.dataTable = this.createDataTable('#lista_ceps', dataTableOptions);
    this.dataTable.on('click', (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const button = target.closest<HTMLButtonElement>('button[data-action]');
      if (!button) return;

      const action = button.dataset.action;
      const tr = button.closest<HTMLTableRowElement>('tr');

      if (!tr) return;

      const row = this.dataTable?.row(tr);
      const data = row?.data();
      if (!data) return;

      switch (action) {
        case 'info':
          this.verInfoItemDataTable(data)
          break;

        case 'remover':
          this.localStorageService.removeCEP(data.cep)
          row?.remove().draw(false);
          break;
      }

    })

    try {
      await this.setUFSelectOption();
    } catch (error) {
      console.error(error);
      void Swal.fire({
        title: 'Não foi possível carregar os estados',
        icon: 'error',
        text: 'A busca por endereço está indisponível. Você pode continuar buscando por CEP e consultando os resultados salvos.'
      });
    }
  }
}
