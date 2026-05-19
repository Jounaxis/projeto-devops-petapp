import { Text, TouchableOpacity } from "react-native";

type BotaoPrincipalProps = {
  titulo: string;
  onPress: () => void;
  variante?: "primario" | "secundario" | "contorno" | "perigo" | "suave";
}

export default function BotaoPrincipal({
  titulo,
  onPress,
  variante = "primario",
}: BotaoPrincipalProps) {
  const estilos = {
    primario: "bg-primary",
    secundario: "bg-secondary",
    contorno: "bg-transparent border border-primary",
    perigo: "bg-transparent border border-danger",
    suave: "bg-primaryLight",
  }

  const texto = {
    primario: "text-white",
    secundario: "text-white",
    contorno: "text-primary",
    perigo: "text-danger",
    suave: "text-primaryDark",
  }

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      className={`${estilos[variante]} rounded-3xl p-4`}
      onPress={onPress}
    >
      <Text className={`${texto[variante]} text-center text-lg font-bold`}>
        {titulo}
      </Text>
    </TouchableOpacity>
  )
}