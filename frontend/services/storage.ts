import AsyncStorage from "@react-native-async-storage/async-storage";

import { Consulta } from "@/types/Consulta";
import { HistClinico } from "@/types/HistClinico";
import { Pet } from "@/types/Pet";

/*
  Este arquivo simula a camada de persistência do app usando AsyncStorage.

  A ideia é permitir que o protótipo funcione de forma local durante a sprint,
  salvando pets, consultas e histórico clínico no dispositivo.

  Futuramente, parte dessas funções poderá ser substituída por chamadas reais
  para o backend centralizadas em services/api.ts.
*/

const APP_STORAGE_PREFIX = "@petcare:";
const PETS_STORAGE_KEY = `${APP_STORAGE_PREFIX}pets`;
const CONSULTAS_STORAGE_KEY = `${APP_STORAGE_PREFIX}consultas`;
const HISTORICO_STORAGE_KEY = `${APP_STORAGE_PREFIX}historico`;

/* -------------------- FUNÇÕES GENÉRICAS -------------------- */

export async function salvarItemStorage(chave: string, valor: unknown) {
  try {
    await AsyncStorage.setItem(
      `${APP_STORAGE_PREFIX}${chave}`,
      JSON.stringify(valor)
    );
  } catch (error) {
    console.error("Erro ao salvar item no storage:", error);
    throw error;
  }
}

export async function buscarItemStorage<T>(chave: string): Promise<T | null> {
  try {
    const itemSalvo = await AsyncStorage.getItem(`${APP_STORAGE_PREFIX}${chave}`);

    if (!itemSalvo) {
      return null;
    }

    return JSON.parse(itemSalvo) as T;
  } catch (error) {
    console.error("Erro ao buscar item no storage:", error);
    return null;
  }
}

export async function removerItemStorage(chave: string) {
  try {
    await AsyncStorage.removeItem(`${APP_STORAGE_PREFIX}${chave}`);
  } catch (error) {
    console.error("Erro ao remover item do storage:", error);
    throw error;
  }
}

/* -------------------- PETS -------------------- */

export async function salvarPet(pet: Pet) {
  try {
    const petsAtuais = await buscarPets();
    const petsAtualizados = [...petsAtuais, pet];

    await AsyncStorage.setItem(
      PETS_STORAGE_KEY,
      JSON.stringify(petsAtualizados)
    );
  } catch (error) {
    console.error("Erro ao salvar pet:", error);
    throw error;
  }
}

export async function buscarPets(): Promise<Pet[]> {
  try {
    const petsSalvos = await AsyncStorage.getItem(PETS_STORAGE_KEY);

    if (!petsSalvos) {
      return [];
    }

    return JSON.parse(petsSalvos);
  } catch (error) {
    console.error("Erro ao buscar pets:", error);
    return [];
  }
}

export async function buscarPet(): Promise<Pet | null> {
  try {
    const pets = await buscarPets();

    if (pets.length === 0) {
      return null;
    }

    return pets[0];
  } catch (error) {
    console.error("Erro ao buscar pet:", error);
    return null;
  }
}

export async function removerPet() {
  try {
    await AsyncStorage.removeItem(PETS_STORAGE_KEY);
  } catch (error) {
    console.error("Erro ao remover pets:", error);
    throw error;
  }
}

export async function removerPetPorId(id: string) {
  try {
    const petsAtuais = await buscarPets();
    const petsAtualizados = petsAtuais.filter((pet) => pet.id !== id);

    await AsyncStorage.setItem(
      PETS_STORAGE_KEY,
      JSON.stringify(petsAtualizados)
    );
  } catch (error) {
    console.error("Erro ao remover pet:", error);
    throw error;
  }
}

/* -------------------- CONSULTAS -------------------- */

export async function salvarConsulta(consulta: Consulta) {
  try {
    const consultasAtuais = await buscarConsultas();
    const consultasAtualizadas = [...consultasAtuais, consulta];

    await AsyncStorage.setItem(
      CONSULTAS_STORAGE_KEY,
      JSON.stringify(consultasAtualizadas)
    );
  } catch (error) {
    console.error("Erro ao salvar consulta:", error);
    throw error;
  }
}

export async function buscarConsultas(): Promise<Consulta[]> {
  try {
    const consultasSalvas = await AsyncStorage.getItem(CONSULTAS_STORAGE_KEY);

    if (!consultasSalvas) {
      return [];
    }

    return JSON.parse(consultasSalvas);
  } catch (error) {
    console.error("Erro ao buscar consultas:", error);
    return [];
  }
}

