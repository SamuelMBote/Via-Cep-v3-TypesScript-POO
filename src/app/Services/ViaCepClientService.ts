import APIRequestException from "../Exceptions/APIRequestException";
import CEP from "../Support/CEP";
import APIClientService from "./APIClientService";
import type LocalStorageService from "./LocalStorageService";

export default class ViaCepClientService extends APIClientService {

  constructor(private localStorageService: LocalStorageService) {
    super('https://viacep.com.br/ws/');
  }

  public async getEnderecoPorCEP(cep: string): Promise<CEP | null> {
    const response = await fetch(`${this.baseUrl}${this.normalizaCep(cep)}/json/`);
    if (response.status !== 200) {
      throw new APIRequestException(response.status, 'CEP não encontrado');
    }
    const data: unknown = await response.json();
    if (!CEP.isValid(data)) {
      throw new APIRequestException(response.status, 'CEP não encontrado ou resposta inválida');
    }
    return this.salvaERetornaCEP(data);
  }

  public async getCEPPorEndereco(uf: string, cidade: string, logradouro: string): Promise<CEP[]> {
    const response = await fetch(`${this.baseUrl}${encodeURIComponent(uf)}/${encodeURIComponent(cidade)}/${encodeURIComponent(logradouro)}/json/`);
    if (response.status !== 200) {
      throw new APIRequestException(response.status, 'Endereço não encontrado');
    }
    const data: unknown = await response.json();
    if (!Array.isArray(data) || !data.every(CEP.isValid)) {
      throw new APIRequestException(response.status, 'Resposta de endereços inválida');
    }
    return data.filter((cep) => {
      const cepExistente = this.salvaERetornaCEP(cep)
      if (cepExistente) {
        return cepExistente
      }
    });
  }

  private normalizaCep(cep: string): string {
    return cep.replace(/\D/g, '');
  }

  private salvaERetornaCEP(json: CEP): CEP | null {
    const listaCepsSalvos: CEP[] = this.localStorageService.getListaCEPs();
    const cepExistente = listaCepsSalvos && Array.isArray(listaCepsSalvos) && listaCepsSalvos.some((cepSalvo) => cepSalvo.cep === json.cep);

    if (!cepExistente) {
      listaCepsSalvos.push(json);
      this.localStorageService.setItemListaCEP(listaCepsSalvos)
    }

    return cepExistente ? null : json;
  }
}
