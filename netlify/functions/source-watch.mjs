import { getStore } from "@netlify/blobs";
import registry from "../../tools/registry.json" with { type: "json" };
import { inspect, batch } from "../../tools/source-check.mjs";
export const config = { schedule: "5 * * * *" };
export default async function watch() {
  const store = getStore({ name: "source-watch", consistency: "strong" });
  const slot = new Date().getUTCHours();
  const rows = await Promise.all(
    batch(registry, slot).map((row) => inspect(row, 14000)),
  );
  const record = { checked: new Date().toISOString(), rows };
  await store.setJSON("slot-" + slot, record);
  await store.setJSON(
    "history/" + record.checked.slice(0, 10) + "-" + slot,
    record,
  );
  console.log(
    JSON.stringify({
      slot,
      checked: rows.length,
      flags: rows.filter((r) => r.status !== "unchanged").map((r) => r.title),
    }),
  );
}
