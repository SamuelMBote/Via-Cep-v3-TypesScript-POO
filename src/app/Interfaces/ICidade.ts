import type IMicrorregiao from "./IMicrorregiao"
import type IRegiaoImediata from "./IRegiaoImediata"
export default interface ICidade {
  "id": number,
  "nome": string,
  "microrregiao": IMicrorregiao,
  "regiao-imediata": IRegiaoImediata
}
