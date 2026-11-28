import { Link } from "@tanstack/react-router";
import { Container } from "@/components/ui/Container";
import { CNPJ, EMAIL_CONTATO, ENDERECO, INSTAGRAM_URL, NAV_LINKS, RAZAO_SOCIAL, STORE_NAME } from "@/lib/constants";
import { GENERAL_WHATSAPP_URL } from "@/lib/whatsapp";
import mark from "@/assets/ag-imports-mark.png";

export function Footer() {
  return (
    <footer className="border-t border-black/[0.08] bg-[#fbfbfb]">
      <Container className="grid gap-12 py-16 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0 space-y-4">
          <div className="flex items-center gap-3">
            <img src={mark} alt="" aria-hidden className="h-8 w-auto" />
            <span className="text-editorial text-2xl leading-none tracking-wide text-zinc-950 font-medium">
              {STORE_NAME}
            </span>
          </div>
          <p className="max-w-sm text-sm text-zinc-600 font-light leading-relaxed">
            Curadoria especializada em streetwear e peças importadas raras.
            Autenticidade garantida e atendimento privativo.
          </p>
        </div>

        <nav className="flex flex-col gap-3 md:items-end">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-xs uppercase tracking-[0.18em] font-medium text-zinc-600 transition-colors hover:text-black"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-[0.18em] font-medium text-zinc-600 transition-colors hover:text-black"
          >
            Instagram
          </a>
          <a
            href={GENERAL_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-[0.18em] font-medium text-zinc-600 transition-colors hover:text-black"
          >
            WhatsApp
          </a>
        </nav>
      </Container>

      {(RAZAO_SOCIAL || CNPJ || ENDERECO || EMAIL_CONTATO) && (
        <Container className="border-t border-border py-4">
          <p className="text-xs text-muted-foreground">
            {[RAZAO_SOCIAL, CNPJ && `CNPJ ${CNPJ}`, ENDERECO, EMAIL_CONTATO].filter(Boolean).join(" · ")}
          </p>
        </Container>
      )}

      <Container className="flex flex-col-reverse justify-between gap-4 border-t border-border py-6 sm:flex-row sm:items-center">
        <p className="label-xs text-muted-foreground">© 2026 {STORE_NAME}</p>
        <div className="flex flex-wrap gap-4 sm:gap-6">
          <Link to="/termos-de-uso" className="text-xs text-zinc-500 transition-colors hover:text-black">
            Termos de Uso
          </Link>
          <Link to="/politica-de-privacidade" className="text-xs text-zinc-500 transition-colors hover:text-black">
            Privacidade
          </Link>
          <Link to="/politica-de-cookies" className="text-xs text-zinc-500 transition-colors hover:text-black">
            Cookies
          </Link>
        </div>
      </Container>
    </footer>
  );
}
