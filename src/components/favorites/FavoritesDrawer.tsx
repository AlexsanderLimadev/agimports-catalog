import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { X, Heart, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { formatPrice } from "@/lib/format";

export function FavoritesDrawer() {
  const {
    favorites,
    isOpen,
    closeFavorites,
    removeFavorite,
    clearFavorites,
    favoritesCount,
  } = useFavorites();

  const { addItem, openCart } = useQuoteCart();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAddAllToCart = () => {
    favorites.forEach((product) => {
      addItem(product, undefined, false);
    });
    closeFavorites();
    openCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
        onClick={closeFavorites}
        aria-hidden="true"
      />

      {/* Painel lateral estilo Farfetch/SSENSE */}
      <aside
        role="dialog"
        aria-label="Lista de Desejos"
        aria-modal="true"
        className="relative z-50 flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white text-zinc-900 shadow-2xl animate-in slide-in-from-right duration-300"
      >
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b border-zinc-100 px-6">
          <div className="flex items-center gap-2.5">
            <Heart className="size-4 text-zinc-950 fill-zinc-950" strokeWidth={1.8} />
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-zinc-900">
              Lista de Desejos
            </span>
            <span className="text-[11px] font-light text-zinc-500">
              ({favoritesCount} {favoritesCount === 1 ? "peça" : "peças"})
            </span>
          </div>

          <button
            type="button"
            onClick={closeFavorites}
            aria-label="Fechar lista"
            className="p-1.5 text-zinc-500 transition-colors hover:text-black"
          >
            <X className="size-5" strokeWidth={1.5} />
          </button>
        </header>

        {/* Conteúdo / Lista */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {favorites.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex size-14 items-center justify-center border border-zinc-200 bg-zinc-50">
                <Heart className="size-6 text-zinc-400" strokeWidth={1.2} />
              </div>
              <h3 className="mt-5 text-sm font-medium tracking-wide text-zinc-900">
                Sua lista está vazia
              </h3>
              <p className="mt-2 max-w-xs text-xs font-light leading-relaxed text-zinc-500">
                Favorite os produtos que mais gostou clicando no coração dos cards para acompanhar depois.
              </p>
              <button
                type="button"
                onClick={closeFavorites}
                className="mt-6 inline-flex items-center gap-2 border-b-2 border-black pb-0.5 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-900 transition-opacity hover:opacity-75"
              >
                Explorar catálogo
                <ArrowRight className="size-3.5" />
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-zinc-100">
              {favorites.map((product) => {
                const itemImage = product.images[0];
                return (
                  <li key={product.id} className="flex gap-4 py-4">
                    {/* Miniatura 3:4 */}
                    <Link
                      to="/produto/$slug"
                      params={{ slug: product.slug }}
                      onClick={closeFavorites}
                      className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden bg-[#f4f4f6] border border-black/[0.04]"
                    >
                      {itemImage ? (
                        <img
                          src={itemImage}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[9px] text-zinc-400">
                          Sem foto
                        </div>
                      )}
                    </Link>

                    {/* Detalhes do item */}
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500 truncate">
                            {product.brand}
                          </p>
                          <button
                            type="button"
                            onClick={() => removeFavorite(product.id)}
                            aria-label={`Remover ${product.name} dos favoritos`}
                            className="text-zinc-400 transition-colors hover:text-red-600"
                          >
                            <Trash2 className="size-3.5" strokeWidth={1.5} />
                          </button>
                        </div>

                        <Link
                          to="/produto/$slug"
                          params={{ slug: product.slug }}
                          onClick={closeFavorites}
                          className="mt-1 block text-xs font-medium tracking-tight text-zinc-900 truncate hover:text-black"
                        >
                          {product.name}
                        </Link>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <p className="text-xs font-semibold text-zinc-950">
                          {product.price !== null ? (
                            formatPrice(product.price)
                          ) : (
                            <span className="text-[10px] uppercase tracking-wider font-normal text-zinc-500">
                              Sob consulta
                            </span>
                          )}
                        </p>

                        {product.available && (
                          <button
                            type="button"
                            onClick={() => addItem(product)}
                            className="flex items-center gap-1.5 border border-zinc-900 bg-zinc-950 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
                          >
                            <ShoppingBag className="size-3" strokeWidth={1.8} />
                            Adicionar
                          </button>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Rodapé / Ações */}
        {favorites.length > 0 && (
          <footer className="border-t border-zinc-100 bg-[#fbfbfb] p-6 space-y-2.5">
            <button
              type="button"
              onClick={handleAddAllToCart}
              className="flex h-12 w-full items-center justify-center gap-2 bg-zinc-950 text-white text-xs font-semibold uppercase tracking-[0.18em] transition-opacity hover:opacity-90 active:scale-[0.99]"
            >
              <ShoppingBag className="size-4" strokeWidth={1.8} />
              Adicionar Todos à Cotação
            </button>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={clearFavorites}
                className="text-[10px] uppercase tracking-wider text-zinc-500 transition-colors hover:text-black"
              >
                Limpar lista
              </button>
              <button
                type="button"
                onClick={closeFavorites}
                className="text-[10px] uppercase tracking-wider text-zinc-700 transition-colors hover:text-black"
              >
                Continuar navegando
              </button>
            </div>
          </footer>
        )}
      </aside>
    </div>
  );
}
