import { notFound, createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Save } from "lucide-react";
import { getCustomProducts, saveCustomProducts, generateProductId } from "@/server/admin";
import { CATEGORY_LABELS } from "@/data/products";
import type { Product } from "@/data/products";
import { ImageUploader } from "@/components/admin/ImageUploader";

export const Route = createFileRoute("/admin/produto/novo")({
  beforeLoad: () => {
    // Admin só existe em desenvolvimento local.
    if (import.meta.env.PROD) throw notFound();
  },
  loader: async () => {
    const [all, nextId] = await Promise.all([getCustomProducts(), generateProductId()]);
    return { all, nextId };
  },
  component: NovoProdutoPage,
});

const CATEGORIES = Object.entries(CATEGORY_LABELS).map(([value, label]) => ({
  value,
  label,
}));

function NovoProdutoPage() {
  const { all, nextId } = Route.useLoaderData();
  const navigate = useNavigate();

  const slugify = (str: string) =>
    str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const [form, setForm] = useState<Omit<Product, "placeholder">>({
    id: nextId.id,
    slug: nextId.slug,
    name: "",
    brand: "",
    category: "amiri",
    price: null,
    description: "",
    images: [],
    volume: "",
    size: "",
    sku: "",
    available: true,
    featured: false,
    isNew: true,
  });

  const [priceInput, setPriceInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = (key: keyof typeof form, value: unknown) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleNameChange = (name: string) => {
    setForm((prev) => ({
      ...prev,
      name,
      slug: slugify(name) || nextId.slug,
    }));
  };

  const handlePriceChange = (value: string) => {
    setPriceInput(value);
    const num = parseFloat(value.replace(",", "."));
    set("price", isNaN(num) ? null : num);
  };

  const handleSave = async () => {
    setError("");
    if (!form.name.trim()) {
      setError("O nome do produto é obrigatório.");
      return;
    }
    if (!form.brand.trim()) {
      setError("A marca é obrigatória.");
      return;
    }
    if (form.images.length === 0) {
      setError("Adicione pelo menos uma imagem.");
      return;
    }

    setSaving(true);
    const updated = [...all, form as Product];
    await saveCustomProducts({ data: { products: updated } });
    setSaving(false);
    navigate({ to: "/admin" });
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-black/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-4 px-6">
          <div className="flex items-center gap-3">
            <Link
              to="/admin"
              className="text-zinc-500 hover:text-zinc-200 transition-colors"
            >
              <ArrowLeft className="size-4" strokeWidth={1.5} />
            </Link>
            <span className="text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              Novo Produto
            </span>
          </div>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 bg-zinc-100 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-black transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            <Save className="size-3.5" strokeWidth={1.5} />
            {saving ? "Salvando..." : "Salvar Produto"}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10 space-y-10">
        {error && (
          <p className="border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </p>
        )}

        {/* Seção: Identidade */}
        <section className="space-y-5">
          <h2 className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            Identidade do Produto
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nome do Produto *">
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Ex: Camiseta Amiri Tie Dye"
                className="admin-input"
              />
            </Field>

            <Field label="Marca *">
              <input
                type="text"
                value={form.brand}
                onChange={(e) => set("brand", e.target.value)}
                placeholder="Ex: Amiri"
                className="admin-input"
              />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Categoria">
              <select
                value={form.category}
                onChange={(e) => set("category", e.target.value)}
                className="admin-input"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Slug (URL amigável)">
              <input
                type="text"
                value={form.slug}
                onChange={(e) => set("slug", slugify(e.target.value))}
                placeholder="camiseta-amiri-tie-dye"
                className="admin-input font-mono text-xs"
              />
            </Field>
          </div>

          <Field label="Descrição">
            <textarea
              value={form.description ?? ""}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Descrição da peça, materiais, observações..."
              rows={3}
              className="admin-input resize-none"
            />
          </Field>
        </section>

        {/* Seção: Preço e Estoque */}
        <section className="space-y-5">
          <h2 className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            Preço e Disponibilidade
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Preço (R$) — deixe vazio para 'Sob consulta'">
              <input
                type="text"
                value={priceInput}
                onChange={(e) => handlePriceChange(e.target.value)}
                placeholder="1890,00"
                className="admin-input"
              />
            </Field>

            <Field label="Tamanho / Grade">
              <input
                type="text"
                value={form.size ?? ""}
                onChange={(e) => set("size", e.target.value)}
                placeholder="Ex: G ou 41"
                className="admin-input"
              />
            </Field>

            <Field label="SKU (código interno)">
              <input
                type="text"
                value={form.sku ?? ""}
                onChange={(e) => set("sku", e.target.value)}
                placeholder="Ex: AMR-001"
                className="admin-input"
              />
            </Field>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap gap-6 pt-2">
            {(
              [
                { key: "available", label: "Disponível no estoque" },
                { key: "featured", label: "Produto em Destaque" },
                { key: "isNew", label: "Marcar como NOVO" },
              ] as const
            ).map(({ key, label }) => (
              <label key={key} className="flex cursor-pointer items-center gap-3">
                <div
                  role="checkbox"
                  aria-checked={form[key] as boolean}
                  onClick={() => set(key, !(form[key] as boolean))}
                  className={`relative h-5 w-9 transition-colors ${
                    form[key] ? "bg-zinc-100" : "bg-zinc-800"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 size-4 bg-black transition-transform ${
                      form[key] ? "translate-x-4" : "translate-x-0.5"
                    }`}
                  />
                </div>
                <span className="text-xs text-zinc-300">{label}</span>
              </label>
            ))}
          </div>
        </section>

        {/* Seção: Imagens com upload */}
        <section className="space-y-5">
          <h2 className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            Imagens do Produto
          </h2>
          <ImageUploader
            images={form.images}
            onChange={(imgs) => set("images", imgs)}
          />
        </section>

        {/* ID gerado */}
        <p className="text-[10px] text-zinc-700">
          ID do Produto: <span className="font-mono">{form.id}</span>
        </p>
      </main>

      <style>{`
        .admin-input {
          width: 100%;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
          padding: 0.625rem 0.875rem;
          font-size: 0.8125rem;
          color: rgb(228 228 231);
          outline: none;
          transition: border-color 0.2s;
        }
        .admin-input::placeholder { color: rgb(82 82 91); }
        .admin-input:focus { border-color: rgba(255,255,255,0.25); }
        .admin-input option { background: #111; }
      `}</style>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[10px] uppercase tracking-[0.15em] text-zinc-500">
        {label}
      </label>
      {children}
    </div>
  );
}
