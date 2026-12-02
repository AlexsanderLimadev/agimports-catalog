/**
 * CONFIGURAÇÃO CENTRAL — AG IMPORTS
 * Altere aqui (e somente aqui) os dados da loja.
 */

export const STORE_NAME = "AG Imports";
export const STORE_TAGLINE = "Importados selecionados para quem valoriza o extraordinário.";
export const STORE_DESCRIPTION = "Explore a seleção de produtos importados da AG Imports.";

export const INSTAGRAM_HANDLE = "@agimports.co";
export const INSTAGRAM_URL = "https://www.instagram.com/agimports.co/";
/** Link público que abre o direct da loja (instagram.com/direct/t/... é a caixa de entrada do dono e não funciona para clientes). */
export const INSTAGRAM_DM_URL = "https://ig.me/m/agimports.co";

/** Domínio final do site (sem barra no final). Ex.: https://agimports.com.br
 *  Usado nas meta tags og:url, og:image, sitemap e JSON-LD. */
export const SITE_URL = "https://agimports.com.br";

export const NAV_LINKS = [
  { label: "Catálogo", to: "/catalogo" },
  { label: "Sobre", to: "/sobre" },
  { label: "Contato", to: "/contato" },
] as const;

/** Chave usada no localStorage para salvar o consentimento de cookies (LGPD). */
export const COOKIE_CONSENT_STORAGE_KEY = "ag-imports:cookie-consent";

/** ID de Mensuração do Google Analytics 4 (GA4). Ex: G-XXXXXXXXXX
 *  TODO: preencher com seu ID real para ativar o rastreamento. */
export const GA_MEASUREMENT_ID = "G-406672596";

/** Só aceita o formato real do GA4 (G-XXXXXXXXXX). Outro valor desliga o rastreamento. */
export const GA_ID_VALIDO = /^G-[A-Z0-9]{6,}$/.test(GA_MEASUREMENT_ID);

/** IDENTIFICAÇÃO DO FORNECEDOR (Decreto 7.962/2013, art. 2º).
 *  Preencha com os dados reais. Enquanto estiverem vazios, o rodapé não mostra a
 *  identificação, mas o site NÃO deve ser divulgado sem estes dados. */
export const RAZAO_SOCIAL = "";
export const CNPJ = "";
export const ENDERECO = "";
export const EMAIL_CONTATO = "";
/** Mesmo e-mail ou outro, usado como canal do titular de dados (LGPD). */
export const EMAIL_PRIVACIDADE = "";

/**
 * Versão das fotos em /produtos. O sync do Drive reaproveita os mesmos nomes (1.webp, 2.webp...),
 * então o navegador podia mostrar a foto antiga em cache. Aumente este valor se trocar fotos
 * mantendo o nome do arquivo e o cliente continuar vendo a imagem velha.
 */
export const ASSETS_VERSION = "20261202";

/** Acrescenta a versão às fotos locais para o navegador buscar a imagem nova. */
export function versionedAsset(path: string) {
  return path.startsWith("/produtos/") ? `${path}?v=${ASSETS_VERSION}` : path;
}
