import { useSession } from "@/context/SessionContext";
import { Redirect, Tabs } from "expo-router";
import { Text } from "react-native";

export default function TabLayout() {
  const { isAuthenticated, userType } = useSession();

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerTitle: "PetCare",
        headerTintColor: "#3F2A1D",
        tabBarActiveTintColor: "#F97316",
        tabBarInactiveTintColor: "#6B7280",
        tabBarStyle: {
          height: 72,
          paddingBottom: 12,
          paddingTop: 8,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          borderTopColor: "#FED7AA",
        },
      }}
    >
      <Tabs.Screen
        name="home-tutor"
        options={{
          title: "Início",
          href: userType === "tutor" ? "/(tabs)/home-tutor" : null,
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>🏠</Text>
          ),
        }}
      />

      <Tabs.Screen
        name="cadastro-pet"
        options={{
          title: "Pets",
          href: userType === "tutor" ? "/(tabs)/cadastro-pet" : null,
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>🐾</Text>
          ),
        }}
      />

      <Tabs.Screen
        name="consultas"
        options={{
          title: "Consultas",
          href: userType === "tutor" ? "/(tabs)/consultas" : null,
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>📅</Text>
          ),
        }}
      />

      <Tabs.Screen
        name="historico-pet"
        options={{
          title: "Histórico",
          href: userType === "tutor" ? "/(tabs)/historico-pet" : null,
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>📋</Text>
          ),
        }}
      />

      <Tabs.Screen
        name="home-veterinario"
        options={{
          title: "Vet",
          href:
            userType === "veterinario" ? "/(tabs)/home-veterinario" : null,
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>🩺</Text>
          ),
        }}
      />

      <Tabs.Screen
        name="pacientes"
        options={{
          title: "Pacientes",
          href: userType === "veterinario" ? "/(tabs)/pacientes" : null,
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>🐶</Text>
          ),
        }}
      />

      <Tabs.Screen
        name="agenda"
        options={{
          title: "Agenda",
          href: userType === "veterinario" ? "/(tabs)/agenda" : null,
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>📅</Text>
          ),
        }}
      />

      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>👤</Text>
          ),
        }}
      />

      <Tabs.Screen name="index" options={{ href: null }} />
    </Tabs>
  );
}