import fs from "node:fs";
import vm from "node:vm";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const rowsToCheck = vm.runInNewContext(
  ["bsa", "sources", "practice"]
    .map((n) => fs.readFileSync("content/" + n + ".js", "utf8"))
    .join("\n") +
    ";[...Object.values(sources),...procedures,...practiceDocs.map(([title,,url])=>['BSA',title,url])]",
);
const links = [...new Map(rowsToCheck.map((r) => [r[2], r])).values()];
const dir = "reports";
fs.mkdirSync(dir, { recursive: true });
const path = dir + "/baseline.json";
const prev = fs.existsSync(path) ? JSON.parse(fs.readFileSync(path)) : {};
const baseline = { ...prev },
  rows = [];
async function check([label, title, url]) {
  let status, hash, detail;
  try {
    const pdf = url.endsWith(".pdf");
    const r = await fetch(url, {
      signal: AbortSignal.timeout(14000),
      headers: { "user-agent": "AudiologyResource/0.4.1 editorial link check" },
    });
    if (!r.ok || r.status !== 200) throw Error("HTTP " + r.status);
    const body = Buffer.from(await r.arrayBuffer());
    if (pdf && !body.subarray(0, 5).equals(Buffer.from("%PDF-")))
      throw Error("Expected PDF");
    if (
      !pdf &&
      (body.length < 800 ||
        /just a moment|access denied|captcha challenge|checking your browser|<title>[^<]*recaptcha/i.test(
          body.toString().slice(0, 5000),
        ))
    )
      throw Error("Check response manually");
    hash = createHash("sha256").update(body).digest("hex");
    status = !prev[url]
      ? "first observation"
      : prev[url] === hash
        ? "unchanged"
        : "changed";
    baseline[url] ??= hash;
  } catch (e) {
    status = "unresolved";
    detail = e.message;
  }
  rows.push({
    label,
    title,
    url,
    status,
    hash,
    detail,
    checked: new Date().toISOString(),
  });
}
const hosts = Map.groupBy(links, (x) => new URL(x[2]).host);
await Promise.all(
  [...hosts.values()].map(async (group) => {
    for (const row of group) await check(row);
  }),
);
for (const [file, data] of [
  [path, baseline],
  [dir + "/latest.json", rows],
])
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
console.log(
  rows.length,
  "observations,",
  rows.filter((x) => x.status === "unresolved").length,
  "unresolved",
);
