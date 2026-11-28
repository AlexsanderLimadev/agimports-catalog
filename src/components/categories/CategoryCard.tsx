import { Link } from "@tanstack/react-router";
import type { Category } from "@/data/categories";

export function CategoryCard({ category }: { category: Category }) {
  if (!category.image) return null;

  return (
    <Link
      to="/catalogo"
      search={{ categoria: category.slug }}
      className="group block w-full"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f4f4f6] border border-black/[0.04]">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="mt-3.5 space-y-1">
        <h3 className="text-[12px] font-bold uppercase tracking-[0.2em] text-zinc-900 transition-colors duration-200 group-hover:text-black">
          {category.name}
        </h3>
        <p className="truncate text-[12px] font-light text-zinc-500">
          {category.description}
        </p>
      </div>
    </Link>
  );
}
