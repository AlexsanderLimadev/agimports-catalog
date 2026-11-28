/**
 * ImageUploader — componente de upload de imagens para o painel admin.
 * Aceita drag-and-drop e clique. Converte para base64 e chama a server
 * function `uploadProductImage`, devolvendo o caminho público gerado.
 */
import { useCallback, useRef, useState } from "react";
import { Upload, X, Loader2, ImagePlus } from "lucide-react";
import { uploadProductImage } from "@/server/admin";

interface Props {
  /** Lista atual de URLs/caminhos de imagem */
  images: string[];
  /** Callback quando a lista muda (upload concluído ou remoção) */
  onChange: (images: string[]) => void;
  /** Caminho manual (URL externa) a adicionar */
  manualPath?: string;
}

type UploadState = "idle" | "uploading" | "error";

export function ImageUploader({ images, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [dragging, setDragging] = useState(false);
  const [manualInput, setManualInput] = useState("");

  /* ── helpers ── */
  const toBase64 = (file: File): Promise<string> =>
    new Promise((res, rej) => {
      const reader = new FileReader();
      reader.onload = () => {
        const parts = (reader.result as string).split(",");
        res(parts[1] ?? "");
      };
      reader.onerror = rej;
      reader.readAsDataURL(file);
    });

  const processFiles = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return;

      const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];
      const valid = Array.from(files).filter((f) => ALLOWED.includes(f.type));
      if (valid.length === 0) {
        setErrorMsg("Formato não suportado. Use JPG, PNG, WEBP ou AVIF.");
        return;
      }

      setUploadState("uploading");
      setErrorMsg("");

      try {
        const paths: string[] = [];
        for (const file of valid) {
          const base64 = await toBase64(file);
          const result = await uploadProductImage({
            data: { filename: file.name, base64, mime: file.type },
          });
          paths.push(result.path);
        }
        onChange([...images, ...paths]);
        setUploadState("idle");
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : "Erro no upload.");
        setUploadState("error");
      }
    },
    [images, onChange]
  );

  /* ── drag & drop ── */
  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      processFiles(e.dataTransfer.files);
    },
    [processFiles]
  );

  const handleRemove = (index: number) => {
    onChange(images.filter((_, i) => i !== index));
  };

  const handleAddManual = () => {
    const val = manualInput.trim();
    if (!val) return;
    onChange([...images, val]);
    setManualInput("");
  };

  /* ── render ── */
  return (
    <div className="space-y-4">
      {/* Drop Zone */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Área de upload de imagens"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`
          relative flex flex-col items-center justify-center gap-3 border py-10
          cursor-pointer select-none transition-colors
          ${dragging
            ? "border-zinc-400 bg-zinc-900"
            : "border-dashed border-white/20 bg-white/[0.01] hover:border-white/30 hover:bg-white/[0.02]"
          }
        `}
      >
        {uploadState === "uploading" ? (
          <>
            <Loader2 className="size-6 text-zinc-400 animate-spin" strokeWidth={1.5} />
            <span className="text-[11px] uppercase tracking-widest text-zinc-500">
              Enviando…
            </span>
          </>
        ) : (
          <>
            <Upload className="size-6 text-zinc-500" strokeWidth={1.5} />
            <div className="text-center">
              <p className="text-xs text-zinc-400">
                Arraste imagens aqui ou <span className="text-zinc-200 underline underline-offset-2">clique para selecionar</span>
              </p>
              <p className="mt-1 text-[10px] text-zinc-600">
                JPG · PNG · WEBP · AVIF — máx. 8 MB por arquivo
              </p>
            </div>
          </>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
          multiple
          className="sr-only"
          onChange={(e) => processFiles(e.target.files)}
        />
      </div>

      {/* Erro */}
      {errorMsg && (
        <p className="border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-400">
          {errorMsg}
        </p>
      )}

      {/* Input manual para URL/caminho externo */}
      <div className="flex gap-2">
        <input
          type="text"
          value={manualInput}
          onChange={(e) => setManualInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddManual()}
          placeholder="Ou cole um caminho: /produtos/amiri/peca.webp"
          className="admin-input flex-1"
        />
        <button
          type="button"
          onClick={handleAddManual}
          className="flex items-center gap-1.5 border border-white/20 px-4 py-2 text-[10px] uppercase tracking-wider text-zinc-300 hover:border-white/40 hover:text-white transition-colors"
        >
          <ImagePlus className="size-3.5" strokeWidth={1.5} />
          Adicionar
        </button>
      </div>

      {/* Grid de preview */}
      {images.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-4">
          {images.map((img, i) => (
            <div
              key={i}
              className="group relative aspect-[3/4] overflow-hidden border border-white/[0.06] bg-zinc-900"
            >
              <img
                src={img}
                alt={`Imagem ${i + 1}`}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.opacity = "0.2";
                }}
              />

              {/* Overlay com path */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-1.5 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="truncate text-[9px] text-zinc-400">{img}</p>
              </div>

              {/* Botão remover */}
              <button
                type="button"
                onClick={() => handleRemove(i)}
                aria-label="Remover imagem"
                className="absolute right-1 top-1 flex size-6 items-center justify-center bg-black/80 text-zinc-400 opacity-0 transition-opacity hover:text-red-400 group-hover:opacity-100"
              >
                <X className="size-3.5" strokeWidth={2} />
              </button>

              {/* Badge índice */}
              {i === 0 && (
                <span className="absolute left-1 top-1 bg-zinc-100 px-1.5 py-0.5 text-[8px] uppercase tracking-wider text-black">
                  Principal
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
