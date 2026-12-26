import EmptyDataException from "../Exceptions/EmptyDataException";
import type ICidade from "../Interfaces/ICidade";
import type IUF from "../Interfaces/IUF";
import APIClientService from "./APIClientService";
import type LocalStorageService from "./LocalStorageService";

export default class IBGEClientService extends APIClientService {
  private cidadesRequestId = 0;
  constructor(private localStorageService: LocalStorageService) {
    super('https://servicodados.ibge.gov.br/api/v1/localidades');
  }

  async getEstados(): Promise<Array<IUF>> {
    this.localStorageService.removeEstados()
    const response = await fetch(`${this.baseUrl}/estados`);
    if (response.status !== 200) {
      throw new EmptyDataException('Erro ao buscar estados');
    }
    const data = await response.json();
    this.localStorageService.setItemEstados(data)
    return data;
  }

  async getCidades(idUF: string): Promise<Array<ICidade>> {
    const requestId = ++this.cidadesRequestId;
    this.localStorageService.removeCidades()
    const response = await fetch(`${this.baseUrl}/estados/${idUF}/municipios`);
    if (response.status !== 200) {
      throw new EmptyDataException('Erro ao buscar cidades');
    }
    const data = await response.json();
    if (requestId === this.cidadesRequestId) {
      this.localStorageService.setItemCidades(data)
    }
    return data;
  }

  public getSiglaEstadoPorId(id: string | number) {
    const localEstados = this.localStorageService.getEstados()
    const estados = localEstados ? JSON.parse(localEstados) : null
    if (estados && Array.isArray(estados)) {
      const estado = estados.filter((estado) => String(estado.id) === String(id))

      return estado[0] as IUF
    }
    else return null
  }
  public getNomeCidadePorId(id: string | number) {
    const localCidades = this.localStorageService.getCidades()
    const cidades = localCidades ? JSON.parse(localCidades) : null
    if (cidades && Array.isArray(cidades)) {
      const cidade = cidades.filter((cidade) => String(cidade.id) === String(id))
      return cidade[0] as ICidade
    }
    else return null
  }
}
