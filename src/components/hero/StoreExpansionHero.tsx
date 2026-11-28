import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, ShieldCheck, Truck, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { STORE_NAME } from "@/lib/constants";
import { visibleProducts } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { GENERAL_WHATSAPP_URL } from "@/lib/whatsapp";

export function StoreExpansionHero() {
  const showcaseProducts = visibleProducts.slice(0, 2);
  const mainProduct = showcaseProducts[0];
  const secondaryProduct = showcaseProducts[1];

  return (
    <section className="relative border-b border-black/[0.08] bg-[#f8f8fa] py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Coluna Editorial (7 colunas) */}
          <div className="space-y-6 sm:space-y-8 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 border border-black/[0.1] bg-white px-3.5 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <span className="h-1.5 w-1.5 rounded-full bg-black animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-900">
                Coleção 2026 • {STORE_NAME}
              </span>
            </div>

            <h1 className="text-editorial text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] tracking-tight text-zinc-950 font-light leading-[1.02]">
              Curadoria <br />
              <span className="italic font-normal text-zinc-600">Extraordinária.</span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg font-light text-zinc-600 leading-relaxed">
              Streetwear exclusivo e peças de luxo internacionais selecionadas individualmente.
              Sem intermediários, com atendimento privativo e cotação direta no WhatsApp.
            </p>

            {/* Ações principais */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/catalogo"
                className="group inline-flex items-center justify-center gap-3 bg-zinc-950 px-8 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white transition-all duration-200 hover:bg-zinc-800 active:scale-[0.99]"
              >
                <span>Explorar Catálogo</span>
                <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <a
                href={GENERAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 border border-zinc-900 bg-white px-8 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-950 transition-all duration-200 hover:bg-zinc-950 hover:text-white active:scale-[0.99]"
              >
                <MessageCircle className="size-3.5" strokeWidth={1.8} />
                <span>Falar no WhatsApp</span>
              </a>
            </div>

            {/* Selos de Confiança */}
            <div className="grid grid-cols-3 gap-4 border-t border-black/[0.08] pt-8 sm:max-w-lg">
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-900 flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5 text-zinc-800" strokeWidth={1.8} />
                  Procedência informada
                </p>
                <p className="text-[11px] text-zinc-500 font-light">Informada antes da compra</p>
              </div>

              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-900 flex items-center gap-1.5">
                  <Truck className="size-3.5 text-zinc-800" strokeWidth={1.8} />
                  Envio Seguro
                </p>
                <p className="text-[11px] text-zinc-500 font-light">Todo o Brasil</p>
              </div>

              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-900 flex items-center gap-1.5">
                  <Sparkles className="size-3.5 text-zinc-800" strokeWidth={1.8} />
                  Sob Medida
                </p>
                <p className="text-[11px] text-zinc-500 font-light">Cotação via WhatsApp</p>
              </div>
            </div>
          </div>

          {/* Coluna Visual Editorial (5 colunas) */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {mainProduct && (
                <Link
                  to="/produto/$slug"
                  params={{ slug: mainProduct.slug }}
                  className="group relative block overflow-hidden border border-black/[0.08] bg-white p-4 shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f4f4f6]">
                    {mainProduct.images[0] ? (
                      <img
                        src={mainProduct.images[0]}
                        alt={mainProduct.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : null}
                    <div className="absolute left-3 top-3 bg-zinc-950 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-white">
                      Destaque 2026
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                        {mainProduct.brand}
                      </p>
                      <h3 className="mt-0.5 text-sm font-medium text-zinc-900 group-hover:text-black">
                        {mainProduct.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-zinc-950">
                        {mainProduct.price !== null
                          ? formatPrice(mainProduct.price)
                          : "Sob consulta"}
                      </p>
                      <span className="text-[10px] uppercase tracking-wider text-zinc-500 group-hover:underline">
                        Ver peça →
                      </span>
                    </div>
                  </div>
                </Link>
              )}

              {/* Mini card flutuante */}
              {secondaryProduct && (
                <div className="absolute -bottom-6 -left-6 hidden sm:block w-48 border border-black/[0.08] bg-white p-2.5 shadow-lg lg:-left-8">
                  <div className="aspect-square w-full overflow-hidden bg-[#f4f4f6]">
                    {secondaryProduct.images[0] ? (
                      <img
                        src={secondaryProduct.images[0]}
                        alt={secondaryProduct.name}
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                  <p className="mt-2 text-[9px] font-bold uppercase tracking-wider text-zinc-500 truncate">
                    {secondaryProduct.brand}
                  </p>
                  <p className="text-[10px] font-medium text-zinc-900 truncate">
                    {secondaryProduct.name}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
