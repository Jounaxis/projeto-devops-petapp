import BotaoPrincipal from "@/components/BotaoPrincipal";
import CardResumo from "@/components/CardResumo";
import InputPadrao from "@/components/InputPadrao";
import { ErrosCadastroVeterinario } from "@/types/Formularios";
import { useSession } from "@/context/SessionContext";
import {
  campoVazio,
  emailValido,
  manterSomenteNumeros,
  tamanhoEntre,
} from "@/utils/validators";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";

export default function CadastroVeterinarioScreen() {

  const { loginVeterinario } = useSession();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [crmv, setCrmv] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [localizacao, setLocalizacao] = useState("");
  const [especialidade, setEspecialidade] = useState("");
  const [animaisAtendidos, setAnimaisAtendidos] = useState("");

  const [erros, setErros] = useState<ErrosCadastroVeterinario>({});

  function validarFormulario() {
    const novosErros: ErrosCadastroVeterinario = {};

    if (campoVazio(nome)) {
      novosErros.nome = "Informe o nome completo.";
    }

    if (campoVazio(email)) {
      novosErros.email = "Informe o e-mail.";
    } else if (!emailValido(email)) {
      novosErros.email = "Informe um e-mail válido.";
    }

    if (campoVazio(senha)) {
      novosErros.senha = "Informe uma senha.";
    } else if (senha.length < 6) {
      novosErros.senha = "A senha deve ter pelo menos 6 caracteres.";
    }

    if (campoVazio(crmv)) {
      novosErros.crmv = "Informe o CRMV.";
    }

    if (campoVazio(whatsapp)) {
      novosErros.whatsapp = "Informe o WhatsApp.";
    } else if (!tamanhoEntre(whatsapp, 10, 11)) {
      novosErros.whatsapp = "O WhatsApp deve conter 10 ou 11 números.";
    }

    if (campoVazio(localizacao)) {
      novosErros.localizacao = "Informe a localização de atendimento.";
    }

    if (campoVazio(especialidade)) {
      novosErros.especialidade = "Informe a especialidade.";
    }

    if (campoVazio(animaisAtendidos)) {
      novosErros.animaisAtendidos =
        "Informe quais tipos de animais são atendidos.";
    }

    setErros(novosErros);

    return Object.keys(novosErros).length === 0;
  }

  function handleCadastrarVeterinario() {
    const formularioValido = validarFormulario();

    if (!formularioValido) {
      Alert.alert(
        "Campos inválidos",
        "Confira os dados preenchidos antes de finalizar o cadastro."
      );
      return;
    }

    loginVeterinario();

    Alert.alert(
      "Cadastro simulado",
      "Veterinário cadastrado no protótipo. Futuramente esses dados serão enviados ao backend."
    );

    router.replace("/(tabs)/home-veterinario");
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
        <Text className="text-3xl font-bold text-secondary">
          Cadastro Veterinário
        </Text>

        <Text className="text-muted">
          Informe os dados profissionais para simular o cadastro de um médico
          veterinário.
        </Text>

        <View className="gap-3">
          <InputPadrao
            placeholder="Nome completo"
            value={nome}
            onChangeText={setNome}
            erro={erros.nome}
          />

          <InputPadrao
            placeholder="E-mail"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            erro={erros.email}
          />

          <InputPadrao
            placeholder="Senha"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
            erro={erros.senha}
          />

          <InputPadrao
            placeholder="CRMV"
            value={crmv}
            onChangeText={setCrmv}
            autoCapitalize="characters"
            erro={erros.crmv}
          />

          <InputPadrao
            placeholder="WhatsApp"
            value={whatsapp}
            onChangeText={(valor) => setWhatsapp(manterSomenteNumeros(valor))}
            keyboardType="phone-pad"
            maxLength={11}
            erro={erros.whatsapp}
          />

          <InputPadrao
            placeholder="Localização de atendimento"
            value={localizacao}
            onChangeText={setLocalizacao}
            erro={erros.localizacao}
          />

          <InputPadrao
            placeholder="Especialidade"
            value={especialidade}
            onChangeText={setEspecialidade}
            erro={erros.especialidade}
          />

          <InputPadrao
            placeholder="Animais atendidos. Ex: domésticos, aves, equinos, exóticos"
            value={animaisAtendidos}
            onChangeText={setAnimaisAtendidos}
            multiline
            textAlignVertical="top"
            className="min-h-24"
            erro={erros.animaisAtendidos}
          />
        </View>

        <CardResumo titulo="Prévia profissional">
          <Text className="text-muted">Nome: {nome || "Não informado"}</Text>
          <Text className="text-muted">E-mail: {email || "Não informado"}</Text>
          <Text className="text-muted">CRMV: {crmv || "Não informado"}</Text>
          <Text className="text-muted">
            WhatsApp: {whatsapp || "Não informado"}
          </Text>
          <Text className="text-muted">
            Localização: {localizacao || "Não informada"}
          </Text>
          <Text className="text-muted">
            Especialidade: {especialidade || "Não informada"}
          </Text>
          <Text className="text-muted">
            Animais atendidos: {animaisAtendidos || "Não informado"}
          </Text>
        </CardResumo>

        <BotaoPrincipal
          titulo="Finalizar cadastro profissional"
          onPress={handleCadastrarVeterinario}
        />

        <BotaoPrincipal
          titulo="Voltar"
          variante="contorno"
          onPress={() => router.back()}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}