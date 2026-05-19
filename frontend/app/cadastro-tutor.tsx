import BotaoPrincipal from "@/components/BotaoPrincipal";
import CardResumo from "@/components/CardResumo";
import InputPadrao from "@/components/InputPadrao";
import { ErrosCadastroTutor } from "@/types/Formularios";
import { useSession } from "@/context/SessionContext";
import {
  campoVazio,
  emailValido,
  manterSomenteNumeros,
  tamanhoEntre,
  tamanhoExato,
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

export default function CadastroTutorScreen() {

  const { loginTutor } = useSession();

  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [endereco, setEndereco] = useState("");

  const [erros, setErros] = useState<ErrosCadastroTutor>({});

  function validarFormulario() {
    const novosErros: ErrosCadastroTutor = {};

    if (campoVazio(nome)) {
      novosErros.nome = "Informe o nome completo.";
    }

    if (campoVazio(cpf)) {
      novosErros.cpf = "Informe o CPF.";
    } else if (!tamanhoExato(cpf, 11)) {
      novosErros.cpf = "O CPF deve conter 11 números.";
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

    if (campoVazio(whatsapp)) {
      novosErros.whatsapp = "Informe o WhatsApp.";
    } else if (!tamanhoEntre(whatsapp, 10, 11)) {
      novosErros.whatsapp = "O WhatsApp deve conter 10 ou 11 números.";
    }

    if (campoVazio(endereco)) {
      novosErros.endereco = "Informe o endereço.";
    }

    setErros(novosErros);

    return Object.keys(novosErros).length === 0;
  }

  function handleCadastrarTutor() {
    const formularioValido = validarFormulario();

    if (!formularioValido) {
      Alert.alert(
        "Campos inválidos",
        "Confira os dados preenchidos antes de finalizar o cadastro."
      );
      return;
    }

    loginTutor();

    Alert.alert(
      "Cadastro simulado",
      "Tutor cadastrado no protótipo. Agora você pode acessar a área principal."
    );

    router.replace("/(tabs)/home-tutor");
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
          Cadastro de Tutor
        </Text>

        <Text className="text-muted">
          Informe os dados básicos para simular o cadastro do responsável pelo
          pet.
        </Text>

        <View className="gap-3">
          <InputPadrao
            placeholder="Nome completo"
            value={nome}
            onChangeText={setNome}
            erro={erros.nome}
          />

          <InputPadrao
            placeholder="CPF"
            value={cpf}
            onChangeText={(valor) => setCpf(manterSomenteNumeros(valor))}
            keyboardType="numeric"
            maxLength={11}
            erro={erros.cpf}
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
            placeholder="WhatsApp"
            value={whatsapp}
            onChangeText={(valor) => setWhatsapp(manterSomenteNumeros(valor))}
            keyboardType="phone-pad"
            maxLength={11}
            erro={erros.whatsapp}
          />

          <InputPadrao
            placeholder="Endereço"
            value={endereco}
            onChangeText={setEndereco}
            erro={erros.endereco}
          />
        </View>

        <CardResumo titulo="Prévia do tutor">
          <Text className="text-muted">Nome: {nome || "Não informado"}</Text>
          <Text className="text-muted">CPF: {cpf || "Não informado"}</Text>
          <Text className="text-muted">E-mail: {email || "Não informado"}</Text>
          <Text className="text-muted">
            WhatsApp: {whatsapp || "Não informado"}
          </Text>
          <Text className="text-muted">
            Endereço: {endereco || "Não informado"}
          </Text>
        </CardResumo>

        <BotaoPrincipal
          titulo="Finalizar cadastro"
          onPress={handleCadastrarTutor}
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