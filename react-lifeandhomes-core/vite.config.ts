import tailwindcss from "@tailwindcss/vite";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";

const localConfig = {
  "/api": {
    target: "localhost:8000",
  },
};

const remoteConfig = {
  "/api": {
    target: "https://lnh-3fjcpg.box1.dev",
    changeOrigin: true,
    secure: false,
    // Forward cookies for authentication
    cookieDomainRewrite: "localhost",
    // Preserve the original host header for CSRF protection
    headers: {
      "X-Forwarded-Host": "localhost:5173",
    },
  },
};

// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy:
      process.env.VITE_USE_LOCAL_BACKEND === "true"
        ? localConfig
        : remoteConfig,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  plugins: [
    TanStackRouterVite({ target: "react", autoCodeSplitting: true }),
    react(),
    svgr(),
    tailwindcss(),
  ],
});
