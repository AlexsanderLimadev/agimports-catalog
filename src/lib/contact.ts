import { INSTAGRAM_DM_URL } from "./constants";
import type { Product } from "@/data/products";

/** Direct da loja no Instagram. O Instagram não aceita texto pré-preenchido na URL. */
export const DIRECT_URL = INSTAGRAM_DM_URL;

export function getProductMessage(product: Product, size?: string) {
  const sizeText = size ? ` (Tamanho: ${size})` : "";
  return product.available
    ? `Olá! Tenho interesse na peça ${product.name} [${product.brand}]${sizeText}. Gostaria de confirmar disponibilidade e envio.`
    : `Olá! A peça ${product.name} [${product.brand}]${sizeText} consta como esgotada. Gostaria de saber sobre reposição.`;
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
