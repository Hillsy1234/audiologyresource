import { mkdirSync, writeFileSync, copyFileSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { batch } from "./source-check.mjs";
export function publish({
  advanced,
  chapters,
  chapterReading,
  topics,
  lessons,
  deepDive,
  sourceKeys,
  sources,
  procedures,
  practiceDocs,
}) {
  const origin = "https://ultimate-audiology-resource.netlify.app";
  const urls = ["/", "/learning/"];
  const e = (v) =>
    v
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  const write = (path, data) => writeFileSync("dist/" + path, data);
  const site = "Ultimate Audiology Resource";
  const disclaimer = readFileSync("index.html","utf8").match(/<span id="educational-disclaimer">([^<]+)<\/span>/)?.[1];
  assert(disclaimer, "Educational disclaimer missing");
  const page = (path, title, desc, body) =>
    `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(title)} | ${site}</title><meta name="description" content="${e(desc)}"><link rel="canonical" href="${origin + path}"><meta property="og:url" content="${origin + path}"><meta property="og:type" content="article"><meta property="og:title" content="${e(title)} | ${site}"><meta property="og:description" content="${e(desc)}"><meta property="og:image" content="${origin}/assets/share.png"><meta name="twitter:card" content="summary_large_image"><link rel="stylesheet" href="/styles.css"><link rel="icon" href="/assets/mark.svg"><script defer src="/reading.js"></script><script defer src="/index-filter.js"></script></head><body><main class="reader directory"><a href="/">← ${site}</a> · <a href="/learning/">Learning index</a> · <a href="/#access">Reading settings</a><h1>${e(title)}</h1><p class="lead">${e(desc)}</p>${body}<p class="notice"><strong>Educational use only</strong><br>${disclaimer} <a href="/#sources">Source library</a></p><a href="/#contact-correction">Report an error</a> · <a href="/#privacy">Privacy Policy</a> · <a href="/#terms">Terms of Service</a></main></body></html>`;
  mkdirSync("dist/learning", { recursive: true });
  const pages = topics.map(([t, term, def, lesson, q, a, c, task], i) => {
    const path =
      "/learning/" +
      t
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/-$/, "") +
      "/";
    assert(!urls.includes(path));
    urls.push(path);
    const [aim, detail, exercise] = lessons[i],
      [focus, brief, discussion, keys] = deepDive[i];
    const refs = [...new Set((sourceKeys(i) + " " + keys).split(" "))]
      .map((k) => {
        const [org, name, url] = sources[k];
        return (
          '<li><a href="' + e(url) + '">' + e(org + " · " + name) + "</a></li>"
        );
      })
      .join("");
    mkdirSync("dist" + path, { recursive: true });
    write(
      path.slice(1) + "index.html",
      page(
        path,
        t,
        term + " · " + def,
        `<a class="btn" href="/#m${i + 1}">Open interactive module ${i + 1}</a><h2>${e(aim)}</h2><p>${e(lesson)}</p><p>${e(detail)}</p><section class="panel"><h2>${e(focus)}</h2><p>${e(brief)}</p><p>${e(discussion)}</p></section><h2>Recording exercise</h2><p>${e(exercise)}</p><details><summary>${e(q)}</summary><p>${e(a)}</p></details><h2>For supervision</h2><p>${e(c)}</p><p>${e(task)}</p><h2>Further reading</h2><ul>${refs}</ul><a href="/#cards-${i + 1}">Revise with flashcards</a> · <a href="/#cases-${i + 1}">Discuss a case</a>`,
      ),
    );
    return (
      '<a class="item" data-index="' +
      e([t, term, aim, lesson, focus, detail].join(" ")) +
      '" href="' +
      path +
      '"><span class="badge">' +
      (i + 1) +
      "</span><span><strong>" +
      e(t) +
      '</strong><span class="quiet">' +
      e(term) +
      "</span></span></a>"
    );
  });
  chapters.forEach(
    ([name, core, concept, situation, reason, task, keys], i) => {
      const extra = advanced[i - 20];
      const level = extra ? "Advanced" : "Specialist";
      const path = "/learning/specialist-" + (i + 1) + "/";
      urls.push(path);
      mkdirSync("dist" + path, { recursive: true });
      const links = keys
        .split(" ")
        .map((k) => sources[k].slice(1))
        .concat((chapterReading[i + 1] || []).map(([name, , url]) => [name, url]))
        .map(
          ([name, url]) =>
            '<li><a href="' +
            e(url) +
            '">' +
            e(name) +
            "</a></li>",
        )
        .join("");
      write(
        path.slice(1) + "index.html",
        page(
          path,
          name,
          concept,
          `<a href="/#specialist-${i + 1}">Open ${level.toLowerCase()} module</a><h2>Fictional case</h2><p>${e(situation)}</p><h2>Clinical reasoning</h2><p>${e(reason)}</p><h2>Recording exercise</h2><p>${e(task)}</p>${extra ? "<h2>For supervision</h2><p>" + e(extra.principle[1]) + "</p><details><summary>" + e(extra.check[0]) + "</summary><p>" + e(extra.check[1]) + "</p></details>" : ""}<a href="/#m${core}">Related core lesson</a> · <a href="/#theory-${i + 1}">Theory into practice</a><h2>Further reading</h2><ul>${links}</ul><a href="/#sources">Source library</a>`,
        ),
      );
      pages.push(
        `<a class="item" data-index="${level} ${e(extra?.area || "")} ${e(name + " " + concept + " " + situation)}" href="${path}"><span class="badge">${i + 21}</span><span><strong>${e(name)}</strong><span class="quiet">${level} module ${extra ? i - 19 : i + 1}</span></span></a>`,
      );
    },
  );
  write(
    "learning/index.html",
    page(
      "/learning/",
      "Audiology learning index",
      "Explore 20 core, 20 specialist and 20 advanced UK audiology lessons, from hearing science to professional practice.",
      '<label>Search lessons<input type="search" id="index-search" class="field" placeholder="Try masking or consent"></label><p role="status">60 lessons</p>' +
        pages.join(""),
    ),
  );
  write(
    "sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls
        .map((path) => "<url><loc>" + origin + path + "</loc></url>")
        .join("") +
      "</urlset>",
  );
  write(
    "robots.txt",
    "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
  );
  mkdirSync("dist/downloads", { recursive: true });
  for (const path of [
    "assets/share.png",
    "index-filter.js",
    "downloads/anatomy-atlas.pdf",
    "downloads/osce-workbook.pdf",
  ])
    copyFileSync(path, "dist/" + path);
  const registry = JSON.parse(readFileSync("tools/registry.json", "utf8"));
  assert.deepEqual(
    registry.map((r) => r.url).sort(),
    [
      ...new Set(
        [...Object.values(sources), ...procedures, ...practiceDocs].map(
          (r) => r[2],
        ),
      ),
    ].sort(),
  );
  const slots = Array.from({ length: 24 }, (_, h) => batch(registry, h));
  assert(slots.every((s) => s.length <= 6));
  assert.equal(new Set(slots.flat()).size, registry.length);
}