export async function buscarConsultasPorPet(petId: string): Promise<Consulta[]> {
  try {
    const consultas = await buscarConsultas();
    return consultas.filter((consulta) => consulta.petId === petId);
  } catch (error) {
    console.error("Erro ao buscar consultas por pet:", error);
    return [];
  }
}

async function atualizarConsulta(
  id: string,
  dadosAtualizados: Partial<Consulta>
) {
  const consultasAtuais = await buscarConsultas();

  const consultasAtualizadas = consultasAtuais.map((consulta) => {
    if (consulta.id !== id) {
      return consulta;
    }

    return {
      ...consulta,
      ...dadosAtualizados,
    };
  });

  await AsyncStorage.setItem(
    CONSULTAS_STORAGE_KEY,
    JSON.stringify(consultasAtualizadas)
  );
}

export async function cancelarConsulta(id: string) {
  try {
    await atualizarConsulta(id, {
      status: "cancelada",
    });
  } catch (error) {
    console.error("Erro ao cancelar consulta:", error);
    throw error;
  }
}

export async function confirmarConsulta(id: string) {
  try {
    await atualizarConsulta(id, {
      status: "confirmada",
    });
  } catch (error) {
    console.error("Erro ao confirmar consulta:", error);
    throw error;
  }
}

export async function remarcarConsulta(
  id: string,
  novaData: string,
  novoHorario: string
) {
  try {
    await atualizarConsulta(id, {
      data: novaData,
      horario: novoHorario,
      status: "remarcada",
    });
  } catch (error) {
    console.error("Erro ao remarcar consulta:", error);
    throw error;
  }
}

export async function finalizarConsulta(
  consulta: Consulta,
  observacaoVeterinario: string
) {
  try {
    const descricaoFinal =
      observacaoVeterinario ||
      `Atendimento finalizado. Motivo inicial: ${consulta.motivo}`;

    await atualizarConsulta(consulta.id, {
      status: "realizada",
      observacaoVeterinario: descricaoFinal,
    });

    const novoHistorico: HistClinico = {
      id: String(Date.now()),
      petId: consulta.petId,
      nomePet: consulta.nomePet,
      data: consulta.data,
      titulo: "Consulta realizada",
      descricao: descricaoFinal,
      tipo: "consulta",
    };

    await salvarHistClinico(novoHistorico);
  } catch (error) {
    console.error("Erro ao finalizar consulta:", error);
    throw error;
  }
}

export async function removerTodasConsultas() {
  try {
    await AsyncStorage.removeItem(CONSULTAS_STORAGE_KEY);
  } catch (error) {
    console.error("Erro ao remover consultas:", error);
    throw error;
  }
}

/* -------------------- HISTÓRICO CLÍNICO -------------------- */

export async function salvarHistClinico(historico: HistClinico) {
  try {
    const historicoAtual = await buscarHistClinico();
    const historicoAtualizado = [...historicoAtual, historico];

    await AsyncStorage.setItem(
      HISTORICO_STORAGE_KEY,
      JSON.stringify(historicoAtualizado)
    );
  } catch (error) {
    console.error("Erro ao salvar histórico clínico:", error);
    throw error;
  }
}

export async function buscarHistClinico(): Promise<HistClinico[]> {
  try {
    const historicoSalvo = await AsyncStorage.getItem(HISTORICO_STORAGE_KEY);

    if (!historicoSalvo) {
      return [];
    }

    return JSON.parse(historicoSalvo);
  } catch (error) {
    console.error("Erro ao buscar histórico clínico:", error);
    return [];
  }
}

export async function buscarHistClinicoPorPet(
  petId: string
): Promise<HistClinico[]> {
  try {
    const historico = await buscarHistClinico();
    return historico.filter((item) => item.petId === petId);
  } catch (error) {
    console.error("Erro ao buscar histórico por pet:", error);
    return [];
  }
}

export async function removerHistClinico() {
  try {
    await AsyncStorage.removeItem(HISTORICO_STORAGE_KEY);
  } catch (error) {
    console.error("Erro ao remover histórico clínico:", error);
    throw error;
  }
}

export async function removerTodosDadosLocais() {
  try {
    await AsyncStorage.multiRemove([
      PETS_STORAGE_KEY,
      CONSULTAS_STORAGE_KEY,
      HISTORICO_STORAGE_KEY,
    ]);
  } catch (error) {
    console.error("Erro ao remover todos os dados locais:", error);
    throw error;
  }
}