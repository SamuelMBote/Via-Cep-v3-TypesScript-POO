
export default class CEP {
  static isValid(value: unknown): value is CEP {
    if (typeof value !== 'object' || value === null) return false;
    const data = value as Record<string, unknown>;
    return !('erro' in data)
      && Object.keys(new CEP()).every(key => typeof data[key] === 'string')
      && /^\d{5}-?\d{3}$/.test(data.cep as string)
      && /^[A-Z]{2}$/.test(data.uf as string)
      && (data.localidade as string).trim().length > 0;
  }

  cep: string = '';
  logradouro: string = '';
  complemento: string = '';
  unidade: string = '';
  bairro: string = '';
  localidade: string = '';
  uf: string = '';
  estado: string = '';
  regiao: string = '';
  ibge: string = '';
  gia: string = '';
  ddd: string = '';
  siafi: string = '';


}
