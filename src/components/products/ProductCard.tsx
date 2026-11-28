import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag } from "lucide-react";
import { ProductImage } from "./ProductImage";
import { formatPrice } from "@/lib/format";
import { CATEGORY_LABELS, type Product } from "@/data/products";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { useFavorites } from "@/context/FavoritesContext";

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const { addItem } = useQuoteCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(product.id);
  const hoverImage = product.images[1];
  const categoryTag = CATEGORY_LABELS[product.category] ?? product.category.toUpperCase();

  // Nomenclatura limpa, sem traços, sem "Peça 01" ou números mecânicos
  const cleanTitle = (() => {
    const brandLower = product.brand.toLowerCase();

    let sanitized = product.name
      .replace(/[—–-]/g, " ")
      .replace(/\bpeça\s*\d+\b/gi, "")
      .replace(/\s+/g, " ")
      .trim();

    if (new RegExp(`^${brandLower}\\s*\\d+$`, "i").test(sanitized)) {
      if (categoryTag === "CAMISETAS") return `Camiseta ${product.brand}`;
      if (categoryTag === "TÊNIS") return `Tênis ${product.brand}`;
      if (categoryTag === "BONÉS") return `Boné ${product.brand}`;
      if (categoryTag === "POLOS") return `Polo ${product.brand}`;
      if (categoryTag === "CAMISARIA") return `Camisa ${product.brand}`;
      if (categoryTag === "SANDÁLIAS") return `Sandália ${product.brand}`;
      if (categoryTag === "BOLSAS") return `Bolsa ${product.brand}`;
      if (categoryTag === "ÓCULOS") return `Óculos ${product.brand}`;
      if (categoryTag === "MODA PRAIA") return `Short ${product.brand}`;
      return `${product.brand}`;
    }

    sanitized = sanitized.replace(/\s+\d{1,3}$/, "").trim();
    return sanitized || product.name;
  })();

  return (
    <div className="group relative block w-full">
      <Link
        to="/produto/$slug"
        params={{ slug: product.slug }}
        className="block w-full"
      >
        {/* Contêiner de imagem 3:4 com fundo neutro claro estilo Farfetch */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f4f4f6] border border-black/[0.04]">
          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
            <ProductImage
              product={product}
              priority={!!priority}
              className="h-full w-full object-cover"
            />

            {hoverImage ? (
              <ProductImage
                product={product}
                src={hoverImage}
                className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
              />
            ) : null}
          </div>

          {/* Badges de status */}
          <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col gap-1.5 z-10">
            {product.isNew && (
              <span className="bg-zinc-950 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.2em] text-white">
                NOVO
              </span>
            )}
            {!product.available && (
              <span className="bg-zinc-200 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.2em] text-zinc-700">
                ESGOTADO
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Botão de Favorito no topo direito (fora do Link para não interferir na navegação) */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleFavorite(product);
        }}
        aria-label={fav ? `Remover ${cleanTitle} dos favoritos` : `Salvar ${cleanTitle} nos favoritos`}
        className="absolute right-2.5 top-2.5 z-20 flex size-8 items-center justify-center border border-black/[0.08] bg-white/90 text-zinc-700 shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:text-black active:scale-95"
        title={fav ? "Remover dos favoritos" : "Salvar nos favoritos"}
      >
        <Heart
          className={`size-3.5 transition-colors ${fav ? "fill-zinc-950 text-zinc-950" : "text-zinc-600"}`}
          strokeWidth={1.8}
        />
      </button>

      {/* Botão rápido para adicionar à cotação */}
      {product.available && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addItem(product);
          }}
          aria-label={`Adicionar ${cleanTitle} à cotação`}
          className="absolute bottom-[4.5rem] right-2.5 z-20 flex size-9 items-center justify-center bg-zinc-950 text-white shadow-md transition-all duration-200 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-zinc-800 hover:scale-105 active:scale-95"
          title="Adicionar à cotação"
        >
          <ShoppingBag className="size-3.5" strokeWidth={1.8} />
        </button>
      )}

      {/* Legenda editorial estilo SSENSE / Farfetch */}
      <div className="mt-3 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
            {product.brand}
          </p>
          <span className="text-[9px] uppercase tracking-wider text-zinc-400">
            {categoryTag}
          </span>
        </div>

        <Link
          to="/produto/$slug"
          params={{ slug: product.slug }}
          className="block truncate text-[13px] font-medium tracking-tight text-zinc-900 transition-colors duration-200 hover:text-black"
        >
          {cleanTitle}
        </Link>

        <p className="pt-0.5 text-[13px] font-semibold text-zinc-950">
          {product.price === null ? (
            <span className="text-[10px] uppercase tracking-[0.15em] font-normal text-zinc-500">
              Sob consulta
            </span>
          ) : (
            formatPrice(product.price)
          )}
        </p>
      </div>
    </div>
  );
}
