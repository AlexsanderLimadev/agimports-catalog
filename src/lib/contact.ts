import { INSTAGRAM_DM_URL } from "./constants";
import type { Product } from "@/data/products";

/** Direct da loja no Instagram. O Instagram não aceita texto pré-preenchido na URL. */
export const DIRECT_URL = INSTAGRAM_DM_URL;

/** Endereço público da peça, no domínio em que o cliente está navegando. */
export function getProductUrl(product: Pick<Product, "slug">) {
  return `${window.location.origin}/produto/${product.slug}`;
}

export function getProductMessage(product: Product, size?: string) {
  const sizeText = size ? `, tamanho ${size}` : "";
  const intro = product.available
    ? "Olá! Gostei dessa peça, gostaria de mais informações."
    : "Olá! Gostei dessa peça, mas ela consta como esgotada. Gostaria de saber sobre reposição.";
  return `${intro}\n\n${product.name} (${product.brand}${sizeText})\n${getProductUrl(product)}`;
}

type DirectState = { open: boolean; message: string };
let state: DirectState = { open: false, message: "" };
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export const directStore = {
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  getSnapshot: () => state,
  getServerSnapshot: (): DirectState => ({ open: false, message: "" }),
  close() {
    state = { ...state, open: false };
    emit();
  },
};

/** Copia o texto. Tenta a API moderna e cai para execCommand (iOS/Safari antigos). */
export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

/**
 * Mostra a mensagem pronta numa janela com "Copiar" e "Abrir direct".
 * O Instagram não aceita texto pré-preenchido e alguns celulares bloqueiam a cópia
 * quando o app abre no mesmo toque; por isso o cliente vê a mensagem e confirma.
 */
export function openDirect(message?: string) {
  if (!message) {
    window.open(DIRECT_URL, "_blank", "noopener,noreferrer");
    return;
  }
  state = { open: true, message };
  emit();
  void copyText(message);
}
