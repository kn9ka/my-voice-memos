import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "my-voice-memos",
    compatibilityDate: "2026-12-14",
    domains: ["voice-memos.knyaka.dev"],
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
});
