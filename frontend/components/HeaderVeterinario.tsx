import { Text, View } from "react-native";

export default function HeaderVeterinario() {
  return (
    <View className="bg-primaryDark px-6 pt-12 pb-8 rounded-b-[36px]">
      <Text className="text-white text-3xl font-bold">Painel veterinário</Text>

      <Text className="text-primaryLight mt-2 text-base">
        Acompanhe pacientes, retornos e protocolos preventivos.
      </Text>

      <View className="bg-white rounded-full px-5 py-4 mt-6">
        <Text className="text-muted">🔎 Buscar paciente, tutor ou consulta</Text>
      </View>

      <View className="bg-primaryLight rounded-3xl p-4 mt-5">
        <Text className="text-primaryDark font-bold text-lg">
          Rotina clínica organizada
        </Text>

        <Text className="text-secondary mt-1">
          Dados simulados hoje, integração com backend futuramente.
        </Text>
      </View>
    </View>
  )
}