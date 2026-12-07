import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useId } from "react";
import { Search, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ProductGrid } from "@/components/products/ProductGrid";
import { visibleProducts as allProducts } from "@/data/products";
import { STORE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

// From Uiverse.io by Admin12121 - https://uiverse.io/Admin12121/cold-bobcat-20
// MIT License, Copyright (c) Admin12121 (Admin12121)
const FILTER_TABS = [
  { value: "todos",     label: "Todas"     },
  { value: "novidades", label: "Novidades" },
  { value: "destaques", label: "Destaques" },
] as const;

function FilterTabs({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const name = useId(); // scoped — won't collide with other radio groups
  const activeIndex = FILTER_TABS.findIndex((t) => t.value === value);
  const idx = activeIndex === -1 ? 0 : activeIndex;

  return (
    <div
      className="catalog-filter-tabs"
      // CSS custom properties drive the sliding indicator
      style={
        {
          "--catalog-active": idx,
          "--catalog-count": FILTER_TABS.length,
        } as React.CSSProperties
      }
    >
      {FILTER_TABS.map((tab, i) => (
        <label
          key={tab.value}
          className={cn("catalog-filter-tab-label", idx === i && "catalog-filter-tab-label--active")}
        >
          <input
            type="radio"
            name={name}
            value={tab.value}
            checked={idx === i}
            onChange={() => onChange(tab.value)}
            className="sr-only"
          />
          {tab.label}
        </label>
      ))}

      <style>{`
        .catalog-filter-tabs {
          --cft-radius: 8px;
          --cft-height: 40px;
          --cft-speed: 0.25s;
          --cft-ease: linear(
            0,
            0.1641 3.52%, 0.311 7.18%, 0.4413 10.99%,
            0.5553 14.96%, 0.6539 19.12%, 0.738 23.5%,
            0.8086 28.15%, 0.8662 33.12%, 0.9078 37.92%,
            0.9405 43.12%, 0.965 48.84%, 0.9821 55.28%,
            0.992 61.97%, 0.9976 70.09%, 1
          );

          /* light mode */
          --cft-bg: hsl(0 0% 93%);
          --cft-border-color: hsl(0 0% 85%);
          --cft-indicator: hsl(0 0% 100%);
          --cft-indicator-shadow: 0 1px 4px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.06);
          --cft-text-inactive: hsl(0 0% 42%);
          --cft-text-active: hsl(0 0% 10%);

          height: var(--cft-height);
          display: grid;
          grid-auto-flow: column;
          grid-auto-columns: 1fr;
          background: var(--cft-bg);
          border-radius: var(--cft-radius);
          border: 1px solid var(--cft-border-color);
          position: relative;
          flex-shrink: 0;
          padding: 3px;
          gap: 2px;
        }

        /* sliding white pill */
        .catalog-filter-tabs::after {
          pointer-events: none;
          content: "";
          width: calc((100% - 8px) / var(--catalog-count));
          height: calc(100% - 6px);
          background: var(--cft-indicator);
          box-shadow: var(--cft-indicator-shadow);
          position: absolute;
          top: 3px;
          left: 3px;
          border-radius: calc(var(--cft-radius) - 3px);
          translate: calc(var(--catalog-active, 0) * calc(100% + 2px)) 0;
          transition: translate var(--cft-speed) var(--cft-ease);
        }

        .catalog-filter-tab-label {
          padding: 0 clamp(10px, 10px + 6px, 20px);
          cursor: pointer;
          text-align: center;
          height: 100%;
          display: grid;
          place-items: center;
          border-radius: calc(var(--cft-radius) - 4px);
          color: var(--cft-text-inactive);
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          white-space: nowrap;
          transition: color var(--cft-speed) ease;
          user-select: none;
          position: relative;
          z-index: 1;
        }

        .catalog-filter-tab-label--active {
          color: var(--cft-text-active);
        }

        /* dark mode overrides */
        html.dark .catalog-filter-tabs {
          --cft-bg: hsl(0 0% 10%);
          --cft-border-color: hsl(0 0% 18%);
          --cft-indicator: hsl(0 0% 17%);
          --cft-indicator-shadow: 0 1px 4px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06);
          --cft-text-inactive: hsl(0 0% 48%);
          --cft-text-active: hsl(0 0% 95%);
        }

        /* focus-visible ring */
        .catalog-filter-tabs:has(:focus-visible)::after {
          outline: 2px solid currentColor;
          outline-offset: 2px;
        }
      `}</style>
    </div>
  );
}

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

  // "categoria" vem de links antigos (cards da home): hoje categoria e marca são a mesma coisa.
  const activeBrand =
    search.marca !== "todas"
      ? search.marca
      : search.categoria !== "todos"
        ? search.categoria
        : "todas";

  const matchesQuery = (product: (typeof allProducts)[number]) =>
    !query ||
    [product.name, product.brand, product.category].join(" ").toLowerCase().includes(query);

  // Marcas com produto visível (respeitando a busca), da que tem mais peças para a que tem menos.
  const brandCounts = new Map<string, { label: string; count: number }>();
  for (const product of allProducts) {
    if (!matchesQuery(product)) continue;
    const key = slugify(product.brand);
    const entry = brandCounts.get(key) ?? { label: product.brand, count: 0 };
    entry.count += 1;
    brandCounts.set(key, entry);
  }
  const brandChips = [
    {
      value: "todas",
      label: "Todas",
      count: [...brandCounts.values()].reduce((n, b) => n + b.count, 0),
    },
    ...[...brandCounts.entries()]
      .map(([value, b]) => ({ value, label: b.label, count: b.count }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)),
  ];

  let list = allProducts.filter((product) => {
    if (
      activeBrand !== "todas" &&
      slugify(product.brand) !== activeBrand &&
      product.category !== activeBrand
    )
      return false;
    if (search.filtro === "disponiveis" && !product.available) return false;
    if (search.filtro === "novidades" && !product.isNew) return false;
    if (search.filtro === "destaques" && !product.featured) return false;
    if (!matchesQuery(product)) return false;
    return true;
  });

  list = [...list].sort((a, b) => {
    if (search.ordem === "menor-preco") return (a.price ?? Infinity) - (b.price ?? Infinity);
    if (search.ordem === "maior-preco") return (b.price ?? -Infinity) - (a.price ?? -Infinity);
    if (search.ordem === "recentes") return Number(b.isNew) - Number(a.isNew);
    return Number(b.featured) - Number(a.featured);
  });

  const hasFilters = activeBrand !== "todas" || search.filtro !== "todos" || query.length > 0;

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

      <div className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400"
            />
            <input
              type="search"
              value={search.busca}
              onChange={(event) => set({ busca: event.target.value })}
              placeholder="Buscar marca ou peça..."
              aria-label="Buscar produto"
              className="h-11 w-full appearance-none border border-black/[0.12] bg-white pl-9 pr-9 [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-cancel-button]:appearance-none text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none transition-colors"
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

          {/* From Uiverse.io by Admin12121 - https://uiverse.io/Admin12121/cold-bobcat-20
              MIT License, Copyright (c) Admin12121 (Admin12121) */}
          <FilterTabs
            value={search.filtro}
            onChange={(v) => set({ filtro: v })}
          />
        </div>

        <div
          role="group"
          aria-label="Filtrar por marca"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
        >
          {brandChips.map((chip) => {
            const active = chip.value === activeBrand;
            return (
              <button
                key={chip.value}
                type="button"
                aria-pressed={active}
                onClick={() => set({ marca: chip.value, categoria: "todos" })}
                className={cn(
                  "shrink-0 border px-4 py-2.5 text-[11px] font-medium uppercase tracking-wider transition-colors",
                  active
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-black/[0.12] bg-white text-zinc-700 hover:border-zinc-900",
                )}
              >
                {chip.label}
                <span
                  className={cn("ml-2 text-[10px]", active ? "text-white/60" : "text-zinc-400")}
                >
                  {chip.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-12">
        {list.length === 0 ? (
          <div className="flex flex-col items-center justify-center border border-black/[0.08] bg-zinc-50/50 py-24 text-center">
            <h2 className="label-xs text-zinc-500 uppercase tracking-widest">
              Nenhum produto encontrado
            </h2>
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
