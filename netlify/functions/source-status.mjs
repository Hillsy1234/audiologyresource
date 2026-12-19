import { getStore } from "@netlify/blobs";
import registry from "../../tools/registry.json" with { type: "json" };
export default async function status() {
  const store = getStore("source-watch");
  const snapshots = await Promise.all(
    Array.from({ length: 24 }, (_, i) =>
      store.get("slot-" + i, { type: "json" }),
    ),
  );
  const latest = new Map();
  for (const { rows } of snapshots.filter(Boolean))
    for (const r of rows)
      if (!latest.has(r.url) || latest.get(r.url).checked < r.checked)
        latest.set(r.url, r);
  const rows = registry.map(
    ({ url, title, label, checked, review, baseline }) => {
      const r = latest.get(url);
      return {
        url,
        title,
        label,
        review,
        checked: r?.checked || checked,
        scheduled: !!r,
        status: !r
          ? "initial"
          : !r.hash
            ? "unresolved"
            : r.hash === baseline
              ? "unchanged"
              : "changed",
      };
    },
  );
  return Response.json(rows, {
    headers: {
      "Cache-Control": "public,max-age=300",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
