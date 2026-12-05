import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";
import portfolioContent from "./vite/portfolioContent.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
    plugins: [react(), portfolioContent()],
    base: "/",
    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    "react-vendor": ["react", "react-dom", "react-router-dom"],
                    motion: ["framer-motion", "gsap"],
                    supabase: ["@supabase/supabase-js"],
                },
            },
        },
    },
    resolve: {
        alias: {
            "@components": path.resolve(__dirname, "src/components"),
        },
    },
});
