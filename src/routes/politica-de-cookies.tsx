import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/ui/Container";
import { STORE_NAME, COOKIE_CONSENT_STORAGE_KEY } from "@/lib/constants";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/politica-de-cookies")({
  head: () => ({
    meta: [
      { title: `Política de Cookies | ${STORE_NAME}` },
      { name: "description", content: "Nossa política de cookies e rastreamento." },
    ],
  }),
  component: PoliticaCookiesPage,
});

function PoliticaCookiesPage() {
  const [consentStatus, setConsentStatus] = useState<string | null>(null);

  useEffect(() => {
    setConsentStatus(window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY));
  }, []);

  const clearConsent = () => {
    window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
    window.location.reload();
  };

  return (
    <Container className="py-16 md:py-24">
      <header className="border-b border-black/[0.08] pb-8">
        <p className="label-xs text-zinc-500 uppercase tracking-widest">Legal</p>
        <h1 className="text-editorial mt-4 max-w-2xl text-4xl sm:text-5xl text-zinc-950 font-light">
          Política de Cookies
        </h1>
        <p className="mt-4 text-xs font-mono uppercase tracking-wider text-zinc-500">
          Última atualização: 2026
        </p>
      </header>

      <div className="mt-12 max-w-3xl space-y-8 text-sm font-light leading-relaxed text-zinc-700">
        <p>
          Um cookie é um pequeno arquivo de texto salvo no seu computador ou dispositivo móvel ao visitar o nosso site.
        </p>

        <section className="space-y-3">
          <h2 className="text-base font-semibold uppercase tracking-wider text-zinc-950">
            Quais cookies utilizamos?
          </h2>
          <p>A {STORE_NAME} utiliza dois tipos principais de cookies:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="font-semibold text-zinc-900">Cookies Essenciais:</strong> Necessários para que o site funcione corretamente. Eles salvam, por exemplo, o fato de você já ter visto o popup promocional ou se já respondeu ao nosso banner de cookies. Não podem ser desativados.
            </li>
            <li>
              <strong className="font-semibold text-zinc-900">Cookies de Análise (Google Analytics 4):</strong> Permitem coletar dados anônimos sobre como os visitantes utilizam nosso catálogo (quais marcas são mais acessadas, origem do tráfego). Esses cookies <strong>só são ativados</strong> com o seu consentimento explícito.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold uppercase tracking-wider text-zinc-950">
            Seu Consentimento Atual
          </h2>
          <div className="border border-black/[0.08] bg-zinc-50/70 p-6">
            <p className="mb-4 text-xs text-zinc-600">
              Status atual:{" "}
              <strong className="font-bold text-zinc-950">
                {consentStatus === "accepted" ? "Aceitos" : consentStatus === "rejected" ? "Recusados" : "Não definido"}
              </strong>
            </p>
            <button
              onClick={clearConsent}
              className="border border-zinc-900 bg-white px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-white"
            >
              Redefinir Preferências
            </button>
          </div>
        </section>
      </div>
    </Container>
  );
}
