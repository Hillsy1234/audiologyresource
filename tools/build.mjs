import { mkdirSync, copyFileSync, readFileSync } from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const data = [
  "content/modules.js",
  "content/sources.js",
  "content/bsa.js",
  "content/terms.js",
  "content/depth.js",
  "content/catalogue.js",
  "content/review.js",
  "content/osce.js",
];
const {
  topics,
  sources,
  procedureNotes,
  procedures,
  terms,
  deck,
  cases,
  companions,
  guidance,
  sourceKeys,
  review,
  professional,
  law,
  anatomy,
  stations,
  deepDive,
} = vm.runInNewContext(
  data.map((p) => readFileSync(p, "utf8")).join("\n") +
    ";({topics,sources,procedureNotes,procedures,terms,deck,cases,companions,guidance,sourceKeys,review,professional,law,anatomy,stations,deepDive})",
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
assert.equal(terms.length, 300);
assert.equal(deck.length, 325);
assert.equal(cases.length, 50);
assert.equal(new Set(deck.map((r) => r[0].toLowerCase())).size, 325);
assert.equal(new Set(cases.map((r) => r[1])).size, 50);
assert.equal(companions.length, 18);
assert.equal(guidance.length, 9);
for (const [t, d, q, keys, n] of guidance)
  assert(
    t && d && q && topics[n - 1] && keys.split(" ").every((k) => sources[k]),
  );
for (const row of companions) assert(row.length === 4 && row.every(Boolean));
for (let n = 1; n <= 20; n++) {
  assert.equal(terms.filter((t) => t[2] === n).length, 15);
  assert(cases.filter((t) => t[0] === n).length >= 2);
  assert(
    sourceKeys(n - 1)
      .split(" ")
      .every((k) => sources[k]),
  );
}
for (const row of [...terms, ...deck, ...cases]) assert(row.every(Boolean));
assert.equal(law.length, 7);
assert.equal(stations.length, 12);
assert.equal(deepDive.length, 20);
assert.equal(anatomy.length, 3);
assert.equal(professional.length, 7);
assert.equal(Object.keys(review).length, 16);
for (const key of Object.keys(review)) assert(sources[key]);
for (const [items, k, m] of [
  [law, 4, 5],
  [stations, 7, 0],
  [professional, 3, 4],
  [anatomy, 5],
  [deepDive, 3],
]) {
  for (const row of items) {
    assert(row.every(Boolean));
    assert(row[k].split(" ").every((key) => sources[key]));
    if (m !== undefined) assert(topics[row[m] - 1]);
  }
}
for (const row of stations) assert.equal(row[4].length, 4);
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
  "learning.js",
  ...anatomy.map(([name]) => "assets/" + name + ".svg"),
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
