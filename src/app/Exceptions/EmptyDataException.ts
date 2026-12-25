export default class EmptyDataException extends Error {
  constructor(field: string) {
    super(`O campo ${field} está vazio`)

    this.name = 'EmptyDataException'
  }
}
