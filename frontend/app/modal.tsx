import BotaoPrincipal from "@/components/BotaoPrincipal";
import CardResumo from "@/components/CardResumo";
import { router } from "expo-router";
import { ScrollView, Text } from "react-native";

export default function ModalScreen() {
  return (
    <ScrollView
      className="flex-1 bg-surface"
      contentContainerStyle={{ padding: 24, gap: 16, paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <Text className="text-3xl font-bold text-secondary">Sobre o app</Text>

      <Text className="text-muted">
        Este protótipo demonstra uma solução mobile para acompanhamento
        veterinário contínuo entre tutores e profissionais.
      </Text>

      <CardResumo
        titulo="Para tutores"
        descricao="O tutor pode cadastrar pets, solicitar consultas, acompanhar status de atendimento e visualizar histórico clínico gerado a partir de consultas finalizadas."
        destaque
      />

      <CardResumo
        titulo="Para veterinários"
        descricao="O veterinário pode acompanhar pacientes, gerenciar solicitações de consulta, confirmar, remarcar, cancelar e finalizar atendimentos."
      />

      <CardResumo
        titulo="Persistência local"
        descricao="Nesta versão, os dados são salvos com AsyncStorage para simular uma base local. Em uma versão final, essas informações poderão vir de uma API conectada ao backend e banco de dados."
      />

      <CardResumo
        titulo="Evolução futura"
        descricao="A estrutura do projeto já separa componentes, tipos, serviços, validações e dados mockados, facilitando futuras integrações com backend, aplicação web e regras de negócio mais completas."
      />

      <BotaoPrincipal titulo="Voltar" variante="contorno" onPress={() => router.back()} />
    </ScrollView>
  );
}