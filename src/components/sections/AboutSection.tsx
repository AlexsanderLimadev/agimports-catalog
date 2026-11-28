import { Container } from "@/components/ui/Container";
import { ActionLink } from "@/components/ui/ActionLink";

export function AboutSection() {
  return (
    <section className="border-t border-black/[0.06] bg-[#f8f8fa] py-20 md:py-32">
      <Container className="grid gap-12 md:grid-cols-2 md:gap-24 items-center">
        <h2 className="text-editorial text-3xl text-zinc-950 sm:text-4xl lg:text-5xl">
          Curadoria que define um novo padrão.
        </h2>
        <div className="space-y-6">
          <p className="text-[15px] font-light leading-relaxed text-zinc-600">
            A AG Imports nasceu para atender clientes exigentes que buscam peças de streetwear
            e luxo autênticas, raras e exclusivas. Sem filas, sem complicações: consultoria
            direta com especialista.
          </p>
          <div>
            <ActionLink to="/sobre" variant="secondary">
              Conhecer a história
            </ActionLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
