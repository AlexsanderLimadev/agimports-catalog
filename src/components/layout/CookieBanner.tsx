import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { COOKIE_CONSENT_STORAGE_KEY } from "@/lib/constants";

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Evita erro de hidratação e só checa no client-side
    const consent = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!consent) {
      setShow(true);
    }
  }, []);

  const handleConsent = (value: "accepted" | "rejected") => {
    window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, value);
    setShow(false);

    // Se aceitar, dispara um evento para que o script do GA4 seja carregado imediatamente na mesma sessão
    if (value === "accepted") {
      window.dispatchEvent(new Event("cookie-consent-updated"));
    }
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 animate-in slide-in-from-bottom-5 duration-500 border-t border-black/[0.1] bg-white/95 backdrop-blur-md p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] sm:p-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-xs font-light text-zinc-600 sm:max-w-2xl leading-relaxed">
          Utilizamos cookies essenciais para o funcionamento do catálogo e métricas anônimas de navegação.
          Ao navegar, você concorda com nossos{" "}
          <Link
            to="/termos-de-uso"
            className="text-zinc-950 underline underline-offset-2 hover:opacity-75 font-normal"
          >
            Termos de Uso
          </Link>
          ,{" "}
          <Link
            to="/politica-de-privacidade"
            className="text-zinc-950 underline underline-offset-2 hover:opacity-75 font-normal"
          >
            Privacidade
          </Link>{" "}
          e{" "}
          <Link
            to="/politica-de-cookies"
            className="text-zinc-950 underline underline-offset-2 hover:opacity-75 font-normal"
          >
            Cookies
          </Link>
          .
        </div>
        <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto sm:flex-row">
          <button
            type="button"
            onClick={() => handleConsent("rejected")}
            className="border border-zinc-300 bg-white px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-700 transition-colors hover:border-black hover:text-black"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => handleConsent("accepted")}
            className="bg-zinc-950 px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-opacity hover:opacity-90"
          >
            Aceitar Todos
          </button>
        </div>
      </div>
    </div>
  );
}
