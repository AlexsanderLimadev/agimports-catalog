import { createPortal } from "react-dom";
import { Link } from "@tanstack/react-router";
import { Heart, Instagram, MessageCircle, ShoppingBag, X } from "lucide-react";
import { INSTAGRAM_URL, NAV_LINKS, STORE_NAME } from "@/lib/constants";
import { GENERAL_WHATSAPP_URL } from "@/lib/whatsapp";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { useFavorites } from "@/context/FavoritesContext";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { totalItems, openCart } = useQuoteCart();
  const { favoritesCount, openFavorites } = useFavorites();
  if (!open || typeof document === "undefined") return null;

  // Portal no body: o header tem backdrop-blur e prenderia o "fixed" na altura dele.
  return createPortal(
    <div
      id="menu-mobile"
      className="fixed inset-0 z-[60] flex flex-col bg-white animate-in fade-in duration-300 md:hidden"
    >
      <div className="flex h-16 items-center justify-between px-6 border-b border-zinc-200">
        <span className="text-[12px] font-semibold uppercase tracking-[0.25em] text-zinc-900">
          {STORE_NAME}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar menu"
          className="p-2 text-zinc-700 transition-colors hover:text-black"
        >
          <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
        </button>
      </div>

      <nav className="flex flex-1 flex-col px-6 pt-8">
        <div className="space-y-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={onClose}
              className="block py-4 text-2xl font-light tracking-tight text-zinc-900 border-b border-zinc-100 transition-colors hover:text-zinc-600"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-200 space-y-3">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center gap-3 py-2 text-sm text-zinc-700 transition-colors hover:text-black"
          >
            <Instagram aria-hidden="true" className="size-4" strokeWidth={1.5} />
            <span className="text-xs uppercase tracking-[0.15em] font-medium">Instagram</span>
          </a>

          <button
            type="button"
            onClick={() => {
              onClose();
              openFavorites();
            }}
            className="flex w-full items-center justify-between py-2 text-sm text-zinc-700 transition-colors hover:text-black"
          >
            <div className="flex items-center gap-3">
              <Heart aria-hidden="true" className="size-4" strokeWidth={1.5} />
              <span className="text-xs uppercase tracking-[0.15em] font-medium">Lista de Desejos</span>
            </div>
            {favoritesCount > 0 && (
              <span className="bg-zinc-900 px-2 py-0.5 text-[10px] font-bold text-white">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              openCart();
            }}
            className="flex w-full items-center justify-between py-2 text-sm text-zinc-700 transition-colors hover:text-black"
          >
            <div className="flex items-center gap-3">
              <ShoppingBag aria-hidden="true" className="size-4" strokeWidth={1.5} />
              <span className="text-xs uppercase tracking-[0.15em] font-medium">Sacola de Cotação</span>
            </div>
            {totalItems > 0 && (
              <span className="bg-zinc-900 px-2 py-0.5 text-[10px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </button>

          <a
            href={GENERAL_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="mt-6 flex h-12 items-center justify-center gap-2 bg-zinc-950 text-white text-xs font-semibold uppercase tracking-[0.2em] transition-opacity hover:opacity-90"
          >
            <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.5} />
            Atendimento no WhatsApp
          </a>
        </div>
      </nav>
    </div>,
    document.body,
  );
}
