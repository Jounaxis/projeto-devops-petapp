export type TipoHistorico = "consulta" | "vacina" | "retorno" | "observacao";

export type HistClinico = {
  id: string;
  petId: string;
  nomePet: string;
  data: string;
  titulo: string;
  descricao: string;
  tipo: TipoHistorico;
};