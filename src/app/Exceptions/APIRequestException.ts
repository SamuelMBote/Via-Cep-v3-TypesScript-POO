export default class APIRequestException extends Error {
  constructor(status: number, message?: string) {
    super(message || `Erro na requisição API: ${status}`)

    this.name = 'APIRequestException'
  }
}
