import { useSession } from "@/context/SessionContext";
import { Redirect } from "expo-router";

export default function TabsIndexScreen() {
  const { userType } = useSession();

  if (userType === "veterinario") {
    return <Redirect href="/(tabs)/home-veterinario" />;
  }

  return <Redirect href="/(tabs)/home-tutor" />;
}