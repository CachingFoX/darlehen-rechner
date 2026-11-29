import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import { execSync } from "node:child_process";

function git(cmd: string, fallback: string) {
  try {
    return execSync(cmd).toString().trim();
  } catch {
    return fallback;
  }
}

// Umgebungsvariablen aus der Action haben Vorrang, lokal wird git befragt
const commitHash =
  process.env.GIT_COMMIT_HASH || git("git rev-parse --short HEAD", "unknown");
const version =
  process.env.APP_VERSION || git("git describe --tags --always", "dev");

// https://vite.dev/config/
export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
  define: {
    __APP_VERSION__: JSON.stringify(version),
    __COMMIT_HASH__: JSON.stringify(commitHash),
  },
  plugins: [
    vue(),
    vueDevTools(),
    {
      name: "log-resolved-config",
      configResolved(resolvedConfig) {
        // Gibt die finale Konfiguration beim Start des Builds aus
        console.log("GIT_COMMIT_HASH =", process.env.GIT_COMMIT_HASH);
        console.log("APP_VERSION=", process.env.APP_VERSION);
        console.log(
          "resolvedConfig.define=",
          JSON.stringify(resolvedConfig.define, null, 2),
        );
      },
    },
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
