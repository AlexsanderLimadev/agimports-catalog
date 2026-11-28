import { createFileRoute, Link, useNavigate, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Save } from "lucide-react";
import { getCustomProducts, saveCustomProducts } from "@/server/admin";
import { CATEGORY_LABELS } from "@/data/products";
import type { Product } from "@/data/products";
import { ImageUploader } from "@/components/admin/ImageUploader";

export const Route = createFileRoute("/admin/produto/$id")({
  beforeLoad: () => {
    // Admin só existe em desenvolvimento local.
    if (import.meta.env.PROD) throw notFound();
  },
  loader: async ({ params }) => {
    const all = await getCustomProducts();
    const product = all.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { product, all };
  },
  component: EditarProdutoPage,
  notFoundComponent: () => (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black text-zinc-300">
      <p className="text-sm">Produto não encontrado no catálogo customizado.</p>
      <Link
        to="/admin"
        className="mt-4 text-[10px] uppercase tracking-wider text-zinc-500 hover:text-zinc-300"
      >
        Voltar ao painel
      </Link>
    </div>
  ),
});

const CATEGORIES = Object.entries(CATEGORY_LABELS).map(([value, label]) => ({
  value,
  label,
}));

function EditarProdutoPage() {
  const { product: initial, all } = Route.useLoaderData();
  const navigate = useNavigate();

  const slugify = (str: string) =>
    str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const [form, setForm] = useState<Product>({ ...initial });
  const [priceInput, setPriceInput] = useState(
    initial.price !== null ? String(initial.price).replace(".", ",") : ""
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = (key: keyof Product, value: unknown) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handlePriceChange = (value: string) => {
    setPriceInput(value);
    const num = parseFloat(value.replace(",", "."));
    set("price", isNaN(num) ? null : num);
  };

  const handleSave = async () => {
    setError("");
    if (!form.name.trim()) { setError("Nome obrigatório."); return; }
    if (!form.brand.trim()) { setError("Marca obrigatória."); return; }
    if (form.images.length === 0) { setError("Adicione pelo menos uma imagem."); return; }

    setSaving(true);
    const updated = all.map((p) => (p.id === form.id ? form : p));
    await saveCustomProducts({ data: { products: updated } });
    setSaving(false);
    navigate({ to: "/admin" });
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-black/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <Link to="/admin" className="text-zinc-500 hover:text-zinc-200 transition-colors">
              <ArrowLeft className="size-4" strokeWidth={1.5} />
            </Link>
            <span className="text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              Editar — {initial.name}
            </span>
          </div>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 bg-zinc-100 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-black hover:opacity-90 disabled:opacity-50"
          >
            <Save className="size-3.5" strokeWidth={1.5} />
            {saving ? "Salvando..." : "Salvar Alterações"}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10 space-y-10">
        {error && (
          <p className="border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </p>
        )}

        <section className="space-y-5">
          <h2 className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">Identidade</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nome *">
              <input type="text" value={form.name} onChange={(e) => set("name", e.target.value)} className="admin-input" />
            </Field>
            <Field label="Marca *">
              <input type="text" value={form.brand} onChange={(e) => set("brand", e.target.value)} className="admin-input" />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Categoria">
              <select value={form.category} onChange={(e) => set("category", e.target.value)} className="admin-input">
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </Field>
            <Field label="Slug">
              <input type="text" value={form.slug} onChange={(e) => set("slug", slugify(e.target.value))} className="admin-input font-mono text-xs" />
            </Field>
          </div>
          <Field label="Descrição">
            <textarea value={form.description ?? ""} onChange={(e) => set("description", e.target.value)} rows={3} className="admin-input resize-none" />
          </Field>
        </section>

        <section className="space-y-5">
          <h2 className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">Preço e Disponibilidade</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Preço (R$)">
              <input type="text" value={priceInput} onChange={(e) => handlePriceChange(e.target.value)} placeholder="Vazio = Sob consulta" className="admin-input" />
            </Field>
            <Field label="Tamanho">
              <input type="text" value={form.size ?? ""} onChange={(e) => set("size", e.target.value)} className="admin-input" />
            </Field>
            <Field label="SKU">
              <input type="text" value={form.sku ?? ""} onChange={(e) => set("sku", e.target.value)} className="admin-input" />
            </Field>
          </div>
          <div className="flex flex-wrap gap-6 pt-2">
            {(["available", "featured", "isNew"] as const).map((key) => {
              const labels = { available: "Disponível", featured: "Destaque", isNew: "Novo" };
              return (
                <label key={key} className="flex cursor-pointer items-center gap-3">
                  <div
                    role="checkbox"
                    aria-checked={form[key]}
                    onClick={() => set(key, !form[key])}
                    className={`relative h-5 w-9 transition-colors ${form[key] ? "bg-zinc-100" : "bg-zinc-800"}`}
                  >
                    <span className={`absolute top-0.5 size-4 bg-black transition-transform ${form[key] ? "translate-x-4" : "translate-x-0.5"}`} />
                  </div>
                  <span className="text-xs text-zinc-300">{labels[key]}</span>
                </label>
              );
            })}
          </div>
        </section>

        {/* Seção: Imagens com upload */}
        <section className="space-y-5">
          <h2 className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">Imagens</h2>
          <ImageUploader
            images={form.images}
            onChange={(imgs) => set("images", imgs)}
          />
        </section>
      </main>

      <style>{`
        .admin-input { width: 100%; border: 1px solid rgba(255,255,255,0.08); background: rgba(255,255,255,0.02); padding: 0.625rem 0.875rem; font-size: 0.8125rem; color: rgb(228 228 231); outline: none; transition: border-color 0.2s; }
        .admin-input::placeholder { color: rgb(82 82 91); }
        .admin-input:focus { border-color: rgba(255,255,255,0.25); }
        .admin-input option { background: #111; }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[10px] uppercase tracking-[0.15em] text-zinc-500">{label}</label>
      {children}
    </div>
  );
}
