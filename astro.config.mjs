import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const sampleRoutes = require("./sample-routes.json");

const sampleRoutePrune = {
  name: "sample-route-prune",
  hooks: {
    "astro:build:done": ({ dir, logger }) => {
      if (!Array.isArray(sampleRoutes) || sampleRoutes.length === 0) return;

      const output = fileURLToPath(dir);
      const allowed = new Set(
        sampleRoutes.map((route) => {
          const clean = route.replace(/^\/+|\/+$/g, "");
          return clean ? `${clean}/index.html` : "index.html";
        }),
      );

      const walk = (folder) => {
        for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
          const full = path.join(folder, entry.name);
          if (entry.isDirectory()) {
            walk(full);
            continue;
          }
          if (!entry.isFile() || !entry.name.endsWith(".html")) continue;
          const relative = path.relative(output, full).split(path.sep).join("/");
          if (relative === "404.html" || allowed.has(relative)) continue;
          fs.unlinkSync(full);
        }
      };

      walk(output);
      logger.info(`Kept ${allowed.size} declared sample routes and removed extra HTML pages.`);
    },
  },
};

export default defineConfig({
  output: "static",
  integrations: [sampleRoutePrune],
  vite: {
    plugins: [tailwindcss()],
  },
});
