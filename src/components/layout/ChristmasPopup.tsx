import { useEffect, useState } from "react";
import { X, Instagram } from "lucide-react";
import { INSTAGRAM_DM_URL } from "@/lib/constants";

const STORAGE_KEY = "ag_xmas_2024_dismissed";
const CHRISTMAS_MESSAGE =
  "Olá! Vi o especial de Natal da AG Imports e gostaria de saber mais sobre o frete grátis nas peças exclusivas! 🎄";

export function ChristmasPopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Só mostra se ainda não foi fechado nesta sessão
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const timer = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  function dismiss() {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  }

  function handleDirect() {
    // Copia a mensagem e abre o Direct
    try {
      navigator.clipboard.writeText(CHRISTMAS_MESSAGE).catch(() => {});
    } catch {}
    window.open(INSTAGRAM_DM_URL, "_blank", "noopener,noreferrer");
    dismiss();
  }

  if (!visible) return null;

  return (
    // Overlay
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && dismiss()}
    >
      {/* Card */}
      <div className="relative w-full max-w-sm overflow-hidden rounded-none bg-white shadow-2xl sm:max-w-md">
        {/* Faixa verde escura no topo */}
        <div className="relative bg-[#1a3a2a] px-6 pb-8 pt-7 text-white">
          {/* Fechar */}
          <button
            onClick={dismiss}
            aria-label="Fechar"
            className="absolute right-4 top-4 rounded-full p-1 text-white/60 transition-colors hover:text-white"
          >
            <X className="size-5" strokeWidth={1.5} />
          </button>

          {/* Árvore em SVG inline simples */}
          <div className="mb-4 flex justify-center">
            <svg
              viewBox="0 0 80 80"
              className="size-16"
              aria-hidden="true"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Árvore */}
              <polygon points="40,8 12,52 68,52" fill="#2d6a4f" />
              <polygon points="40,20 16,58 64,58" fill="#40916c" />
              <polygon points="40,34 18,66 62,66" fill="#52b788" />
              {/* Tronco */}
              <rect x="34" y="66" width="12" height="10" rx="1" fill="#774936" />
              {/* Estrela */}
              <polygon
                points="40,2 41.9,7.4 47.5,7.4 43,10.6 44.9,16 40,12.8 35.1,16 37,10.6 32.5,7.4 38.1,7.4"
                fill="#ffd60a"
              />
              {/* Enfeites */}
              <circle cx="30" cy="42" r="2.5" fill="#e63946" />
              <circle cx="50" cy="46" r="2.5" fill="#ffd60a" />
              <circle cx="40" cy="55" r="2.5" fill="#e63946" />
              <circle cx="34" cy="60" r="2" fill="#ffd60a" />
              <circle cx="48" cy="58" r="2" fill="#e63946" />
            </svg>
          </div>

          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[#52b788]">
            Especial de Natal · AG Imports
          </p>
          <h2 className="mt-2 text-center font-serif text-[1.6rem] font-light leading-tight text-white">
            Frete Grátis nas<br />Peças Exclusivas
          </h2>
        </div>

        {/* Corpo branco */}
        <div className="px-6 pb-7 pt-5">
          <p className="text-center text-[13px] font-light leading-relaxed text-zinc-600">
            Neste Natal, peças selecionadas do catálogo com{" "}
            <strong className="font-semibold text-zinc-900">frete grátis</strong> para todo
            o Brasil. Fale agora no Direct e garanta o seu.
          </p>

          <div className="mt-5 grid gap-3">
            <button
              type="button"
              onClick={handleDirect}
              className="flex h-12 w-full items-center justify-center gap-2 bg-[#1a3a2a] text-xs font-semibold uppercase tracking-[0.16em] text-white transition-opacity hover:opacity-90"
            >
              <Instagram className="size-4" strokeWidth={1.8} />
              Falar no Direct
            </button>
            <button
              type="button"
              onClick={dismiss}
              className="text-center text-[11px] font-light text-zinc-400 underline-offset-2 hover:text-zinc-600 hover:underline"
            >
              Continuar navegando
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
