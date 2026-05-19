import BotaoPrincipal from "@/components/BotaoPrincipal";
import CardResumo from "@/components/CardResumo";
import InputPadrao from "@/components/InputPadrao";
import { buscarPets, removerPetPorId, salvarPet } from "@/services/storage";
import { ErrosFormularioPet } from "@/types/Formularios";
import { Pet } from "@/types/Pet";
import { campoVazio, numeroInvalido } from "@/utils/validators";
import { useFocusEffect } from "expo-router";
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

export default function CadastroPetScreen() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const [nome, setNome] = useState("");
  const [especie, setEspecie] = useState("");
  const [raca, setRaca] = useState("");
  const [sexo, setSexo] = useState("");
  const [idade, setIdade] = useState("");
  const [peso, setPeso] = useState("");
  const [observacoes, setObservacoes] = useState("");

  const [erros, setErros] = useState<ErrosFormularioPet>({});

  async function carregarPets() {
    const petsSalvos = await buscarPets();
    setPets(petsSalvos);
  }

  useFocusEffect(
    useCallback(() => {
      carregarPets();
    }, [])
  );

  function validarFormulario() {
    const novosErros: ErrosFormularioPet = {};

    if (campoVazio(nome)) {
      novosErros.nome = "Informe o nome do pet.";
    }

    if (campoVazio(especie)) {
      novosErros.especie = "Informe a espécie do pet.";
    }

    if (campoVazio(idade)) {
      novosErros.idade = "Informe a idade do pet.";
    } else if (numeroInvalido(idade)) {
      novosErros.idade = "A idade deve conter apenas números.";
    }

    if (numeroInvalido(peso)) {
      novosErros.peso = "O peso deve conter apenas números.";
    }

    setErros(novosErros);

    return Object.keys(novosErros).length === 0;
  }

  function limparFormulario() {
    setNome("");
    setEspecie("");
    setRaca("");
    setSexo("");
    setIdade("");
    setPeso("");
    setObservacoes("");
    setErros({});
  }

  async function handleSalvarPet() {
    const formularioValido = validarFormulario();

    if (!formularioValido) {
      Alert.alert(
        "Campos inválidos",
        "Confira os dados preenchidos antes de salvar."
      );
      return;
    }

    const novoPet: Pet = {
      id: String(Date.now()),
      nome,
      especie,
      raca,
      sexo,
      idade,
      peso,
      observacoes,
    };

    await salvarPet(novoPet);
    await carregarPets();

    limparFormulario();
    setMostrarFormulario(false);

    Alert.alert("Pet salvo", "O pet foi adicionado à sua lista.");
  }

  async function handleRemoverPet(id: string) {
    await removerPetPorId(id);
    await carregarPets();

    Alert.alert("Pet removido", "O pet foi removido da lista.");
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
        <Text className="text-3xl font-bold text-secondary">Meus Pets</Text>

        <Text className="text-muted">
          Visualize os pets cadastrados e adicione novos animais para
          acompanhamento.
        </Text>

        {pets.length > 0 ? (
          <View className="gap-4">
            {pets.map((pet) => (
              <CardResumo key={pet.id} titulo={pet.nome} destaque>
                <Text className="text-secondary">Espécie: {pet.especie}</Text>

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

                <TouchableOpacity
                  className="border border-danger rounded-3xl p-3 mt-4"
                  onPress={() => handleRemoverPet(pet.id)}
                >
                  <Text className="text-danger text-center font-bold">
                    Remover pet
                  </Text>
                </TouchableOpacity>
              </CardResumo>
            ))}
          </View>
        ) : (
          <CardResumo
            titulo="Nenhum pet cadastrado"
            descricao="Adicione seu primeiro pet para acompanhar histórico, vacinas e retornos."
          />
        )}

        {!mostrarFormulario && (
          <BotaoPrincipal
            titulo="Adicionar novo pet"
            onPress={() => setMostrarFormulario(true)}
          />
        )}

        {mostrarFormulario && (
          <View className="gap-4 mt-2">
            <CardResumo
              titulo="Novo pet"
              descricao="Preencha os dados principais do animal para criar um acompanhamento inicial."
            />

            <View className="gap-3">
              <InputPadrao
                placeholder="Nome do pet"
                value={nome}
                onChangeText={setNome}
                erro={erros.nome}
              />

              <InputPadrao
                placeholder="Espécie. Ex: cachorro, gato, ave, cavalo"
                value={especie}
                onChangeText={setEspecie}
                erro={erros.especie}
              />

              <InputPadrao
                placeholder="Raça"
                value={raca}
                onChangeText={setRaca}
              />

              <InputPadrao
                placeholder="Sexo"
                value={sexo}
                onChangeText={setSexo}
              />

              <InputPadrao
                placeholder="Idade"
                value={idade}
                onChangeText={setIdade}
                keyboardType="numeric"
                erro={erros.idade}
              />

              <InputPadrao
                placeholder="Peso"
                value={peso}
                onChangeText={setPeso}
                keyboardType="numeric"
                erro={erros.peso}
              />

              <InputPadrao
                placeholder="Observações ou histórico inicial"
                value={observacoes}
                onChangeText={setObservacoes}
                multiline
                textAlignVertical="top"
                className="min-h-28"
              />
            </View>

            <CardResumo titulo="Prévia do cadastro">
              <Text className="text-muted">
                Nome: {nome || "Não informado"}
              </Text>

              <Text className="text-muted">
                Espécie: {especie || "Não informado"}
              </Text>

              <Text className="text-muted">
                Raça: {raca || "Não informado"}
              </Text>

              <Text className="text-muted">
                Sexo: {sexo || "Não informado"}
              </Text>

              <Text className="text-muted">
                Idade: {idade || "Não informado"}
              </Text>

              <Text className="text-muted">
                Peso: {peso || "Não informado"}
              </Text>

              <Text className="text-muted">
                Observações: {observacoes || "Não informado"}
              </Text>
            </CardResumo>

            <BotaoPrincipal titulo="Salvar pet" onPress={handleSalvarPet} />

            <BotaoPrincipal
              titulo="Cancelar"
              variante="contorno"
              onPress={() => {
                limparFormulario();
                setMostrarFormulario(false);
              }}
            />
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}