import type IRegiao from "./IRegiao";

export default interface IUF {
  id: number;
  sigla: string;
  nome: string;
  regiao: IRegiao;
}
