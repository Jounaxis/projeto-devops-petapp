import { Text, View } from "react-native";

type HeaderTutorProps = {
  nomePet?: string;
}

export default function HeaderTutor({ nomePet }: HeaderTutorProps) {
  return (
    <View className="bg-primary px-6 pt-12 pb-8 rounded-b-[36px]">
      <Text className="text-white text-3xl font-bold">
        Cuidado contínuo para pets
      </Text>

      <Text className="text-primaryLight mt-2 text-base">
        Saúde, histórico e lembretes organizados em um só lugar.
      </Text>

      <View className="bg-white rounded-full px-5 py-4 mt-6">
        <Text className="text-muted">🔎 O que seu pet precisa hoje?</Text>
      </View>

      <View className="bg-primaryLight rounded-3xl p-4 mt-5">
        <Text className="text-primaryDark font-bold text-lg">
          {nomePet
            ? `Acompanhe os cuidados de ${nomePet}`
            : "Cadastre seu pet para começar"}
        </Text>

        <Text className="text-secondary mt-1">
          Vacinas, histórico, retornos e alertas preventivos.
        </Text>
      </View>
    </View>
  )
}