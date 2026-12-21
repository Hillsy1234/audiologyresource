import { catalogue } from "./evidence.mjs";
import {
  readdirSync,
  writeFileSync,
  mkdirSync,
  copyFileSync,
  readFileSync,
} from "node:fs";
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
  "content/practice.js",
  "content/pathways.js",
  "content/revision.js",
  "content/catalogue.js",
  "content/review.js",
  "content/osce.js",
  "content/specialist.js",
  "content/december.js",
  "content/phase6.js",
  "content/advanced.js",
  "content/visual.js",
  "content/exam.js",
];
const {
  chapterReading,
  examBank,
  advanced,
  visualCases,
  chapters,
  principles,
  procedureStudy,
  bodies,
  readingNotes,
  lessons,
  checkedSources,
  additions,
  practiceDocs,
  readingTasks,
  fieldGuides,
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
    ";({examBank,chapterReading,advanced,visualCases,chapters,principles,procedureStudy,bodies,readingNotes,lessons,checkedSources,additions,practiceDocs,readingTasks,fieldGuides,topics,sources,procedureNotes,procedures,terms,deck,cases,companions,guidance,sourceKeys,review,professional,law,anatomy,stations,deepDive})",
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
assert.equal(terms.length, 500);
assert.equal(deck.length, 500);
assert.equal(cases.length, 150);
assert.equal(new Set(deck.map((r) => r[0].toLowerCase())).size, 500);
assert.equal(new Set(cases.map((r) => r[1])).size, 150);
assert.equal(companions.length, 18);
assert.equal(guidance.length, 9);
for (const [t, d, q, keys, n] of guidance)
  assert(
    t && d && q && topics[n - 1] && keys.split(" ").every((k) => sources[k]),
  );
for (const row of companions) assert(row.length === 4 && row.every(Boolean));
for (let n = 1; n <= 20; n++) {
  assert.equal(terms.filter((t) => t[2] === n).length, 25);
  assert(cases.filter((t) => t[0] === n).length >= 2);
  assert(
    sourceKeys(n - 1)
      .split(" ")
      .every((k) => sources[k]),
  );
}
for (const row of [...terms, ...deck, ...cases]) assert(row.every(Boolean));
assert.equal(law.length, 11);
assert.equal(stations.length, 50);
assert.equal(examBank.length, 500);
for (const id of [320, 391, 392])
  assert(examBank[id - 1].options.every((o) => !/daPa|TFI|THI/.test(o)));
assert.equal(
  new Set(examBank.map((q) => q.prompt.trim().toLowerCase())).size,
  500,
);
for (const q of examBank)
  assert(
    q.reason && q.options.includes(q.answer) && new Set(q.options).size === 4,
    q.prompt,
  );
topics.forEach((_, i) =>
  assert.equal(examBank.filter((q) => q.module === i + 1).length, 25),
);
assert.equal(deepDive.length, 20);
assert.equal(anatomy.length, 10);
assert.equal(professional.length, 11);
assert.equal(Object.keys(review).length, 24);
assert.deepEqual(Object.keys(review).sort(), checkedSources.split(" ").sort());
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
assert.equal(practiceDocs.length, 21);
assert.equal(fieldGuides.length, 11);
for (const [id, task] of readingTasks) assert(topics[id - 1] && task);
for (const [name, year, url] of practiceDocs)
  assert(name && year && new URL(url).protocol === "https:");
assert.equal(readingTasks.length, practiceDocs.length);
assert.equal(new Set([...urls, ...practiceDocs.map((r) => r[2])]).size, 138);
assert.equal(new Set(additions.flat().map((r) => r[2])).size, 200);
assert.equal(new Set(terms.map(([t]) => t.toLowerCase())).size, 500);
for (const [i, group] of additions.entries()) {
  assert.equal(group.length, 10);
  assert(group.every((row) => row.length === 3 && row.every(Boolean)));
  assert.equal(deck.filter((r) => r[2] === i + 1).length, 25);
}
for (const r of fieldGuides)
  assert(r[4].split(" ").every((k) => sources[k]) && topics[r[5] - 1]);
for (const dir of ["dist/content", "dist/assets"])
  mkdirSync(dir, { recursive: true });
for (const path of [
  ...data,
  "app.js",
  "index.html",
  "_headers",
  "styles.css",
  "assets/mark.svg",
  "learning.js",
  "extension.js",
  "study.js",
  "phase6.js",
  "phase7.js",
  "phase8.js",
  "reading.js",
  "phase9.js",
  "phase11.js",
  "phase12.js",
  ...anatomy.map(([name]) => "assets/" + name + ".svg"),
]) {
  const content = readFileSync(path, "utf8");
  // Founder biography mentions his profession and earlier resource.
  const teachingContent =
    path === "app.js"
      ? content.replace(/function aboutUs\(\) \{[\s\S]*?\n\}/, "")
      : content;
  // Permit only the labelled external link in the footer, never imported teaching content.
  const checked =
    path === "index.html"
      ? teachingContent.replace(
          /<a\s+href="https:\/\/social-work-resource\.netlify\.app\/"[^>]*>\s*Ultimate Social Worker Resource ↗\s*<\/a\s*>/,
          "",
        )
      : teachingContent;
  assert(!/social[_ -]?work/i.test(checked), path);
  assert(!/simulator/i.test(content), path);
  copyFileSync(path, "dist/" + path);
}
console.log(
  "Validated 20 core, 20 specialist and 20 advanced modules, 18 procedure companions and " +
    new Set([...urls, ...practiceDocs.map((r) => r[2])]).size +
    " sources. Static preview in dist.",
);
import { publish } from "./publish.mjs";
const { placements, reviewPrompts } = vm.runInNewContext(
  readFileSync("phase7.js", "utf8") + ";({placements,reviewPrompts})",
  { advanced },
);
assert.equal(placements.length, 10);
assert.equal(new Set(placements.flatMap((r) => r[1])).size, 50);
for (const r of placements)
  assert(
    r.length === 6 &&
      r[1].length === 5 &&
      r[1].every((n) => stations[n - 1]) &&
      chapters[r[2] - 1],
  );
assert.equal(reviewPrompts.length, chapters.length);
for (const r of reviewPrompts)
  assert(r.length === 3 && r.every(Boolean) && r[1] !== r[2]);
assert.equal(chapters.length, 40);
assert.equal(advanced.length, 20);
assert.equal(new Set(chapters.map((r) => r[0])).size, 40);
for (const r of advanced)
  assert(
    r.area &&
      r.principle.every(Boolean) &&
      (!r.visual || visualCases[r.visual - 1]) &&
      r.lesson.slice(0, 7).every(Boolean),
  );

assert.equal(principles.length, chapters.length);
assert.equal(bodies.length, 17);
assert.equal(procedureStudy.length, procedures.length);
for (const r of procedureStudy) assert(r.length === 6 && r.every(Boolean));
for (const [, n, , , , , keys, p, s] of chapters)
  assert(
    topics[n - 1] &&
      stations[s - 1] &&
      (p === null || procedures[p]) &&
      keys.split(" ").every((k) => sources[k]),
  );
for (const [, , , k] of bodies)
  assert(k.split(" ").every((key) => sources[key]));
const registry = JSON.parse(readFileSync("tools/registry.json", "utf8"));
assert.equal(new Set(readingNotes.map((r) => r[1])).size, 47);
for (const [, url, note, pdf] of readingNotes)
  assert(
    note && registry.some((r) => r.url === url) && (!pdf || urls.includes(pdf)),
  );
const chartSpec = vm.runInNewContext(
  readFileSync("phase9.js", "utf8").split("function clinicalGraphic")[0] +
    ";chartSpec",
);
assert.equal(visualCases.length, 14);
for (const row of visualCases) {
  const [t, , m, , , , , , , keys, p, [kind, ...series]] = row;
  assert(
    t &&
      topics[m - 1] &&
      row.slice(0, 9).every(Boolean) &&
      keys.split(" ").every((k) => sources[k]) &&
      (p === null || procedures[p]),
  );
  if (!["ear", "aid"].includes(kind)) {
    const [, x, , ticks] = chartSpec[kind];
    for (const a of series)
      assert(
        a.length === x.length &&
          a.every(
            (v) =>
              Number.isFinite(v) &&
              v >= Math.min(...ticks) &&
              v <= Math.max(...ticks),
          ),
      );
  }
}
const evidence = catalogue(registry, {
  chapterReading,
  visualCases,
  sources,
  sourceKeys,
  topics,
  deepDive,
  chapters,
  stations,
  practiceDocs,
  procedures,
  procedureStudy,
  readingNotes,
  review,
  law,
  anatomy,
  bodies,
  fieldGuides,
  guidance,
  professional,
});
assert.equal(evidence.length, 138);
const publicFields = ["title", "url", "label", "links", "notes", "page", "pdf"];
for (const r of evidence) {
  assert(
    r.links.length &&
      r.url.startsWith("https://") &&
      r.notes.every((n) => typeof n === "string"),
  );
  assert(Object.keys(r).every((k) => publicFields.includes(k)));
}
writeFileSync(
  "dist/sources.json",
  JSON.stringify(
    evidence.map(({ title, url, label, links }) => ({
      title,
      url,
      label,
      links,
    })),
  ),
);
writeFileSync(
  "dist/content/evidence.js",
  "const evidenceRows=" + JSON.stringify(evidence) + ";\n",
);
publish({
  chapterReading,
  advanced,
  chapters,
  topics,
  lessons,
  deepDive,
  sourceKeys,
  sources,
  procedures,
  practiceDocs,
});

// Guard all generated pages and data against accidentally republishing operational records.
for (const path of readdirSync("dist", { recursive: true })) {
  if (!/\.(js|html|json|csv)$/.test(path)) continue;
  const body = readFileSync("dist/" + path, "utf8");
  assert(
    !/source-status|scheduled alerts?|open editorial checks|follow-up needed|release baselines|review flags|editorial status|page and PDF dates differ|review date discrepancy|source-review\.csv|"relatedFlag":|"pending":|"baseline":/i.test(
      body,
    ),
    path,
  );
}
