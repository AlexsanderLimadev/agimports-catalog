import { cn } from "@/lib/utils";

export type Chip = { value: string; label: string };

export function ChipRow({
  label,
  chips,
  value,
  onChange,
}: {
  label: string;
  chips: Chip[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-3">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">{label}</p>
      <div className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
        {chips.map((chip) => {
          const active = chip.value === value;
          return (
            <button
              key={chip.value}
              type="button"
              onClick={() => onChange(chip.value)}
              aria-pressed={active}
              className={cn(
                "text-[11px] uppercase tracking-wider shrink-0 pb-1 transition-colors duration-200",
                active
                  ? "border-b-2 border-zinc-950 font-bold text-zinc-950"
                  : "text-zinc-500 hover:text-zinc-900 font-normal",
              )}
            >
              {chip.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
