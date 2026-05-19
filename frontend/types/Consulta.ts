export type StatusConsulta =
  | "solicitada"
  | "confirmada"
  | "remarcada"
  | "cancelada"
  | "realizada";

export type Consulta = {
  id: string;
  petId: string;
  nomePet: string;
  tutor: string;
  data: string;
  horario: string;
  motivo: string;
  status: StatusConsulta;
  observacaoVeterinario?: string;
};