import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/ui/Container";
import { STORE_NAME } from "@/lib/constants";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    meta: [
      { title: `Termos de Uso | ${STORE_NAME}` },
      { name: "description", content: "Termos e condições de uso do catálogo AG Imports." },
    ],
  }),
  component: TermosDeUsoPage,
});

function TermosDeUsoPage() {
  return (
    <Container className="py-16 md:py-24">
      <header className="border-b border-black/[0.08] pb-8">
        <p className="label-xs text-zinc-500 uppercase tracking-widest">Legal</p>
        <h1 className="text-editorial mt-4 max-w-2xl text-4xl sm:text-5xl text-zinc-950 font-light">
          Termos de Uso
        </h1>
        <p className="mt-4 text-xs font-mono uppercase tracking-wider text-zinc-500">
          Última atualização: 2026
        </p>
      </header>

      <div className="mt-12 max-w-3xl space-y-8 text-sm font-light leading-relaxed text-zinc-700">
        <p>
          Bem-vindo ao catálogo digital da {STORE_NAME}. Ao acessar e utilizar este site, você concorda com os seguintes termos e condições.
        </p>

        <section className="space-y-3">
          <h2 className="text-base font-semibold uppercase tracking-wider text-zinc-950">
            1. Natureza do Catálogo
          </h2>
          <p>
            Este site atua estritamente como uma vitrine e catálogo editorial de curadoria. <strong>Não realizamos cobranças automáticas com cartão no site.</strong> Toda negociação, confirmação de medidas, precificação final e pagamento ocorrem de forma privada nos nossos canais de atendimento oficiais via WhatsApp.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold uppercase tracking-wider text-zinc-950">
            2. Preços e Disponibilidade
          </h2>
          <p>
            Os preços e disponibilidades exibidos no catálogo têm caráter informativo e podem sofrer alterações sem aviso prévio devido a variações cambiais e rotatividade de estoque. A garantia de preço e reserva é dada apenas no momento do atendimento e finalização do pedido no WhatsApp.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold uppercase tracking-wider text-zinc-950">
            3. Produtos Importados e Autenticidade
          </h2>
          <p>
            A {STORE_NAME} trabalha apenas com fornecedores de confiança e garante a qualidade e procedência de todos os itens comercializados. Condições de envio, troca e suporte respeitam as diretrizes de proteção ao consumidor e são acordadas abertamente no seu atendimento.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold uppercase tracking-wider text-zinc-950">
            4. Propriedade Intelectual
          </h2>
          <p>
            A identidade visual, layout e composições pertencem à {STORE_NAME}. As marcas dos produtos expostos (grifes) pertencem aos seus respectivos detentores de direitos.
          </p>
        </section>
      </div>
    </Container>
  );
}
