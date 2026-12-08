import { defineConfig } from "@cloudflare/config";

export default defineConfig({
  worker: {
    name: "sdanialraza",
    compatibilityDate: "2026-12-03",
    domains: ["sdanialraza.dev", "www.sdanialraza.dev"],
    workersDev: false,
    previewUrls: false,
    observability: { enabled: true },
    cache: { enabled: true },
  },
});
