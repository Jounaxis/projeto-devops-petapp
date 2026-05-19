import BotaoPrincipal from "@/components/BotaoPrincipal";
import CardResumo from "@/components/CardResumo";
import InputPadrao from "@/components/InputPadrao";
import { useSession } from "@/context/SessionContext";
import {
  buscarConsultas,
  buscarPets,
  cancelarConsulta,
  salvarConsulta,
} from "@/services/storage";
import { Consulta } from "@/types/Consulta";
import { Pet } from "@/types/Pet";
import { campoVazio } from "@/utils/validators";
import { Redirect, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ConsultasScreen() {
  const { userType } = useSession();

  const [pets, setPets] = useState<Pet[]>([]);
  const [consultas, setConsultas] = useState<Consulta[]>([]);

  const [petSelecionadoId, setPetSelecionadoId] = useState("");
  const [data, setData] = useState("");
  const [horario, setHorario] = useState("");
  const [motivo, setMotivo] = useState("");

  const [erro, setErro] = useState("");

  if (userType !== "tutor") {
    return <Redirect href="/(tabs)/home-veterinario" />;
  }

  async function carregarDados() {
    const petsSalvos = await buscarPets();
    const consultasSalvas = await buscarConsultas();

    setPets(petsSalvos);
    setConsultas(consultasSalvas);

    if (petsSalvos.length > 0 && !petSelecionadoId) {
      setPetSelecionadoId(petsSalvos[0].id);
    }
  }

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  function limparFormulario() {
    setData("");
    setHorario("");
    setMotivo("");
    setErro("");
  }

  async function handleAgendarConsulta() {
    if (!petSelecionadoId) {
      setErro("Cadastre ou selecione um pet antes de agendar.");
      return;
    }

    if (campoVazio(data) || campoVazio(horario) || campoVazio(motivo)) {
      setErro("Preencha data, horário e motivo da consulta.");
      return;
    }

    const petSelecionado = pets.find((pet) => pet.id === petSelecionadoId);

    if (!petSelecionado) {
      setErro("Pet selecionado não encontrado.");
      return;
    }

    const novaConsulta: Consulta = {
      id: String(Date.now()),
      petId: petSelecionado.id,
      nomePet: petSelecionado.nome,
      tutor: "Tutor logado",
      data,
      horario,
      motivo,
      status: "solicitada",
    };

    await salvarConsulta(novaConsulta);
    await carregarDados();

    limparFormulario();

    Alert.alert(
      "Consulta solicitada",
      "A solicitação foi enviada para a agenda do veterinário."
    );
  }

  async function handleCancelarConsulta(id: string) {
    await cancelarConsulta(id);
    await carregarDados();

    Alert.alert("Consulta cancelada", "A consulta foi cancelada.");
  }

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-surface"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 24, gap: 16, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text className="text-3xl font-bold text-secondary">Consultas</Text>

        <Text className="text-muted">
          Solicite consultas para seus pets e acompanhe o status do atendimento.
        </Text>

        {pets.length === 0 ? (
          <CardResumo
            titulo="Nenhum pet cadastrado"
            descricao="Cadastre um pet antes de solicitar uma consulta."
          />
        ) : (
          <CardResumo
            titulo="Agendar nova consulta"
            descricao="Escolha o pet, informe a data, horário e motivo do atendimento."
            destaque
          >
            <Text className="text-secondary font-bold mb-2">
              Selecione o pet
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8 }}
            >
              {pets.map((pet) => {
                const selecionado = pet.id === petSelecionadoId;

                return (
                  <TouchableOpacity
                    key={pet.id}
                    className={`px-4 py-3 rounded-3xl border ${
                      selecionado
                        ? "bg-primary border-primary"
                        : "bg-white border-orange-100"
                    }`}
                    onPress={() => setPetSelecionadoId(pet.id)}
                  >
                    <Text
                      className={
                        selecionado
                          ? "text-white font-bold"
                          : "text-secondary font-bold"
                      }
                    >
                      {pet.nome}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <View className="gap-3 mt-4">
              <InputPadrao
                placeholder="Data. Ex: 15/05/2026"
                value={data}
                onChangeText={setData}
              />

              <InputPadrao
                placeholder="Horário. Ex: 14:30"
                value={horario}
                onChangeText={setHorario}
              />

              <InputPadrao
                placeholder="Motivo da consulta"
                value={motivo}
                onChangeText={setMotivo}
                multiline
                textAlignVertical="top"
                className="min-h-24"
              />

              {erro && <Text className="text-danger">{erro}</Text>}

              <BotaoPrincipal
                titulo="Solicitar consulta"
                onPress={handleAgendarConsulta}
              />
            </View>
          </CardResumo>
        )}

        <Text className="text-2xl font-bold text-primaryDark mt-2">
          Minhas consultas
        </Text>

        {consultas.length > 0 ? (
          <View className="gap-4">
            {consultas.map((consulta) => (
              <CardResumo
                key={consulta.id}
                titulo={consulta.nomePet}
                destaque={consulta.status === "solicitada"}
              >
                <Text className="text-secondary">Data: {consulta.data}</Text>

                <Text className="text-secondary">
                  Horário: {consulta.horario}
                </Text>

                <Text className="text-secondary">
                  Motivo: {consulta.motivo}
                </Text>

                <Text className="text-primaryDark font-bold mt-2">
                  Status: {consulta.status}
                </Text>

                {consulta.observacaoVeterinario && (
                  <Text className="text-muted mt-2">
                    Observação do veterinário:{" "}
                    {consulta.observacaoVeterinario}
                  </Text>
                )}

                {consulta.status === "realizada" && (
                  <Text className="text-muted mt-2">
                    Atendimento finalizado e disponível no histórico clínico do pet.
                  </Text>
                )}

                {consulta.status !== "cancelada" &&
                  consulta.status !== "realizada" && (
                    <View className="mt-4">
                      <BotaoPrincipal
                        titulo="Cancelar consulta"
                        variante="perigo"
                        onPress={() => handleCancelarConsulta(consulta.id)}
                      />
                    </View>
                  )}
              </CardResumo>
            ))}
          </View>
        ) : (
          <CardResumo
            titulo="Nenhuma consulta solicitada"
            descricao="Quando uma consulta for solicitada, ela aparecerá aqui."
          />
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}