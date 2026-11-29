// Lists every <Screenshot id="..."> in the docs and whether its image exists.
// Run: npm run shots
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const docs = "src/content/docs";
const shots = "src/assets/screenshots";
const have = new Set(
  existsSync(shots) ? readdirSync(shots).map((f) => f.replace(extname(f), "")) : [],
);

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".mdx") ? [p] : [];
  });

let missing = 0;
for (const file of walk(docs)) {
  for (const [tag] of readFileSync(file, "utf8").matchAll(/<Screenshot\b[\s\S]*?\/>/g)) {
    const id = tag.match(/\bid="([^"]+)"/)?.[1];
    const hint = tag.match(/\bhint="([^"]*)"/)?.[1];
    if (!id) continue;
    const ok = have.has(id);
    if (!ok) missing += 1;
    console.log(`${ok ? "✓" : "✗"} ${id.padEnd(30)} ${file}${!ok && hint ? `\n    ${hint}` : ""}`);
  }
}
console.log(`\n${missing} screenshot(s) missing.`);
