import BotaoPrincipal from "@/components/BotaoPrincipal";
import InputPadrao from "@/components/InputPadrao";
import { useSession } from "@/context/SessionContext";
import { router } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const { loginTutor, loginVeterinario } = useSession();

  function entrarComoTutor() {
    loginTutor();
    router.replace("./(tabs)/home-tutor");
  }

  function entrarComoVeterinario() {
    loginVeterinario();
    router.replace("./(tabs)/home-veterinario");
  }

  return (
    <View className="flex-1 bg-surface">
      <View className="bg-primary px-6 pt-16 pb-10 rounded-b-[40px]">
        <Text className="text-white text-4xl font-bold">Entrar</Text>

        <Text className="text-primaryLight mt-3">
          Escolha o perfil para acessar a experiência do aplicativo.
        </Text>
      </View>

      <View className="px-6 mt-8 gap-4">
        <InputPadrao
          placeholder="E-mail"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <InputPadrao
          placeholder="Senha"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        <BotaoPrincipal titulo="Entrar como Tutor" onPress={entrarComoTutor} />

        <BotaoPrincipal
          titulo="Entrar como Veterinário"
          variante="secundario"
          onPress={entrarComoVeterinario}
        />

        <View className="h-px bg-orange-100 my-2" />

        <BotaoPrincipal
          titulo="Criar conta como Tutor"
          variante="contorno"
          onPress={() => router.push("/cadastro-tutor")}
        />

        <BotaoPrincipal
          titulo="Criar conta como Veterinário"
          variante="suave"
          onPress={() => router.push("/cadastro-veterinario")}
        />

        <BotaoPrincipal
          titulo="Voltar"
          variante="contorno"
          onPress={() => router.back()}
        />
      </View>
    </View>
  );
}