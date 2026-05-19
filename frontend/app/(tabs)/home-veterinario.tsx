import BotaoPrincipal from "@/components/BotaoPrincipal";
import CardResumo from "@/components/CardResumo";
import HeaderVeterinario from "@/components/HeaderVeterinario";
import { useSession } from "@/context/SessionContext";
import { buscarConsultas } from "@/services/storage";
import { Consulta } from "@/types/Consulta";
import { Redirect, router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, View } from "react-native";

export default function HomeVeterinarioScreen() {
  const { userType } = useSession();

  const [consultas, setConsultas] = useState<Consulta[]>([]);

  if (userType !== "veterinario") {
    return <Redirect href="/(tabs)/home-tutor" />;
  }

  async function carregarConsultas() {
    const consultasSalvas = await buscarConsultas();
    setConsultas(consultasSalvas);
  }

  useFocusEffect(
    useCallback(() => {
      carregarConsultas();
    }, [])
  );

  const consultasPendentes = consultas.filter(
    (consulta) =>
      consulta.status === "solicitada" ||
      consulta.status === "confirmada" ||
      consulta.status === "remarcada"
  );

  return (
    <ScrollView
      className="flex-1 bg-surface"
      contentContainerStyle={{ paddingBottom: 32 }}
      showsVerticalScrollIndicator={false}
    >
      <HeaderVeterinario />

      <View className="px-6 mt-6 gap-5">
        <CardResumo
          titulo="Solicitações de consulta"
          descricao={
            consultasPendentes.length > 0
              ? `Existem ${consultasPendentes.length} consulta(s) aguardando gerenciamento.`
              : "Nenhuma solicitação pendente no momento."
          }
          destaque
        >
          <BotaoPrincipal
            titulo="Abrir agenda"
            onPress={() => router.push("/(tabs)/agenda")}
          />
        </CardResumo>

        <CardResumo
          titulo="Pacientes acompanhados"
          descricao="Visualize pets vinculados ao atendimento e acompanhe informações importantes do histórico clínico."
        >
          <BotaoPrincipal
            titulo="Ver pacientes"
            variante="suave"
            onPress={() => router.push("/(tabs)/pacientes")}
          />
        </CardResumo>

        <CardResumo
          titulo="Protocolos preventivos"
          descricao="A proposta do app é apoiar o veterinário com organização de dados, histórico centralizado e lembretes clínicos."
        />

        <CardResumo
          titulo="Integração futura"
          descricao="Esta área poderá receber dados do backend, prontuários, consultas, tutores vincululados e análises de apoio."
        />
      </View>
    </ScrollView>
  );
}