import { defineConfig } from "vite";
import { dirname } from "path";
import { fileURLToPath } from "url";
import fs from "node:fs";
import path from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const appsDir = path.resolve(__dirname, "apps");

// 1. Register the root landing page (Web Foundations Archive hub)
const entries = {
  main: path.resolve(__dirname, "index.html"),
};

// 2. Automatically scan the apps directory for sub-app index.html files
if (fs.existsSync(appsDir)) {
  const appFolders = fs.readdirSync(appsDir, { withFileTypes: true });
  appFolders.forEach((dirent) => {
    if (dirent.isDirectory()) {
      const appName = dirent.name;
      const htmlPath = path.join(appsDir, appName, "index.html");

      // Only include folders that have an index.html entry file
      if (fs.existsSync(htmlPath)) {
        entries[appName] = htmlPath;
      }
    }
  });
}

export default defineConfig({
  root: ".",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: entries,
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
