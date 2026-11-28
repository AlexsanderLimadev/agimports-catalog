import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pillars = [
  {
    title: "Curadoria rigorosa",
    text: "Cada produto é escolhido individualmente. Sem atacado, sem reposição em massa.",
  },
  {
    title: "Procedência informada",
    text: "A procedência de cada peça é informada no atendimento, antes da compra.",
  },
  {
    title: "Atendimento privativo",
    text: "Você fala diretamente com a loja pelo direct do Instagram. Sem bots ou respostas automáticas.",
  },
  {
    title: "Envio para todo o Brasil",
    text: "Enviamos para qualquer estado com seguro e código de rastreamento completo.",
  },
];

export function TrustSection() {
  return (
    <section className="border-t border-black/[0.06] bg-white py-20 md:py-32">
      <Container>
        <SectionHeading eyebrow="Por que a AG Imports" title="Excelência em curadoria e atendimento" />
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="border-t border-black/[0.08] pt-6 space-y-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-900">
                {pillar.title}
              </h3>
              <p className="text-[13px] font-light leading-relaxed text-zinc-600">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
