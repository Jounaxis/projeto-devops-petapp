import BotaoPrincipal from "@/components/BotaoPrincipal";
import CardResumo from "@/components/CardResumo";
import InputPadrao from "@/components/InputPadrao";
import { useSession } from "@/context/SessionContext";
import {
  buscarConsultas,
  cancelarConsulta,
  confirmarConsulta,
  finalizarConsulta,
  remarcarConsulta,
} from "@/services/storage";
import { Consulta } from "@/types/Consulta";
import { Redirect, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, ScrollView, Text, View } from "react-native";

export default function AgendaScreen() {
  const { userType } = useSession();

  const [consultas, setConsultas] = useState<Consulta[]>([]);
  const [observacoes, setObservacoes] = useState<Record<string, string>>({});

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

  async function handleConfirmar(id: string) {
    await confirmarConsulta(id);
    await carregarConsultas();

    Alert.alert("Consulta confirmada", "O atendimento foi confirmado.");
  }

  async function handleCancelar(id: string) {
    await cancelarConsulta(id);
    await carregarConsultas();

    Alert.alert("Consulta cancelada", "O atendimento foi cancelado.");
  }

  async function handleRemarcar(id: string) {
    await remarcarConsulta(id, "Amanhã", "10:00");
    await carregarConsultas();

    Alert.alert(
      "Consulta remarcada",
      "A consulta foi remarcada para amanhã às 10:00."
    );
  }

  async function handleFinalizar(consulta: Consulta) {
    const observacao = observacoes[consulta.id] || "";

    await finalizarConsulta(consulta, observacao);
    await carregarConsultas();

    setObservacoes((estadoAtual) => ({
        ...estadoAtual,
        [consulta.id]: "",
    }));

    Alert.alert(
        "Consulta finalizada",
        "O atendimento foi registrado e adicionado ao histórico clínico do pet."
        );
    }

  return (
    <ScrollView
      className="flex-1 bg-surface"
      contentContainerStyle={{ padding: 24, gap: 16, paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <Text className="text-3xl font-bold text-secondary">Agenda</Text>

      <Text className="text-muted">
        Gerencie solicitações, confirmações, cancelamentos, remarcações e
        finalizações de consultas.
      </Text>

      {consultas.length > 0 ? (
        <View className="gap-4">
          {consultas.map((consulta) => (
            <CardResumo
              key={consulta.id}
              titulo={`${consulta.nomePet} - ${consulta.data}`}
              destaque={consulta.status === "solicitada"}
            >
              <Text className="text-secondary">
                Horário: {consulta.horario}
              </Text>

              <Text className="text-secondary">Tutor: {consulta.tutor}</Text>

              <Text className="text-secondary">Motivo: {consulta.motivo}</Text>

              <Text className="text-primaryDark font-bold mt-2">
                Status: {consulta.status}
              </Text>

              {consulta.observacaoVeterinario && (
                <Text className="text-muted mt-2">
                  Observação registrada: {consulta.observacaoVeterinario}
                </Text>
              )}

              {consulta.status !== "cancelada" &&
                consulta.status !== "realizada" && (
                  <View className="gap-3 mt-4">
                    <BotaoPrincipal
                      titulo="Confirmar consulta"
                      onPress={() => handleConfirmar(consulta.id)}
                    />

                    <BotaoPrincipal
                      titulo="Remarcar para amanhã às 10:00"
                      variante="suave"
                      onPress={() => handleRemarcar(consulta.id)}
                    />

                    <BotaoPrincipal
                      titulo="Cancelar consulta"
                      variante="perigo"
                      onPress={() => handleCancelar(consulta.id)}
                    />

                    <InputPadrao
                      placeholder="Observação clínica para finalizar"
                      value={observacoes[consulta.id] || ""}
                      onChangeText={(texto) =>
                        setObservacoes((estadoAtual) => ({
                          ...estadoAtual,
                          [consulta.id]: texto,
                        }))
                      }
                      multiline
                      textAlignVertical="top"
                      className="min-h-24"
                    />

                    <BotaoPrincipal
                      titulo="Finalizar atendimento"
                      variante="secundario"
                      onPress={() => handleFinalizar(consulta)}
                    />
                  </View>
                )}
            </CardResumo>
          ))}
        </View>
      ) : (
        <CardResumo
          titulo="Nenhuma consulta agendada"
          descricao="As solicitações feitas pelo tutor aparecerão nesta agenda."
        />
      )}
    </ScrollView>
  );
}