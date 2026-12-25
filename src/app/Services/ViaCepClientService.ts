import APIRequestException from "../Exceptions/APIRequestException";
import type CEP from "../Support/CEP";
import APIClientService from "./APIClientService";

export default class ViaCepClientService extends APIClientService {

  constructor() {
    super('https://viacep.com.br/ws/');
  }

  public async getEnderecoPorCEP(cep: string): Promise<CEP> {
    const response = await fetch(`${this.baseUrl}${this.normalizaCep(cep)}/json/`);
    if (response.status !== 200) {
      throw new APIRequestException(response.status, 'CEP não encontrado');
    }
    const data: CEP = await response.json();
    return this.salvaERetornaCEP(data);
  }

  public async getCEPPorEndereco(uf: string, cidade: string, logradouro: string): Promise<CEP[]> {
    const response = await fetch(`${this.baseUrl}${uf}/${cidade}/${logradouro}/json/`);
    if (response.status !== 200) {
      throw new APIRequestException(response.status, 'Endereço não encontrado');
    }
    const data: CEP[] = await response.json();
    return data.map((cep) => this.salvaERetornaCEP(cep));
  }
  private normalizaCep(cep: string): string {
    return cep.replace(/\D/g, '');
  }

  private salvaERetornaCEP(json: CEP): CEP {
    const listaCepsSalvos: CEP[] = JSON.parse(
      window.localStorage.getItem('lista_ceps') ?? '[]'
    );
    const cepExistente = listaCepsSalvos && Array.isArray(listaCepsSalvos) && listaCepsSalvos.some((cepSalvo) => cepSalvo.cep === json.cep);

    if (!cepExistente && Array.isArray(listaCepsSalvos)) {
      listaCepsSalvos.push(json);
      window.localStorage.setItem('lista_ceps', JSON.stringify(listaCepsSalvos));
    }

    return json;
  }
}
