import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build } from "vite";

const temp = await mkdtemp(join(tmpdir(), "vanta-preview-"));
const assets = {
  "media/cinema-hero.webp": "image/webp",
  "media/cinema-purchase.webp": "image/webp",
  "media/cinema-life.jpg": "image/jpeg",
  "media/cinema-detail.webp": "image/webp",
  "media/earcup-assembled.webp": "image/webp",
  "media/earcup-exploded.webp": "image/webp",
  "models/vanta-h1-earcup.glb": "model/gltf-binary",
};

try {
  await build({
    configFile: false,
    build: {
      outDir: temp,
      copyPublicDir: false,
      emptyOutDir: true,
      cssCodeSplit: false,
      modulePreload: { polyfill: false },
      rolldownOptions: { output: { codeSplitting: false } },
      chunkSizeWarningLimit: 1200,
    },
  });
  const files = await readdir(join(temp, "assets"));
  const [js, css] = await Promise.all(
    [".js", ".css"].map((ext) => {
      const file = files.find((name) => name.endsWith(ext));
      if (!file) throw new Error(`Missing preview bundle ${ext}`);
      return readFile(join(temp, "assets", file), "utf8");
    }),
  );
  const embedded = await Promise.all(
    Object.entries(assets).map(async ([path, type]) => {
      const data = await readFile(join("public", path));
      return [path, `data:${type};base64,${data.toString("base64")}`];
    }),
  );
  const data = JSON.stringify(Object.fromEntries(embedded));
  const html = `<!doctype html>
<html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#151515">
<title>VANTA — Hear Beyond Limits</title>
<style>${css}</style></head>
<body><div id="root"></div>
<noscript>Enable JavaScript to explore the VANTA H1 earcup.</noscript>
<script>window.__VANTA_PREVIEW_ASSETS__=${data}</script>
<script type="module">${js.replace(/<\/script/gi, "<\\/script")}</script></body></html>`;
  await writeFile("VANTA H1 Preview.html", html);
  console.log("Created VANTA H1 Preview.html");
} finally {
  await rm(temp, { recursive: true, force: true });
}
