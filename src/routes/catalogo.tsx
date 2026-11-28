import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { Search, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ChipRow } from "@/components/products/ProductFilters";
import { ProductGrid } from "@/components/products/ProductGrid";
import { visibleProducts as allProducts, getBrands } from "@/data/products";
import { categories } from "@/data/categories";
import { STORE_NAME } from "@/lib/constants";

const searchSchema = z.object({
  categoria: fallback(z.string(), "todos").default("todos"),
  marca: fallback(z.string(), "todas").default("todas"),
  filtro: fallback(z.string(), "todos").default("todos"),
  ordem: fallback(z.string(), "destaques").default("destaques"),
  busca: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/catalogo")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: `Catálogo | ${STORE_NAME}` },
      {
        name: "description",
        content: "Explore a seleção de produtos importados exclusivos da AG Imports.",
      },
      { property: "og:title", content: `Catálogo | ${STORE_NAME}` },
      {
        property: "og:description",
        content: "Explore a seleção de produtos importados exclusivos da AG Imports.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/catalogo" },
    ],
    links: [{ rel: "canonical", href: "/catalogo" }],
  }),
  component: CatalogPage,
});

const slugify = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function CatalogPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });

  const set = (patch: Record<string, string>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch }) });

  const query = search.busca.trim().toLowerCase();

  let list = allProducts.filter((product) => {
    if (search.categoria !== "todos" && product.category !== search.categoria) return false;
    if (search.marca !== "todas" && slugify(product.brand) !== search.marca) return false;
    if (search.filtro === "disponiveis" && !product.available) return false;
    if (search.filtro === "novidades" && !product.isNew) return false;
    if (search.filtro === "destaques" && !product.featured) return false;
    if (query) {
      const haystack = [product.name, product.brand, product.category].join(" ").toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  list = [...list].sort((a, b) => {
    if (search.ordem === "menor-preco") return (a.price ?? Infinity) - (b.price ?? Infinity);
    if (search.ordem === "maior-preco") return (b.price ?? -Infinity) - (a.price ?? -Infinity);
    if (search.ordem === "recentes") return Number(b.isNew) - Number(a.isNew);
    return Number(b.featured) - Number(a.featured);
  });

  const hasFilters =
    search.categoria !== "todos" ||
    search.marca !== "todas" ||
    search.filtro !== "todos" ||
    query.length > 0;

  const clear = () =>
    navigate({
      search: {
        categoria: "todos",
        marca: "todas",
        filtro: "todos",
        ordem: "destaques",
        busca: "",
      },
    });

  return (
    <Container className="py-12 sm:py-20">
      <header className="mb-12 border-b border-black/[0.08] pb-10">
        <p className="label-xs text-zinc-500 uppercase tracking-[0.25em]">Coleção</p>
        <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h1 className="text-editorial text-4xl sm:text-5xl md:text-6xl text-zinc-950 font-light">
            Catálogo
          </h1>
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            {list.length} {list.length === 1 ? "peça disponível" : "peças disponíveis"}
          </p>
        </div>
      </header>

      <div className="space-y-8 bg-zinc-50/50 p-6 border border-black/[0.05]">
        <div className="relative max-w-md">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400"
          />
          <input
            type="search"
            value={search.busca}
            onChange={(event) => set({ busca: event.target.value })}
            placeholder="Buscar por peça, marca ou estilo..."
            aria-label="Buscar produto"
            className="w-full border border-black/[0.1] bg-white py-2.5 pl-9 pr-9 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none transition-colors"
          />
          {search.busca ? (
            <button
              type="button"
              onClick={() => set({ busca: "" })}
              aria-label="Limpar busca"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
            >
              <X className="size-3.5" />
            </button>
          ) : null}
        </div>

        <ChipRow
          label="Categorias"
          value={search.categoria}
          onChange={(categoria) => set({ categoria })}
          chips={[
            { value: "todos", label: "Todas" },
            ...categories.map((c) => ({ value: c.slug, label: c.name })),
          ]}
        />

        <ChipRow
          label="Marca"
          value={search.marca}
          onChange={(marca) => set({ marca })}
          chips={[
            { value: "todas", label: "Todas" },
            ...getBrands().map((brand) => ({ value: slugify(brand), label: brand })),
          ]}
        />

        <div className="grid gap-8 md:grid-cols-2 pt-2 border-t border-black/[0.05]">
          <ChipRow
            label="Filtros"
            value={search.filtro}
            onChange={(filtro) => set({ filtro })}
            chips={[
              { value: "todos", label: "Todos" },
              { value: "disponiveis", label: "Disponíveis" },
              { value: "novidades", label: "Novidades" },
              { value: "destaques", label: "Destaques" },
            ]}
          />
          <ChipRow
            label="Ordenar"
            value={search.ordem}
            onChange={(ordem) => set({ ordem })}
            chips={[
              { value: "destaques", label: "Destaques" },
              { value: "recentes", label: "Mais recentes" },
              { value: "menor-preco", label: "Menor preço" },
              { value: "maior-preco", label: "Maior preço" },
            ]}
          />
        </div>
      </div>

      <div className="mt-12">
        {list.length === 0 ? (
          <div className="flex flex-col items-center justify-center border border-black/[0.08] bg-zinc-50/50 py-24 text-center">
            <h2 className="label-xs text-zinc-500 uppercase tracking-widest">Nenhum produto encontrado</h2>
            <p className="mt-3 text-sm font-light text-zinc-600">
              Tente alterar os filtros ou o termo pesquisado.
            </p>
            {hasFilters ? (
              <button
                type="button"
                onClick={clear}
                className="mt-6 border-b border-black pb-0.5 text-xs font-bold uppercase tracking-wider text-black transition-opacity hover:opacity-70"
              >
                Limpar todos os filtros
              </button>
            ) : null}
          </div>
        ) : (
          <ProductGrid products={list} priorityCount={4} />
        )}
      </div>
    </Container>
  );
}
