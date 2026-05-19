export type ErrosFormularioPet = {
  nome?: string;
  especie?: string;
  idade?: string;
  peso?: string;
};

export type ErrosCadastroTutor = {
  nome?: string;
  cpf?: string;
  email?: string;
  senha?: string;
  whatsapp?: string;
  endereco?: string;
};

export type ErrosCadastroVeterinario = {
  nome?: string;
  email?: string;
  senha?: string;
  crmv?: string;
  whatsapp?: string;
  localizacao?: string;
  especialidade?: string;
  animaisAtendidos?: string;
};