import CardResumo from "@/components/CardResumo";
import { useSession } from "@/context/SessionContext";
import {
  buscarConsultas,
  buscarHistClinico,
  buscarPets,
} from "@/services/storage";
import { Consulta } from "@/types/Consulta";
import { HistClinico } from "@/types/HistClinico";
import { Pet } from "@/types/Pet";
import { Redirect, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, Text, View } from "react-native";

export default function HistoricoPetScreen() {
  const { userType } = useSession();

  const [pets, setPets] = useState<Pet[]>([]);
  const [consultas, setConsultas] = useState<Consulta[]>([]);
  const [historicos, setHistoricos] = useState<HistClinico[]>([]);

  if (userType !== "tutor") {
    return <Redirect href="/(tabs)/home-veterinario" />;
  }

  useFocusEffect(
    useCallback(() => {
      async function carregarDados() {
        const petsSalvos = await buscarPets();
        const consultasSalvas = await buscarConsultas();
        const historicosSalvos = await buscarHistClinico();

        setPets(petsSalvos);
        setConsultas(consultasSalvas);
        setHistoricos(historicosSalvos);
      }

      carregarDados();
    }, [])
  );

  return (
    <ScrollView
      className="flex-1 bg-surface"
      contentContainerStyle={{ padding: 24, gap: 16, paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <Text className="text-3xl font-bold text-secondary">
        Histórico dos Pets
      </Text>

      <Text className="text-muted">
        Visualização dos pets cadastrados, consultas solicitadas e atendimentos
        finalizados.
      </Text>

      {pets.length > 0 ? (
        <View className="gap-4">
          {pets.map((pet, index) => {
            const consultasDoPet = consultas.filter(
              (consulta) => consulta.petId === pet.id
            );

            const historicosDoPet = historicos.filter(
              (historico) => historico.petId === pet.id
            );

            return (
              <CardResumo
                key={pet.id}
                titulo={pet.nome}
                destaque={index === 0}
              >
                <Text className="text-secondary">
                  Espécie: {pet.especie}
                </Text>

                <Text className="text-secondary">
                  Raça: {pet.raca || "Não informada"}
                </Text>

                <Text className="text-secondary">
                  Sexo: {pet.sexo || "Não informado"}
                </Text>

                <Text className="text-secondary">
                  Idade: {pet.idade || "Não informada"}
                </Text>

                <Text className="text-secondary">
                  Peso: {pet.peso || "Não informado"}
                </Text>

                <Text className="text-secondary">
                  Observações: {pet.observacoes || "Nenhuma observação"}
                </Text>

                <View className="mt-4">
                  <Text className="text-primaryDark font-bold">
                    Consultas
                  </Text>

                  {consultasDoPet.length > 0 ? (
                    consultasDoPet.map((consulta) => (
                      <Text key={consulta.id} className="text-muted mt-1">
                        • {consulta.data} às {consulta.horario} -{" "}
                        {consulta.status}
                      </Text>
                    ))
                  ) : (
                    <Text className="text-muted mt-1">
                      Nenhuma consulta solicitada.
                    </Text>
                  )}
                </View>

                <View className="mt-4">
                  <Text className="text-primaryDark font-bold">
                    Histórico clínico
                  </Text>

                  {historicosDoPet.length > 0 ? (
                    historicosDoPet.map((historico) => (
                      <View key={historico.id} className="mt-2">
                        <Text className="text-secondary font-bold">
                          {historico.titulo} - {historico.data}
                        </Text>

                        <Text className="text-muted">
                          {historico.descricao}
                        </Text>
                      </View>
                    ))
                  ) : (
                    <Text className="text-muted mt-1">
                      Nenhum atendimento finalizado ainda.
                    </Text>
                  )}
                </View>
              </CardResumo>
            );
          })}
        </View>
      ) : (
        <CardResumo
          titulo="Nenhum pet salvo"
          descricao="Cadastre um pet para visualizar o histórico."
        />
      )}

      <CardResumo
        titulo="Análise de apoio"
        descricao="Com base nos dados cadastrados, o aplicativo pode destacar consultas, retornos, status de atendimento e pontos de atenção para auxiliar o acompanhamento veterinário."
      />
    </ScrollView>
  );
}