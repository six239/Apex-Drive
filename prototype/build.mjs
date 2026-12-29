import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";

const root = process.cwd();
const source = path.resolve(root, "../browser-game");
const output = path.resolve(root, "www");

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
fs.copyFileSync(path.join(source, "index.html"), path.join(output, "index.html"));
fs.copyFileSync(path.join(source, "styles.css"), path.join(output, "styles.css"));

const htmlPath = path.join(output, "index.html");
let html = fs.readFileSync(htmlPath, "utf8");
html = html.replace(/\s*<script type="importmap">[\s\S]*?<\/script>/, "");
html = html.replace('./src/main.js', './main.js');
fs.writeFileSync(htmlPath, html);

await build({
  absWorkingDir: root,
  entryPoints: [path.join(source, "src/main.js")],
  bundle: true,
  format: "esm",
  minify: true,
  nodePaths: [path.join(root, "node_modules")],
  outfile: path.join(output, "main.js")
});

console.log("Apex Drive browser game bundled into the Android app assets.");
