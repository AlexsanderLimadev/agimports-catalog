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

/**
 * Copia a mensagem (para o cliente só colar) e abre o direct da loja.
 * Chamar direto do clique: navegadores bloqueiam janelas abertas depois de await.
 */
export function openDirect(message?: string) {
  if (message && typeof navigator !== "undefined" && navigator.clipboard) {
    navigator.clipboard.writeText(message).catch(() => {});
  }
  window.open(DIRECT_URL, "_blank", "noopener,noreferrer");
}
