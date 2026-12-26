import CEP from "../Support/CEP"

export default class LocalStorageService {

  removeCEP(cep: CEP['cep']) {
    const lista = this.getListaCEPs()
    const novaLista = lista.filter(data => data.cep !== cep)
    this.setItemListaCEP(novaLista)
  }

  removeListaCEPs() {
    window.localStorage.removeItem('lista_ceps')
  }
  setItemListaCEP(data: CEP[]) {
    window.localStorage.setItem('lista_ceps', JSON.stringify(data));

  }
  getListaCEPs(): CEP[] {
    const listaLocal = localStorage.getItem('lista_ceps')
    if (!listaLocal) return [];
    let lista: unknown;
    try {
      lista = JSON.parse(listaLocal);
    } catch {
      this.removeListaCEPs();
      return [];
    }
    if (!Array.isArray(lista)) {
      this.removeListaCEPs();
      return [];
    }
    const cepsValidos = lista.filter(CEP.isValid);
    if (cepsValidos.length !== lista.length) this.setItemListaCEP(cepsValidos);
    return cepsValidos;
  }
  getEstados() {
    return localStorage.getItem('estados')

  }
  getCidades() {
    return localStorage.getItem('cidades')
  }
  setItemEstados(json: JSON) {
    localStorage.setItem('estados', JSON.stringify(json))

  }
  setItemCidades(json: JSON) {
    localStorage.setItem('cidades', JSON.stringify(json))
  }
  removeEstados() {
    localStorage.removeItem('estados')
  }

  removeCidades() {
    localStorage.removeItem('cidades')
  }
}
