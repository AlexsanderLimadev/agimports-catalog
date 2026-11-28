import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/ui/Container";
import { STORE_NAME } from "@/lib/constants";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    meta: [
      { title: `Política de Privacidade | ${STORE_NAME}` },
      { name: "description", content: "Nossa política de privacidade e proteção de dados." },
    ],
  }),
  component: PoliticaPrivacidadePage,
});

function PoliticaPrivacidadePage() {
  return (
    <Container className="py-16 md:py-24">
      <header className="border-b border-black/[0.08] pb-8">
        <p className="label-xs text-zinc-500 uppercase tracking-widest">Legal</p>
        <h1 className="text-editorial mt-4 max-w-2xl text-4xl sm:text-5xl text-zinc-950 font-light">
          Política de Privacidade
        </h1>
        <p className="mt-4 text-xs font-mono uppercase tracking-wider text-zinc-500">
          Última atualização: 2026
        </p>
      </header>

      <div className="mt-12 max-w-3xl space-y-8 text-sm font-light leading-relaxed text-zinc-700">
        <p>
          A privacidade e a segurança dos seus dados são nossa prioridade. Esta política de privacidade descreve como a {STORE_NAME} coleta, usa e protege as suas informações pessoais de acordo com a Lei Geral de Proteção de Dados (LGPD).
        </p>

        <section className="space-y-3">
          <h2 className="text-base font-semibold uppercase tracking-wider text-zinc-950">
            1. Coleta de Informações
          </h2>
          <p>
            Como nosso modelo de operação atua com foco em atendimento personalizado direto no WhatsApp, coletamos apenas as informações estritamente necessárias para o seu atendimento, como seu número de telefone (quando você entra em contato), histórico de conversas para suporte e dados anônimos de navegação no site (Analytics).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold uppercase tracking-wider text-zinc-950">
            2. Uso das Informações
          </h2>
          <p>As informações coletadas são utilizadas exclusivamente para:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Prestar atendimento exclusivo e personalizado através do WhatsApp.</li>
            <li>Fornecer cotações e finalizar pedidos com total transparência.</li>
            <li>Aprimorar nosso catálogo e experiência de curadoria com métricas de navegação.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold uppercase tracking-wider text-zinc-950">
            3. Compartilhamento de Dados
          </h2>
          <p>
            Nós não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins de marketing. Seus dados cadastrais de entrega só são compartilhados com transportadoras parceiras estritamente para o envio seguro do seu pedido.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold uppercase tracking-wider text-zinc-950">
            4. Seus Direitos
          </h2>
          <p>
            Você tem o direito de solicitar a confirmação, correção ou exclusão dos seus dados a qualquer momento, bastando nos enviar uma mensagem pelos nossos canais oficiais de contato.
          </p>
        </section>
      </div>
    </Container>
  );
}
