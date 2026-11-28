import { Container } from "@/components/ui/Container";
import { ActionAnchor } from "@/components/ui/ActionLink";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/constants";

export function InstagramSection() {
  return (
    <section className="border-t border-black/[0.06] bg-white py-20 md:py-32">
      <Container className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-md">
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
            Instagram
          </p>
          <h2 className="text-editorial mt-3 text-3xl sm:text-4xl text-zinc-950">
            Acompanhe o feed oficial
          </h2>
          <p className="mt-4 text-[14px] font-light leading-relaxed text-zinc-600">
            Novos drops semanais, unboxings e lançamentos em primeira mão no stories.
            Siga <span className="font-medium text-zinc-950">{INSTAGRAM_HANDLE}</span>.
          </p>
        </div>
        <ActionAnchor href={INSTAGRAM_URL} className="shrink-0" variant="secondary">
          Acessar Instagram
        </ActionAnchor>
      </Container>
    </section>
  );
}
