import fs from "node:fs";
import vm from "node:vm";
import { inspect } from "./source-check.mjs";
const data = vm.runInNewContext(
  ["bsa", "sources", "practice"]
    .map((k) => fs.readFileSync("content/" + k + ".js", "utf8"))
    .join("\n") +
    ';[...Object.values(sources),...procedures.map(([t,,u])=>["BSA",t,u]),...practiceDocs.map(([t,,u])=>["BSA",t,u])]',
);
const base = fs.existsSync("tools/registry.json")
  ? JSON.parse(fs.readFileSync("tools/registry.json"))
  : [];
const rows = [
  ...new Map(
    data.map(([label, title, url]) => [
      url,
      {
        label,
        title,
        url,
        baseline: base.find((r) => r.url === url)?.baseline,
      },
    ]),
  ).values(),
];
const checked = [];
await Promise.all(
  [...Map.groupBy(rows, (r) => new URL(r.url).host).values()].map(
    async (items) => {
      for (const r of items) checked.push(await inspect(r));
    },
  ),
);
fs.mkdirSync("reports", { recursive: true });
fs.writeFileSync("reports/scan.json", JSON.stringify(checked, null, 2));
console.log(
  checked.length,
  checked.filter((r) => r.status === "unresolved").map((r) => r.title),
  checked.filter((r) => r.status === "changed").length,
  "changed",
);
