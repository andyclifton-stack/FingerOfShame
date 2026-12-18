import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
export default defineConfig({
  base: "./",
  plugins: [
    react(),
    VitePWA({
      registerType: "prompt",
      includeAssets: ["icon.svg", "icon-192.png", "icon-512.png"],
      manifest: {
        name: "Music Wall",
        short_name: "Music Wall",
        description:
          "Thirteen offline music visuals, live tempo and an optional online Song ID preview. Listen to your room, play local files or share tab audio.",
        theme_color: "#070710",
        background_color: "#070710",
        display: "standalone",
        start_url: "./",
        scope: "./",
        shortcuts: [
          {
            name: "Song ID",
            short_name: "Song ID",
            url: "./#song-id",
            icons: [
              { src: "icon-192.png", sizes: "192x192", type: "image/png" },
            ],
          },
        ],
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          {
            src: "icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,woff2}"],
        maximumFileSizeToCacheInBytes: 4000000,
        cleanupOutdatedCaches: true,
      },
    }),
  ],
});
