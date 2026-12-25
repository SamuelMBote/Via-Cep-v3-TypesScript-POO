import type IRegiaoIntermediaria from "./IRegiaoIntermediaria";

export default interface IRegiaoImediata {
  "id": number,
  "nome": string,
  "regiao-intermediaria": IRegiaoIntermediaria
}
