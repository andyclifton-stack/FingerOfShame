// Bundles the edition into one self-contained, offline file: ../Kindling.html
// Usage: node build.mjs
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname, extname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, "..", "Kindling.html");
const mime = { ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const dataUri = (file) => "data:" + mime[extname(file).toLowerCase()] + ";base64," + readFileSync(join(root, file)).toString("base64");
const read = (file) => readFileSync(join(root, file), "utf8");
const safe = (js) => js.replace(/<\/script/gi, "<\\/script");

// CSS: inline local url(...) references, leave existing data: URIs alone.
const css = read("style.css").replace(/url\((["']?)(?!data:)([^"')]+)\1\)/g, (_, q, path) => 'url("' + dataUri(path) + '")');

// Images the reader loads at run time go in a lookup map keyed by their relative path.
const walk = (dir) => readdirSync(join(root, dir)).flatMap((name) => {
  const rel = dir + "/" + name;
  return statSync(join(root, rel)).isDirectory() ? walk(rel) : [rel];
});
const cssAssets = new Set([...read("style.css").matchAll(/url\(["']?(assets\/[^"')]+)/g)].map((m) => m[1]));
const assets = {};
for (const file of walk("assets")) if (mime[extname(file).toLowerCase()] && !cssAssets.has(file)) assets[file] = dataUri(file);

let html = read("index.html");
const scripts = [...html.matchAll(/<script defer src="([^"]+)"><\/script>\s*/g)];
for (const m of scripts) html = html.replace(m[0], "");
html = html
  .replace(/<link rel="preload"[^>]*>\s*/, "")
  .replace('<link rel="stylesheet" href="style.css">', () => "<style>\n" + css + "\n</style>");

const bundle = ["window.BOOK_ASSETS = " + JSON.stringify(assets) + ";"]
  .concat(scripts.map((m) => "/* " + m[1] + " */\n" + read(m[1])))
  .map((js) => "<script>\n" + safe(js) + "\n</script>")
  .join("\n");
const licences = ["page-flip.LICENSE", "cormorant-OFL.txt", "dm-sans-OFL.txt"]
  .map(file => file + "\n" + read("vendor/" + file)).join("\n\n");
html = html.replace("</body>", () => bundle + '\n<script type="text/plain" id="third-party-licences">\n' + safe(licences) + "\n</script>\n</body>");

writeFileSync(out, html);
console.log(relative(process.cwd(), out), (statSync(out).size / 1048576).toFixed(1) + " MB,", Object.keys(assets).length, "images,", scripts.length, "scripts");
