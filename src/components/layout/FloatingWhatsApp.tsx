import { MessageCircle } from "lucide-react";
import { GENERAL_WHATSAPP_URL } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <a
      href={GENERAL_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-30 flex h-11 items-center gap-2.5 border border-zinc-300 bg-white px-4 text-zinc-950 shadow-lg backdrop-blur-md transition-all duration-200 hover:bg-zinc-50 hover:border-black active:scale-95 md:hidden"
    >
      <MessageCircle aria-hidden="true" className="size-4 shrink-0 text-zinc-900" strokeWidth={1.8} />
      <span className="text-[10px] uppercase font-bold tracking-[0.2em]">WhatsApp</span>
    </a>
  );
}
