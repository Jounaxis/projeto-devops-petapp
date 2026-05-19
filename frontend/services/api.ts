import { Consulta } from "@/types/Consulta";
import { HistClinico } from "@/types/HistClinico";
import { Pet } from "@/types/Pet";
import { Tutor } from "@/types/Tutor";
import { Veterinario } from "@/types/Veterinario";

const API_BASE_URL = "https://api-futura-do-projeto.com";

/*
  Este arquivo centraliza as funções planejadas para integração futura com backend.

  No estado atual do projeto, as telas usam o AsyncStorage através de services/storage.ts.
  Quando a API estiver disponível, as funções deste arquivo poderão substituir gradualmente
  as chamadas locais sem alterar diretamente a estrutura principal das telas.
*/

/* -------------------- TUTORES -------------------- */

export async function cadastrarTutorNaApi(dadosTutor: Tutor) {
  console.log("Tutor enviado para API futura:", dadosTutor);
}

export async function buscarTutorNaApi(id: string): Promise<Tutor | null> {
  console.log("Buscar tutor na API futura:", id);
  return null;
}

/* -------------------- VETERINÁRIOS -------------------- */

export async function cadastrarVeterinarioNaApi(
  dadosVeterinario: Veterinario
) {
  console.log("Veterinário enviado para API futura:", dadosVeterinario);
}

export async function buscarVeterinarioNaApi(
  id: string
): Promise<Veterinario | null> {
  console.log("Buscar veterinário na API futura:", id);
  return null;
}

/* -------------------- PETS -------------------- */

export async function buscarPetsDaApi(): Promise<Pet[]> {
  return [];
}

export async function cadastrarPetNaApi(dadosPet: Pet) {
  console.log("Pet enviado para API futura:", dadosPet);
}

export async function atualizarPetNaApi(id: string, dadosPet: Partial<Pet>) {
  console.log("Pet atualizado na API futura:", id, dadosPet);
}

export async function removerPetNaApi(id: string) {
  console.log("Pet removido na API futura:", id);
}

/* -------------------- CONSULTAS -------------------- */

export async function buscarConsultasDaApi(): Promise<Consulta[]> {
  return [];
}

export async function cadastrarConsultaNaApi(dadosConsulta: Consulta) {
  console.log("Consulta enviada para API futura:", dadosConsulta);
}

export async function atualizarConsultaNaApi(
  id: string,
  dadosConsulta: Partial<Consulta>
) {
  console.log("Consulta atualizada na API futura:", id, dadosConsulta);
}

export async function removerConsultaNaApi(id: string) {
  console.log("Consulta removida na API futura:", id);
}

/* -------------------- HISTÓRICO CLÍNICO -------------------- */

export async function buscarHistClinicoDaApi(): Promise<HistClinico[]> {
  return [];
}

export async function cadastrarHistClinicoNaApi(historico: HistClinico) {
  console.log("Histórico clínico enviado para API futura:", historico);
}

export async function buscarHistClinicoPorPetNaApi(
  petId: string
): Promise<HistClinico[]> {
  console.log("Buscar histórico clínico por pet na API futura:", petId);
  return [];
}

export { API_BASE_URL };