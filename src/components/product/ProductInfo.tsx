import { useState } from "react";
import { Instagram, ShoppingBag, Share2, Check, Heart } from "lucide-react";
import { ProductDetails } from "./ProductDetails";
import { formatPrice } from "@/lib/format";
import { getProductMessage, openDirect } from "@/lib/contact";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { useFavorites } from "@/context/FavoritesContext";
import type { Product } from "@/data/products";

export function ProductInfo({
  product,
  category,
}: {
  product: Product;
  category?: string | undefined;
}) {
  const { addItem } = useQuoteCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(product.id);
  const [copied, setCopied] = useState(false);

  // Determina as opções de tamanho com base na categoria
  const sizes = (() => {
    if (product.size) return [product.size];
    const cat = product.category.toLowerCase();
    if (cat === "tenis" || cat === "birkenstocks") {
      return ["38", "39", "40", "41", "42", "43", "44"];
    }
    if (
      cat === "amiri" ||
      cat === "off-white" ||
      cat === "polo-ralph-lauren" ||
      cat === "f1" ||
      cat === "casa-blanca" ||
      cat === "vilebrequin" ||
      cat === "feminino"
    ) {
      return ["P", "M", "G", "GG"];
    }
    if (cat === "bones" || cat === "bolsas-femininas" || cat === "oculos-blue-blocker" || cat === "acessorios") {
      return ["Único"];
    }
    return ["Único"];
  })();

  const [selectedSize, setSelectedSize] = useState<string>(sizes[0] || "Único");

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} | AG Imports`,
          text: `Confira ${product.name} na AG Imports`,
          url,
        });
        return;
      } catch {
        // Usuário cancelou ou navegador não suportou
      }
    }

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="lg:sticky lg:top-24 lg:self-start space-y-8">
      {/* Marca e Nome */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
          {product.brand}
        </p>
        <h1 className="mt-2 text-3xl font-light tracking-tight text-zinc-950 sm:text-4xl">
          {product.name}
        </h1>

        <div className="mt-4 flex items-baseline gap-4">
          <p className="text-2xl font-light text-zinc-950">
            {product.price === null ? (
              <span className="text-xs uppercase tracking-[0.2em] font-medium text-zinc-500">
                Preço sob consulta
              </span>
            ) : (
              formatPrice(product.price)
            )}
          </p>

          <span
            className={`text-[9px] uppercase tracking-[0.2em] font-semibold px-2 py-0.5 border ${
              product.available
                ? "border-emerald-600/30 text-emerald-700 bg-emerald-50"
                : "border-zinc-300 text-zinc-600 bg-zinc-100"
            }`}
          >
            {product.available ? "Disponível" : "Esgotado"}
          </span>
        </div>
      </div>

      {/* Descrição */}
      {product.description ? (
        <p className="max-w-prose text-sm font-light leading-relaxed text-zinc-600">
          {product.description}
        </p>
      ) : null}

      {/* Seletor de Tamanho */}
      {sizes.length > 0 && sizes[0] !== "Único" && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between text-xs">
            <span className="uppercase tracking-[0.15em] font-medium text-zinc-500 text-[11px]">
              Selecione o Tamanho
            </span>
            <span className="font-semibold text-zinc-950">{selectedSize}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => {
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`h-10 min-w-10 px-3.5 text-xs uppercase tracking-wider transition-all duration-200 font-medium ${
                    isSelected
                      ? "bg-zinc-950 text-white"
                      : "border border-zinc-200 bg-white text-zinc-700 hover:border-black hover:text-black"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Ações de Compra & Cotação */}
      <div className="space-y-3 pt-2">
        {/* Botão 1: Adicionar à Sacola de Cotação */}
        <button
          type="button"
          onClick={() => addItem(product, selectedSize)}
          className="flex h-12 w-full items-center justify-center gap-2.5 bg-zinc-950 text-white text-xs font-semibold uppercase tracking-[0.18em] transition-opacity hover:opacity-90 active:scale-[0.99]"
        >
          <ShoppingBag className="size-4" strokeWidth={1.8} />
          Adicionar à Minha Seleção
        </button>

        {/* Botão 2: Consultar esta peça no direct do Instagram (a mensagem é copiada) */}
        <button
          type="button"
          onClick={() => openDirect(getProductMessage(product, selectedSize))}
          className="flex h-12 w-full items-center justify-center gap-2.5 border border-zinc-900 bg-transparent text-zinc-950 text-xs font-semibold uppercase tracking-[0.18em] transition-all hover:bg-zinc-950 hover:text-white"
        >
          <Instagram className="size-4" strokeWidth={1.8} />
          Consultar Esta Peça no Instagram
        </button>
        <p className="text-center text-[10px] font-light text-zinc-500">
          Você recebe a mensagem pronta com o link da peça, é só colar no direct.
        </p>

        {/* Ações Secundárias: Favoritar e Compartilhar */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => toggleFavorite(product)}
            className={`flex h-10 w-full items-center justify-center gap-2 border text-[11px] font-semibold uppercase tracking-[0.15em] transition-all ${
              fav
                ? "border-zinc-900 bg-zinc-950 text-white"
                : "border-zinc-200 bg-white text-zinc-700 hover:border-black hover:text-black"
            }`}
          >
            <Heart
              className={`size-3.5 transition-colors ${fav ? "fill-white text-white" : "text-zinc-600"}`}
              strokeWidth={1.8}
            />
            <span>{fav ? "Favoritado" : "Favoritar"}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="flex h-10 w-full items-center justify-center gap-2 border border-zinc-200 bg-white text-[11px] font-semibold uppercase tracking-[0.15em] text-zinc-700 transition-all hover:border-black hover:text-black"
          >
            {copied ? (
              <>
                <Check className="size-3.5 text-emerald-600" strokeWidth={1.8} />
                <span className="text-emerald-700">Copiado!</span>
              </>
            ) : (
              <>
                <Share2 className="size-3.5 text-zinc-600" strokeWidth={1.8} />
                <span>Compartilhar</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Detalhes Técnicos */}
      <div className="pt-4">
        <ProductDetails product={product} category={category} />
      </div>
    </div>
  );
}
