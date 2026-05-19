import { ReactNode } from "react";
import { Text, View } from "react-native";

type CardResumoProps = {
  titulo: string;
  descricao?: string;
  children?: ReactNode;
  destaque?: boolean;
}

export default function CardResumo({
  titulo,
  descricao,
  children,
  destaque = false,
}: CardResumoProps) {
  return (
    <View
      className={`rounded-3xl p-5 border shadow-sm ${
        destaque
          ? "bg-primaryLight border-primarySoft"
          : "bg-card border-orange-100"
      }`}
    >
      <Text className="text-xl font-bold text-secondary">{titulo}</Text>

      {descricao && (
        <Text className="text-muted mt-2 leading-5">{descricao}</Text>
      )}

      {children && <View className="mt-3">{children}</View>}
    </View>
  )
}