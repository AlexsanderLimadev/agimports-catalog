import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";

// Na Vercel o Nitro gera a saída (Build Output API); localmente o build segue padrão.
const onVercel = Boolean(process.env["VERCEL"]);

export default defineConfig({
  plugins: [
    tanstackStart(),
    ...(onVercel ? [nitro()] : []),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
});
