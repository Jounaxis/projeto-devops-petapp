import BotaoPrincipal from "@/components/BotaoPrincipal";
import CardResumo from "@/components/CardResumo";
import { useSession } from "@/context/SessionContext";
import {
  buscarConsultas,
  buscarHistClinico,
  buscarPets,
  removerHistClinico,
  removerPet,
  removerTodasConsultas,
  removerTodosDadosLocais,
} from "@/services/storage";
import { Consulta } from "@/types/Consulta";
import { HistClinico } from "@/types/HistClinico";
import { Pet } from "@/types/Pet";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, ScrollView, Text, View } from "react-native";

export default function PerfilScreen() {
  const { userType, logout } = useSession();

  const [pets, setPets] = useState<Pet[]>([]);
  const [consultas, setConsultas] = useState<Consulta[]>([]);
  const [historicos, setHistoricos] = useState<HistClinico[]>([]);

  async function carregarDados() {
    const petsSalvos = await buscarPets();
    const consultasSalvas = await buscarConsultas();
    const historicosSalvos = await buscarHistClinico();

    setPets(petsSalvos);
    setConsultas(consultasSalvas);
    setHistoricos(historicosSalvos);
  }

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  async function handleRemoverPets() {
    await removerPet();
    await carregarDados();

    Alert.alert(
      "Pets removidos",
      "Todos os pets salvos foram removidos do dispositivo."
    );
  }

  async function handleRemoverConsultas() {
    await removerTodasConsultas();
    await carregarDados();

    Alert.alert(
      "Consultas removidas",
      "Todas as consultas salvas foram removidas do dispositivo."
    );
  }

  async function handleRemoverHistorico() {
    await removerHistClinico();
    await carregarDados();

    Alert.alert(
      "Histórico removido",
      "Todos os registros clínicos foram removidos do dispositivo."
    );
  }

  async function handleLimparTudo() {
    await removerTodosDadosLocais();
    await carregarDados();

    Alert.alert(
      "Dados locais removidos",
      "Pets, consultas e histórico clínico foram removidos do dispositivo."
    );
  }

  const consultasAtivas = consultas.filter(
    (consulta) =>
      consulta.status !== "cancelada" && consulta.status !== "realizada"
  );

  return (
    <ScrollView
      className="flex-1 bg-surface"
      contentContainerStyle={{ padding: 24, gap: 16, paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <Text className="text-3xl font-bold text-secondary">Perfil</Text>

      <Text className="text-muted">
        Área para visualizar a sessão atual, acompanhar dados salvos localmente
        e gerenciar informações do protótipo.
      </Text>

      <CardResumo titulo="Sessão atual" destaque>
        <Text className="text-secondary">
          Tipo de usuário:{" "}
          {userType === "tutor"
            ? "Tutor"
            : userType === "veterinario"
            ? "Veterinário"
            : "Não identificado"}
        </Text>
      </CardResumo>

      <CardResumo titulo="Resumo local do app">
        <Text className="text-muted">Pets cadastrados: {pets.length}</Text>
        <Text className="text-muted">Consultas salvas: {consultas.length}</Text>
        <Text className="text-muted">
          Consultas ativas: {consultasAtivas.length}
        </Text>
        <Text className="text-muted">
          Registros clínicos: {historicos.length}
        </Text>
      </CardResumo>

      {userType === "tutor" && (
        <CardResumo titulo="Pets salvos">
          {pets.length > 0 ? (
            <View>
              {pets.map((pet) => (
                <Text key={pet.id} className="text-muted">
                  • {pet.nome} - {pet.especie}
                </Text>
              ))}
            </View>
          ) : (
            <Text className="text-muted">
              Nenhum pet salvo no AsyncStorage.
            </Text>
          )}
        </CardResumo>
      )}

      <CardResumo
        titulo="Dados locais"
        descricao="Essas ações ajudam a limpar os dados do protótipo durante testes. Em uma versão integrada ao backend, essas operações seriam controladas pela API e pelas regras de permissão do usuário."
      >
        <View className="gap-3">
          {pets.length > 0 && (
            <BotaoPrincipal
              titulo="Remover pets"
              variante="perigo"
              onPress={handleRemoverPets}
            />
          )}

          {consultas.length > 0 && (
            <BotaoPrincipal
              titulo="Remover consultas"
              variante="perigo"
              onPress={handleRemoverConsultas}
            />
          )}

          {historicos.length > 0 && (
            <BotaoPrincipal
              titulo="Remover histórico clínico"
              variante="perigo"
              onPress={handleRemoverHistorico}
            />
          )}

          {(pets.length > 0 || consultas.length > 0 || historicos.length > 0) && (
            <BotaoPrincipal
              titulo="Limpar todos os dados locais"
              variante="perigo"
              onPress={handleLimparTudo}
            />
          )}
        </View>
      </CardResumo>

      <BotaoPrincipal
        titulo="Sair da conta"
        variante="secundario"
        onPress={handleLogout}
      />
    </ScrollView>
  );
}