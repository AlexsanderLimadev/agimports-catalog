import { createServerFn } from "@tanstack/react-start";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join, extname } from "path";
import type { Product } from "@/data/products";

const DATA_PATH = join(process.cwd(), "public", "data", "custom-products.json");

/** Lê todos os produtos customizados do JSON */
export const getCustomProducts = createServerFn({
  method: "GET",
}).handler(async (): Promise<Product[]> => {
  try {
    if (!existsSync(DATA_PATH)) return [];
    const raw = readFileSync(DATA_PATH, "utf-8");
    return JSON.parse(raw) as Product[];
  } catch {
    return [];
  }
});

/** Salva (substitui) toda a lista de produtos customizados */
export const saveCustomProducts = createServerFn({
  method: "POST",
})
  .validator((data: unknown) => data as { products: Product[] })
  .handler(async ({ data }) => {
    const dir = join(process.cwd(), "public", "data");
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    writeFileSync(DATA_PATH, JSON.stringify(data.products, null, 2), "utf-8");
    return { ok: true };
  });

/** Gera um ID sequencial para novo produto (começa em 9001 pra não colidir) */
export const generateProductId = createServerFn({
  method: "GET",
}).handler(async (): Promise<{ id: string; slug: string }> => {
  let products: Product[] = [];
  try {
    if (existsSync(DATA_PATH)) {
      products = JSON.parse(readFileSync(DATA_PATH, "utf-8")) as Product[];
    }
  } catch {
    /* vazio */
  }
  const maxId = products.reduce((acc, p) => {
    const num = parseInt(p.id.replace(/\D/g, ""), 10);
    return num > acc ? num : acc;
  }, 9000);
  const nextId = maxId + 1;
  return { id: String(nextId), slug: `produto-${nextId}` };
});

/** Upload de imagem para /public/produtos/uploads/ */
export const uploadProductImage = createServerFn({
  method: "POST",
})
  .validator((data: unknown) => data as { filename: string; base64: string; mime: string })
  .handler(async ({ data }) => {
    const ALLOWED_MIME = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];
    if (!ALLOWED_MIME.includes(data.mime)) {
      throw new Error("Formato não permitido. Use JPEG, PNG, WEBP ou AVIF.");
    }

    const MAX_SIZE_BYTES = 8 * 1024 * 1024; // 8 MB
    const buffer = Buffer.from(data.base64, "base64");
    if (buffer.byteLength > MAX_SIZE_BYTES) {
      throw new Error("Imagem muito grande. Máximo 8 MB.");
    }

    const ext = extname(data.filename).toLowerCase() || ".jpg";
    const safeName = data.filename
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 60);

    const timestamp = Date.now();
    const finalName = `${safeName}-${timestamp}${ext}`;
    const uploadsDir = join(process.cwd(), "public", "produtos", "uploads");
    if (!existsSync(uploadsDir)) mkdirSync(uploadsDir, { recursive: true });

    const destPath = join(uploadsDir, finalName);
    writeFileSync(destPath, buffer);

    return { path: `/produtos/uploads/${finalName}` };
  });
