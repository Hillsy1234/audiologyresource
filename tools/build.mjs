import { mkdirSync, copyFileSync, readFileSync } from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const data = ["content/modules.js", "content/sources.js", "content/bsa.js"];
const { topics, sources, procedureNotes, procedures } = vm.runInNewContext(
  data.map((p) => readFileSync(p, "utf8")).join("\n") +
    ";({topics,sources,procedureNotes,procedures})",
);
assert.equal(topics.length, 20);
assert.equal(procedures.length, 18);
assert.equal(procedures.length, procedureNotes.length);
topics.forEach((t) => {
  assert.equal(t.length, 9);
  assert(t.every(Boolean));
  assert(t[8].split(" ").every((k) => sources[k]));
});
procedureNotes.forEach(([n, t]) => assert(topics[n - 1] && t));
const urls = [...Object.values(sources), ...procedures].map((row) => row[2]);
assert(urls.every((u) => new URL(u).protocol === "https:"));
assert.equal(new Set(urls).size, urls.length);
for (const dir of ["dist/content", "dist/assets"])
  mkdirSync(dir, { recursive: true });
for (const path of [
  ...data,
  "app.js",
  "index.html",
  "styles.css",
  "assets/mark.svg",
]) {
  assert(
    !/social[_ -]?work|social-work-resource.netlify|simulator/i.test(
      readFileSync(path, "utf8"),
    ),
  );
  copyFileSync(path, "dist/" + path);
}
console.log(
  "Validated 20 modules, 18 procedure companions and " +
    urls.length +
    " sources. Static preview in dist.",
);
