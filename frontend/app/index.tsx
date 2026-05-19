import BotaoPrincipal from "@/components/BotaoPrincipal";
import { router } from "expo-router";
import { Text, View } from "react-native";

export default function IndexScreen() {
  return (
    <View className="flex-1 bg-surface">
      <View className="bg-primary px-6 pt-16 pb-10 rounded-b-[40px]">
        <Text className="text-white text-4xl font-bold">PetCare</Text>

        <Text className="text-primaryLight text-lg mt-3">
          Um aplicativo para acompanhar a saúde dos pets e apoiar tutores e
          veterinários.
        </Text>
      </View>

      <View className="px-6 mt-8 gap-5">
        <View className="bg-white rounded-3xl p-5 border border-orange-100">
          <Text className="text-2xl font-bold text-secondary">
            Cuidado simples, contínuo e organizado
          </Text>

          <Text className="text-muted mt-2">
            Cadastre pets, visualize históricos, acompanhe consultas e simule
            uma jornada integrada entre tutor e veterinário.
          </Text>
        </View>

        <View className="bg-primaryLight rounded-3xl p-5">
          <Text className="text-primaryDark text-xl font-bold">
            Preparado para evoluir
          </Text>

          <Text className="text-secondary mt-2">
            O projeto já nasce preparado para futura integração com backend,
            banco de dados e aplicação web.
          </Text>
        </View>

        <BotaoPrincipal
          titulo="Começar"
          onPress={() => router.push("/login")}
        />

        <BotaoPrincipal
          titulo="Sobre o projeto"
          variante="suave"
          onPress={() => router.push("/modal")}
        />

        <BotaoPrincipal
          titulo="Já tenho conta"
          variante="contorno"
          onPress={() => router.push("/login")}
        />
      </View>
    </View>
  );
}