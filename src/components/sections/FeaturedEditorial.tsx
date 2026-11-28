import { Link } from "@tanstack/react-router";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/ui/ActionLink";
import { ProductImage } from "@/components/products/ProductImage";
import { formatPrice } from "@/lib/format";
import { getFeaturedProducts, visibleProducts } from "@/data/products";

/** Produto de destaque em composição editorial de campanha. Sempre com foto real. */
export function FeaturedEditorial() {
  const product = getFeaturedProducts()[0] ?? visibleProducts[0];
  if (!product) return null;

  return (
    <section className="border-y border-black/[0.06] bg-[#f9f9fb] py-20 md:py-32">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal className="min-w-0">
          <Link
            to="/produto/$slug"
            params={{ slug: product.slug }}
            className="group block overflow-hidden border border-black/[0.08] bg-white p-4 shadow-sm"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f4f4f6]">
              <ProductImage
                product={product}
                priority
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          </Link>
        </Reveal>

        <Reveal delay={0.1} className="min-w-0 space-y-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
            Destaque da Temporada
          </p>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-zinc-600">
              {product.brand}
            </p>
            <h2 className="text-editorial mt-2 text-3xl leading-tight sm:text-4xl lg:text-5xl text-zinc-950">
              {product.name}
            </h2>
          </div>

          <p className="text-2xl font-light text-zinc-900">
            {product.price === null ? (
              <span className="text-xs uppercase tracking-[0.15em] font-medium text-zinc-500">
                Preço sob consulta
              </span>
            ) : (
              formatPrice(product.price)
            )}
          </p>

          {product.description ? (
            <p className="max-w-prose text-sm font-light leading-relaxed text-zinc-600">
              {product.description}
            </p>
          ) : null}

          <div className="pt-2">
            <Link
              to="/produto/$slug"
              params={{ slug: product.slug }}
              className="inline-flex items-center gap-3 border-b-2 border-black pb-1 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-950 transition-opacity hover:opacity-75"
            >
              Explorar peça
              <ArrowIcon />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
