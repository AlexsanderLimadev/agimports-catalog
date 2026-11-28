import { notFound, createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useRef, useEffect, useCallback } from "react";
import {
  Plus,
  Package,
  ToggleLeft,
  ToggleRight,
  Pencil,
  Trash2,
  Search,
  ArrowLeft,
  ShieldAlert,
} from "lucide-react";
import { getCustomProducts, saveCustomProducts } from "@/server/admin";
import { products as legacyProducts, CATEGORY_LABELS } from "@/data/products";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/data/products";


// Defina VITE_ADMIN_PASSWORD no .env local. Sem ela, o login fica bloqueado.
const ADMIN_PASSWORD: string = import.meta.env["VITE_ADMIN_PASSWORD"] || "\u0000bloqueado";
const AUTH_KEY = "ag-admin-auth";

export const Route = createFileRoute("/admin/")({
  beforeLoad: () => {
    // Admin só existe em desenvolvimento local.
    if (import.meta.env.PROD) throw notFound();
  },
  loader: async () => {
    const custom = await getCustomProducts();
    return { custom };
  },
  component: AdminPage,
});

function AdminPage() {
  const { custom: initialCustom } = Route.useLoaderData();
  const navigate = useNavigate();

  const [authed, setAuthed] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(AUTH_KEY) === ADMIN_PASSWORD;
  });
  const [pwInput, setPwInput] = useState("");
  const [pwError, setPwError] = useState(false);

  const [customProducts, setCustomProducts] = useState<Product[]>(initialCustom);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"custom" | "legacy">("custom");
  const [saving, setSaving] = useState(false);
  const saveTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLogin = () => {
    if (pwInput === ADMIN_PASSWORD) {
      localStorage.setItem(AUTH_KEY, ADMIN_PASSWORD);
      setAuthed(true);
      setPwError(false);
    } else {
      setPwError(true);
    }
  };

  const persistCustom = useCallback(
    async (updated: Product[]) => {
      if (saveTimeout.current) clearTimeout(saveTimeout.current);
      saveTimeout.current = setTimeout(async () => {
        setSaving(true);
        await saveCustomProducts({ data: { products: updated } });
        setSaving(false);
      }, 800);
    },
    []
  );

  const handleToggleAvailable = async (id: string) => {
    const updated = customProducts.map((p) =>
      p.id === id ? { ...p, available: !p.available } : p
    );
    setCustomProducts(updated);
    await persistCustom(updated);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remover este produto do catálogo customizado?")) return;
    const updated = customProducts.filter((p) => p.id !== id);
    setCustomProducts(updated);
    await persistCustom(updated);
  };

  const displayProducts =
    tab === "custom"
      ? customProducts.filter(
          (p) =>
            p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.brand.toLowerCase().includes(search.toLowerCase())
        )
      : legacyProducts.filter(
          (p) =>
            p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.brand.toLowerCase().includes(search.toLowerCase())
        );

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black px-6">
        <div className="w-full max-w-sm space-y-6">
          <div className="flex items-center gap-3">
            <ShieldAlert className="size-5 text-zinc-400" strokeWidth={1.5} />
            <p className="text-[11px] uppercase tracking-[0.25em] text-zinc-400">
              Acesso Restrito
            </p>
          </div>
          <h1 className="text-2xl font-light text-zinc-100">Painel Admin</h1>
          <p className="text-sm text-zinc-500">AG Imports — Gestão de Catálogo</p>
          <div className="space-y-3 pt-2">
            <input
              type="password"
              value={pwInput}
              onChange={(e) => setPwInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              placeholder="Senha de acesso"
              className="w-full border border-white/10 bg-transparent px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-white/30 focus:outline-none"
              autoFocus
            />
            {pwError && (
              <p className="text-xs text-red-400">Senha incorreta. Tente novamente.</p>
            )}
            <button
              type="button"
              onClick={handleLogin}
              className="w-full bg-zinc-100 py-3 text-xs font-medium uppercase tracking-[0.2em] text-black transition-opacity hover:opacity-90"
            >
              Entrar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-zinc-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-black/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-zinc-500 hover:text-zinc-200 transition-colors">
              <ArrowLeft className="size-4" strokeWidth={1.5} />
            </Link>
            <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-300">
              AG Imports
            </span>
            <span className="text-zinc-700">/</span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              Painel Admin
            </span>
          </div>

          <div className="flex items-center gap-3">
            {saving && (
              <span className="text-[10px] uppercase tracking-wider text-zinc-500">
                Salvando...
              </span>
            )}
            <Link
              to="/admin/produto/novo"
              className="flex items-center gap-2 bg-zinc-100 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-black transition-opacity hover:opacity-90"
            >
              <Plus className="size-3.5" strokeWidth={1.5} />
              Novo Produto
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Total Legado", value: legacyProducts.length },
            { label: "Cadastrados", value: customProducts.length },
            {
              label: "Disponíveis",
              value: customProducts.filter((p) => p.available).length,
            },
            {
              label: "Esgotados",
              value: customProducts.filter((p) => !p.available).length,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border border-white/[0.06] bg-white/[0.02] p-4"
            >
              <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                {stat.label}
              </p>
              <p className="mt-2 text-2xl font-light text-zinc-100">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs + Busca */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
          <div className="flex gap-1">
            {(["custom", "legacy"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`px-4 py-2 text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  tab === t
                    ? "bg-zinc-100 text-black"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {t === "custom" ? "Produtos Novos" : "Catálogo Original"}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-zinc-600"
              strokeWidth={1.5}
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar..."
              className="w-64 border border-white/10 bg-transparent py-2 pl-9 pr-3 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-white/30 focus:outline-none"
            />
          </div>
        </div>

        {/* Tabela de Produtos */}
        {displayProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <Package className="size-10 text-zinc-700" strokeWidth={1.2} />
            <p className="mt-4 text-sm text-zinc-400">
              {tab === "custom"
                ? "Nenhum produto cadastrado ainda."
                : "Nenhum produto encontrado."}
            </p>
            {tab === "custom" && (
              <Link
                to="/admin/produto/novo"
                className="mt-6 flex items-center gap-2 border border-white/20 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
              >
                <Plus className="size-3.5" strokeWidth={1.5} />
                Cadastrar primeiro produto
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {["Foto", "Produto", "Categoria", "Preço", "Status", "Ações"].map(
                    (h) => (
                      <th
                        key={h}
                        className="pb-3 text-[9px] font-medium uppercase tracking-[0.2em] text-zinc-500"
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {displayProducts.map((product) => {
                  const img = product.images[0];
                  const hasImg =
                    img && typeof img === "string" && !img.startsWith("/__l5e/");
                  const catLabel =
                    CATEGORY_LABELS[product.category] ??
                    product.category.toUpperCase();
                  return (
                    <tr
                      key={product.id}
                      className="group transition-colors hover:bg-white/[0.02]"
                    >
                      {/* Foto */}
                      <td className="py-3 pr-4">
                        <div className="aspect-[3/4] w-12 overflow-hidden bg-zinc-900 border border-white/[0.06]">
                          {hasImg ? (
                            <img
                              src={img}
                              alt={product.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-[8px] text-zinc-700">
                              s/foto
                            </div>
                          )}
                        </div>
                      </td>
                      {/* Nome */}
                      <td className="py-3 pr-4">
                        <p className="text-xs font-normal text-zinc-200 max-w-[180px] truncate">
                          {product.name}
                        </p>
                        <p className="mt-0.5 text-[10px] text-zinc-500">{product.brand}</p>
                      </td>
                      {/* Categoria */}
                      <td className="py-3 pr-4">
                        <span className="text-[10px] uppercase tracking-[0.15em] text-zinc-400">
                          {catLabel}
                        </span>
                      </td>
                      {/* Preço */}
                      <td className="py-3 pr-4">
                        <span className="text-xs text-zinc-300">
                          {product.price !== null
                            ? formatPrice(product.price)
                            : "Sob consulta"}
                        </span>
                      </td>
                      {/* Status */}
                      <td className="py-3 pr-4">
                        <span
                          className={`text-[9px] uppercase tracking-[0.15em] px-2 py-0.5 border ${
                            product.available
                              ? "border-emerald-500/20 text-emerald-400 bg-emerald-500/5"
                              : "border-zinc-800 text-zinc-500"
                          }`}
                        >
                          {product.available ? "Disponível" : "Esgotado"}
                        </span>
                      </td>
                      {/* Ações */}
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          {tab === "custom" && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleToggleAvailable(product.id)}
                                title={
                                  product.available
                                    ? "Marcar como esgotado"
                                    : "Marcar como disponível"
                                }
                                className="text-zinc-500 transition-colors hover:text-zinc-200"
                              >
                                {product.available ? (
                                  <ToggleRight className="size-4" strokeWidth={1.5} />
                                ) : (
                                  <ToggleLeft className="size-4" strokeWidth={1.5} />
                                )}
                              </button>
                              <Link
                                to="/admin/produto/$id"
                                params={{ id: product.id }}
                                title="Editar produto"
                                className="text-zinc-500 transition-colors hover:text-zinc-200"
                              >
                                <Pencil className="size-3.5" strokeWidth={1.5} />
                              </Link>
                              <button
                                type="button"
                                onClick={() => handleDelete(product.id)}
                                title="Remover produto"
                                className="text-zinc-600 transition-colors hover:text-red-400"
                              >
                                <Trash2 className="size-3.5" strokeWidth={1.5} />
                              </button>
                            </>
                          )}
                          <Link
                            to="/produto/$slug"
                            params={{ slug: product.slug }}
                            target="_blank"
                            className="text-[9px] uppercase tracking-[0.15em] text-zinc-600 hover:text-zinc-300 transition-colors"
                          >
                            Ver →
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
