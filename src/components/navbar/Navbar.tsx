import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Heart, Instagram, Menu, Moon, ShoppingBag, Sun } from "lucide-react";
import { MobileMenu } from "./MobileMenu";
import { Container } from "@/components/ui/Container";
import { INSTAGRAM_URL, NAV_LINKS, STORE_NAME } from "@/lib/constants";
import { DIRECT_URL } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { useTheme } from "@/context/ThemeContext";
import mark from "@/assets/ag-imports-mark.png";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { totalItems, openCart } = useQuoteCart();
  const { favoritesCount, openFavorites } = useFavorites();
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Top Banner de anúncio editorial (Estilo Farfetch/SSENSE) */}
      <div className="border-b border-black/[0.06] bg-[#09090b] text-[#f4f4f5] text-[10px] tracking-[0.22em] uppercase py-2 text-center font-medium dark:border-white/[0.06]">
        <span>Curadoria Internacional • Importações Exclusivas • Atendimento via Instagram</span>
      </div>

      <header
        className={cn(
          "sticky top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-black/[0.08] bg-background/95 backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)]"
            : "border-b border-black/[0.05] bg-background/80 backdrop-blur-sm dark:border-white/[0.05]",
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-6">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-3 transition-opacity duration-200 hover:opacity-80"
            aria-label={`Início: ${STORE_NAME}`}
          >
            <img src={mark} alt={STORE_NAME} className="h-7 w-auto" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.28em] text-foreground">
              {STORE_NAME}
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="link-underline label-xs text-muted-foreground transition-colors duration-200 hover:text-foreground data-[status=active]:text-foreground font-medium"
              >
                {link.label}
              </Link>
            ))}

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da AG Imports"
              className="text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              <Instagram aria-hidden="true" className="size-4" strokeWidth={1.5} />
            </a>

            <a
              href={DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="label-xs flex items-center gap-1.5 border-b border-border pb-0.5 text-muted-foreground transition-colors duration-200 hover:border-foreground hover:text-foreground font-medium"
            >
              <Instagram aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
              Direct
            </a>

            {/* Botão Dark Mode Desktop */}
            <button
              type="button"
              onClick={toggle}
              aria-label={theme === "dark" ? "Mudar para modo claro" : "Mudar para modo escuro"}
              className="text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              {theme === "dark"
                ? <Sun aria-hidden="true" className="size-4" strokeWidth={1.5} />
                : <Moon aria-hidden="true" className="size-4" strokeWidth={1.5} />
              }
            </button>

            {/* Botão de Favoritos no Desktop */}
            <button
              type="button"
              onClick={openFavorites}
              aria-label="Ver lista de desejos"
              className="relative flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
              title="Lista de Desejos"
            >
              <Heart
                className={`size-4 transition-transform hover:scale-110 ${
                  favoritesCount > 0 ? "fill-foreground text-foreground" : ""
                }`}
                strokeWidth={1.5}
              />
              {favoritesCount > 0 && (
                <span className="flex size-4 items-center justify-center bg-foreground text-[9px] font-bold text-background">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Botão de Sacola / Cotação no Desktop */}
            <button
              type="button"
              onClick={openCart}
              aria-label="Ver sacola de cotação"
              className="group relative flex items-center gap-2 border border-foreground bg-foreground px-4 py-2 text-background transition-all hover:opacity-80"
            >
              <ShoppingBag className="size-3.5 text-background transition-transform group-hover:scale-105" strokeWidth={1.5} />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">Cotação</span>
              {totalItems > 0 && (
                <span className="flex size-4 items-center justify-center bg-background text-[9px] font-bold text-foreground">
                  {totalItems}
                </span>
              )}
            </button>
          </nav>

          {/* Ações Mobile: Dark Mode + Favoritos + Sacola + Menu */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggle}
              aria-label={theme === "dark" ? "Mudar para modo claro" : "Mudar para modo escuro"}
              className="p-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              {theme === "dark"
                ? <Sun aria-hidden="true" className="size-[18px]" strokeWidth={1.5} />
                : <Moon aria-hidden="true" className="size-[18px]" strokeWidth={1.5} />
              }
            </button>

            <button
              type="button"
              onClick={openFavorites}
              aria-label="Ver lista de desejos"
              className="relative p-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Heart
                className={`size-[18px] ${favoritesCount > 0 ? "fill-foreground text-foreground" : ""}`}
                strokeWidth={1.5}
              />
              {favoritesCount > 0 && (
                <span className="absolute right-1 top-1 flex size-3.5 items-center justify-center bg-foreground text-[8px] font-bold text-background">
                  {favoritesCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label="Ver sacola de cotação"
              className="relative p-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <ShoppingBag className="size-[19px]" strokeWidth={1.5} />
              {totalItems > 0 && (
                <span className="absolute right-1 top-1 flex size-3.5 items-center justify-center bg-foreground text-[8px] font-bold text-background">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="p-1.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Menu aria-hidden="true" className="size-5" strokeWidth={1.5} />
            </button>
          </div>
        </Container>

        <MobileMenu open={open} onClose={() => setOpen(false)} />
      </header>
    </>
  );
}
