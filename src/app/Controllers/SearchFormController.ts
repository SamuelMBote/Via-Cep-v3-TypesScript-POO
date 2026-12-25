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
  private containerBuscaPorEndereco: DivElement = new DivElement('#containerBuscaPorEndereco')
  private containerBuscaPorCEP: DivElement = new DivElement('#containerBuscaPorCEP')

  constructor(private apiIBGE: IBGEClientService, private apiViaCEP: ViaCepClientService) {
    this.init();

  }

  private async setUFSelectOption() {

    const ufs = await this.apiIBGE.getEstados();
    ufs.map(uf => ({ value: uf.id.toString(), text: uf.nome }))
    this.ufSelect.setOptions(ufs.map(uf => ({ value: uf.id.toString(), text: uf.nome })));

  }
  private async setCidadeSelectOption(ufId: string) {
    this.cidadeSelect.clearOptions();
    const cidades = await this.apiIBGE.getCidades(ufId);
    this.cidadeSelect.setOptions(cidades.map(cidade => ({ value: cidade.id.toString(), text: cidade.nome })));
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
    const logradouro = this.logradouroInput.getValue();
    if (!logradouro) {
      throw new Error('Para buscar por endereço insira uma rua')
    }
    return {
      uf, cidade, logradouro
    }
  }
  public getFiltroBuscaCEP() {
    const cep = this.cepInput.getValue();
    if (!cep) {
      throw new Error('Para buscar insira um cep')
    }
    return {

      cep
    }
  }

  private async getCEPPorEndereco() {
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
    try {
      const { cep } = this.getFiltroBuscaCEP()
      const data = await this.apiViaCEP.getEnderecoPorCEP(cep)
      this.addItemDataTable(data)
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

  private buscaListaLocal() {
    const local_lista_ceps = localStorage.getItem('lista_ceps')
    return local_lista_ceps ? JSON.parse(local_lista_ceps) as Array<CEP> : [] as Array<CEP>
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
            return '<div class="flex gap-2"><button class="border rounded-lg p-2 font-bold border-emerald-700 text-emerald-700 hover:bg-emerald-700 hover:text-white hover:cursor-pointer pointer-events-auto"> + </button> <button class="border border-red-600 text-red-600 bg-white  hover:bg-red-600  hover:text-white font-bold rounded-lg p-2 hover:cursor-pointer pointer-events-auto"> x </button></div>'
          }
        }
      ]
    }
  }
  private limpaDataTableListaLocal() {
    this.dataTable?.clear().draw()
    localStorage.removeItem('lista_ceps')
  }

  private addItemDataTable(item: CEP) {
    this.dataTable?.row.add(item).draw()
  }
  private addItemsDataTable(items: Array<CEP>) {
    this.dataTable?.rows.add(items).draw()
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
    await this.setUFSelectOption();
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
      console.log('atualizou')
    })
    const listaAtual = this.buscaListaLocal();
    const dataTableOptions = this.dataTableOptions(listaAtual)
    this.dataTable = this.createDataTable('#lista_ceps', dataTableOptions);

  }
}
