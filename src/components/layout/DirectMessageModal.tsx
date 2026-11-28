import { useState, useSyncExternalStore, useEffect } from "react";
import { Check, Copy, Instagram } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { DIRECT_URL, copyText, directStore } from "@/lib/contact";

export function DirectMessageModal() {
  const { open, message } = useSyncExternalStore(
    directStore.subscribe,
    directStore.getSnapshot,
    directStore.getServerSnapshot,
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) setCopied(false);
  }, [open, message]);

  return (
    <Dialog open={open} onOpenChange={(next) => !next && directStore.close()}>
      <DialogContent className="max-w-md gap-5 border-black/10 bg-white p-6 sm:p-8">
        <div className="space-y-2">
          <DialogTitle className="text-editorial text-2xl font-light text-zinc-950">
            Sua mensagem está pronta
          </DialogTitle>
          <DialogDescription className="text-[13px] font-light leading-relaxed text-zinc-600">
            Copie, abra o direct da AG Imports e cole na conversa.
          </DialogDescription>
        </div>

        <textarea
          readOnly
          value={message}
          rows={6}
          onFocus={(event) => event.currentTarget.select()}
          className="w-full resize-none border border-black/[0.12] bg-zinc-50 p-3 text-[13px] leading-relaxed text-zinc-900 focus:border-zinc-900 focus:outline-none"
        />

        <div className="grid gap-3">
          <button
            type="button"
            onClick={async () => setCopied(await copyText(message))}
            className={`flex h-12 items-center justify-center gap-2 border border-zinc-900 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-950 transition-colors ${copied ? "bg-zinc-100" : "bg-white [@media(hover:hover)]:hover:bg-zinc-950 [@media(hover:hover)]:hover:text-white"}`}
          >
            {copied ? <Check className="size-4" strokeWidth={1.8} /> : <Copy className="size-4" strokeWidth={1.8} />}
            {copied ? "Mensagem copiada" : "Copiar mensagem"}
          </button>
          <a
            href={DIRECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => void copyText(message)}
            className="flex h-12 items-center justify-center gap-2 bg-zinc-950 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90"
          >
            <Instagram className="size-4" strokeWidth={1.8} />
            Abrir direct do Instagram
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
