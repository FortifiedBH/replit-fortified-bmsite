import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
import { compression } from "vite-plugin-compression2";
import compressionMiddleware from "compression";

const port = Number(process.env.PORT) || 3000;
const basePath = process.env.BASE_PATH || "/";

const cacheHeadersPlugin = {
  name: "cache-control-headers",
  configurePreviewServer(server: { middlewares: { use: (fn: (req: { url?: string }, res: { setHeader: (k: string, v: string) => void }, next: () => void) => void) => void } }) {
    server.middlewares.use(compressionMiddleware({ level: 6 }) as Parameters<typeof server.middlewares.use>[0]);
    server.middlewares.use((req, res, next) => {
      const url = req.url || "";
      if (url.startsWith("/assets/")) {
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      } else if (/\.(webp|png|jpg|jpeg|gif|svg|ico|woff2?|ttf|otf)$/i.test(url)) {
        res.setHeader("Cache-Control", "public, max-age=2592000");
      } else if (url === "/" || url.endsWith(".html")) {
        res.setHeader("Cache-Control", "no-cache");
      }
      next();
    });
  },
};

type OutputBundle = Record<string, { type: string; fileName: string }>;

const preloadCriticalChunksPlugin = {
  name: "preload-critical-chunks",
  transformIndexHtml: {
    enforce: "post" as const,
    handler(html: string, ctx: { bundle?: OutputBundle }) {
      if (!ctx.bundle) return html;

      const inserts: string[] = [];

      for (const chunk of Object.values(ctx.bundle)) {
        const file = chunk.fileName;
        const safe = file.replace(/[^a-zA-Z0-9\-_.\/]/g, "");
        const base = safe.split("/").pop() || "";

        if (chunk.type === "asset" && safe.endsWith(".css")) {
          inserts.push(`<link rel="preload" as="style" href="/${safe}">`);
        }

        if (chunk.type === "chunk" && safe.endsWith(".js")) {
          if (/^(Layout|Home)-[a-zA-Z0-9]+\.js$/.test(base)) {
            inserts.push(`<link rel="modulepreload" crossorigin href="/${safe}">`);
          }
        }
      }

      if (inserts.length === 0) return html;

      return html.replace(
        /<link rel="modulepreload"/,
        `${inserts.join("\n")}\n    <link rel="modulepreload"`
      );
    },
  },
};

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    runtimeErrorOverlay(),
    cacheHeadersPlugin,
    preloadCriticalChunksPlugin,
    ...(process.env.NODE_ENV === "production"
      ? [
          compression({ algorithm: "gzip", exclude: [/\.(png|jpe?g|gif|webp|svg|woff2?)$/i] }),
          compression({ algorithm: "brotliCompress", exclude: [/\.(png|jpe?g|gif|webp|svg|woff2?)$/i] }),
        ]
      : []),
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, ".."),
            }),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "@assets": path.resolve(import.meta.dirname, "..", "..", "attached_assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("react-router")) return "router";
            if (id.includes("@tanstack/react-query")) return "query";
            if (id.includes("lucide-react")) return "icons";
            if (
              id.includes("@radix-ui") ||
              id.includes("class-variance-authority") ||
              id.includes("clsx") ||
              id.includes("tailwind-merge")
            ) return "ui";
            if (id.includes("react-dom") || id.includes("react/")) return "vendor";
          }
        },
      },
    },
  },
  server: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
