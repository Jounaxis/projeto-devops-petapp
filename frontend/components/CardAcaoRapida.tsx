import { Text, TouchableOpacity, View } from "react-native";

type CardAcaoRapidaProps = {
  titulo: string;
  icone: string;
  onPress: () => void;
}

export default function CardAcaoRapida({
  titulo,
  icone,
  onPress,
}: CardAcaoRapidaProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      className="items-center w-24"
    >
      <View className="w-16 h-16 rounded-full bg-primary items-center justify-center shadow-sm">
        <Text className="text-white text-2xl">{icone}</Text>
      </View>

      <Text className="text-secondary text-center mt-2 font-bold">
        {titulo}
      </Text>
    </TouchableOpacity>
  )
}