import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Reveal — Renderização instantânea e confiável sem bloquear
 * elementos com opacity: 0 no carregamento inicial.
 */
export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return <div className={cn("transition-opacity duration-300", className)}>{children}</div>;
}
