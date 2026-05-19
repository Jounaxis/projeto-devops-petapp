import { Text, TextInput, TextInputProps, View } from "react-native";

type InputPadraoProps = TextInputProps & {
  erro?: string;
};

export default function InputPadrao({
  erro,
  className,
  ...rest
}: InputPadraoProps) {
  return (
    <View>
      <TextInput
        className={`bg-white border border-orange-100 rounded-3xl p-4 text-secondary ${
          className || ""
        }`}
        placeholderTextColor="#9CA3AF"
        {...rest}
      />

      {erro && <Text className="text-danger mt-1">{erro}</Text>}
    </View>
  )
}