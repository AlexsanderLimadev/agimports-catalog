import { Container } from "@/components/ui/Container";
import { ActionAnchor } from "@/components/ui/ActionLink";
import { GENERAL_WHATSAPP_URL } from "@/lib/whatsapp";

export function CtaSection() {
  return (
    <section className="border-t border-black/[0.06] bg-[#09090b] text-white py-24 md:py-36">
      <Container className="text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-zinc-400">
          Atendimento Exclusivo
        </p>
        <h2 className="text-editorial mx-auto mt-4 max-w-2xl text-3xl sm:text-5xl lg:text-6xl text-white font-light">
          Encontrou a peça perfeita para o seu estilo?
        </h2>
        <p className="mt-4 text-sm sm:text-base font-light text-zinc-400 max-w-lg mx-auto">
          Consulte disponibilidade de tamanho, condições de pagamento e prazos de entrega diretamente no WhatsApp.
        </p>
        <div className="mt-10 flex justify-center">
          <ActionAnchor
            href={GENERAL_WHATSAPP_URL}
            variant="primary"
            className="bg-white text-zinc-950 hover:bg-zinc-200"
          >
            Iniciar Cotação no WhatsApp
          </ActionAnchor>
        </div>
      </Container>
    </section>
  );
}
