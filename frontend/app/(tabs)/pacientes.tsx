import CardResumo from "@/components/CardResumo";
import { useSession } from "@/context/SessionContext";
import { pacientesMock } from "@/data/pacientesMock";
import { Redirect } from "expo-router";
import { ScrollView, Text, View } from "react-native";

export default function PacientesScreen() {
  const { userType } = useSession();

  if (userType !== "veterinario") {
    return <Redirect href="/(tabs)/home-tutor" />;
  }

  return (
    <ScrollView
      className="flex-1 bg-surface"
      contentContainerStyle={{ padding: 24, gap: 16 }}
      showsVerticalScrollIndicator={false}
    >
      <Text className="text-3xl font-bold text-secondary">Pacientes</Text>

      <Text className="text-muted">
        Lista simulada de pets acompanhados pelo veterinário.
      </Text>

      <View className="gap-4">
        {pacientesMock.map((paciente, index) => (
          <CardResumo
            key={paciente.id}
            titulo={paciente.nome}
            destaque={index === 0}
          >
            <Text className="text-secondary">
              Espécie: {paciente.especie}
            </Text>

            <Text className="text-secondary">Raça: {paciente.raca}</Text>

            <Text className="text-secondary">Tutor: {paciente.tutor}</Text>

            <Text className="text-secondary">
              Última consulta: {paciente.ultimaConsulta}
            </Text>

            <Text className="text-primaryDark font-bold mt-2">
              {paciente.status}
            </Text>
          </CardResumo>
        ))}
      </View>
    </ScrollView>
  );
}