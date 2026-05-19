import BotaoPrincipal from "@/components/BotaoPrincipal";
import CardAcaoRapida from "@/components/CardAcaoRapida";
import CardResumo from "@/components/CardResumo";
import HeaderTutor from "@/components/HeaderTutor";
import { useSession } from "@/context/SessionContext";
import { buscarPets } from "@/services/storage";
import { Pet } from "@/types/Pet";
import { Redirect, router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, Text, View } from "react-native";

export default function HomeTutorScreen() {
  const { userType } = useSession();

  const [pets, setPets] = useState<Pet[]>([]);

  const petPrincipal = pets[0];

  if (userType !== "tutor") {
    return <Redirect href="/(tabs)/home-veterinario" />;
  }

  async function carregarPets() {
    const petsSalvos = await buscarPets();
    setPets(petsSalvos);
  }

  useFocusEffect(
    useCallback(() => {
      carregarPets();
    }, [])
  );

  return (
    <ScrollView
      className="flex-1 bg-surface"
      contentContainerStyle={{ paddingBottom: 32 }}
      showsVerticalScrollIndicator={false}
    >
      <HeaderTutor nomePet={petPrincipal?.nome} />

      <View className="px-6 mt-6 gap-6">
        <View>
          <Text className="text-2xl font-bold text-primaryDark mb-4">
            O que seu pet precisa hoje?
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 16 }}
          >
            <CardAcaoRapida
              titulo="Pets"
              icone="🐾"
              onPress={() => router.push("/(tabs)/cadastro-pet")}
            />

            <CardAcaoRapida
              titulo="Consulta"
              icone="📅"
              onPress={() => router.push("./(tabs)/consultas")}
            />

            <CardAcaoRapida
              titulo="Histórico"
              icone="📋"
              onPress={() => router.push("/(tabs)/historico-pet")}
            />

            <CardAcaoRapida
              titulo="Perfil"
              icone="👤"
              onPress={() => router.push("/(tabs)/perfil")}
            />
          </ScrollView>
        </View>

        {petPrincipal ? (
          <CardResumo titulo={petPrincipal.nome} destaque>
            <Text className="text-secondary">
              Espécie: {petPrincipal.especie}
            </Text>

            <Text className="text-secondary">
              Raça: {petPrincipal.raca || "Não informada"}
            </Text>

            <Text className="text-secondary">
              Idade: {petPrincipal.idade || "Não informada"}
            </Text>

            <Text className="text-secondary">
              Pets cadastrados: {pets.length}
            </Text>

            <View className="mt-4">
              <BotaoPrincipal
                titulo="Agendar consulta"
                variante="suave"
                onPress={() => router.push("./(tabs)/consultas")}
              />
            </View>
          </CardResumo>
        ) : (
          <CardResumo
            titulo="Nenhum pet cadastrado"
            descricao="Cadastre um pet para acompanhar histórico, lembretes e cuidados preventivos."
          >
            <BotaoPrincipal
              titulo="Cadastrar meu pet"
              onPress={() => router.push("/(tabs)/cadastro-pet")}
            />
          </CardResumo>
        )}

        <CardResumo
          titulo="Próxima vacina"
          descricao={
            petPrincipal
              ? "Vacinação anual recomendada. Consulte um veterinário para confirmar o protocolo ideal."
              : "Cadastre um pet para visualizar lembretes preventivos."
          }
        />

        <CardResumo
          titulo="Histórico centralizado"
          descricao="Mantenha consultas, vacinas, retornos e observações organizadas para facilitar o acompanhamento veterinário."
        >
          <View className="mt-3">
            <BotaoPrincipal
              titulo="Abrir histórico"
              variante="suave"
              onPress={() => router.push("/(tabs)/historico-pet")}
            />
          </View>
        </CardResumo>

        <CardResumo
            titulo="Apoio preventivo"
            descricao="O app organiza pets, consultas e registros clínicos para apoiar o acompanhamento contínuo. Futuramente, esses dados poderão ser enviados ao backend e utilizados em análises preventivas."
        />
      </View>
    </ScrollView>
  );
}