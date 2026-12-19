async (page) => {
  const base = "http://127.0.0.1:8774/";
  const assert = (v, name) => {
    if (!v) throw Error(name);
  };
  await page.goto(base + "#watch-open");
  await page.locator("#refreshStatus:enabled").waitFor();
  const data = await page.evaluate(() =>
    evidenceRows.map(({ url, checked }, i) => ({
      url,
      checked: i === 0 ? "2020-01-01T00:00:00.000Z" : checked,
      status: i === 0 ? "changed" : i === 1 ? "unresolved" : "initial",
      scheduled: i < 2,
    })),
  );
  const endpoint = base + ".netlify/functions/source-status";
  let offline = true;
  await page.route(endpoint, (r) =>
    r.fulfill(offline ? { status: 503, body: "Unavailable" } : { json: data }),
  );
  const refresh = async () => {
    await page.locator("#refreshStatus").click();
    await page.locator("#refreshStatus:enabled").waitFor();
  };
  await refresh();
  assert(await page.locator("#showAlerts").isDisabled(), "monitor outage");
  assert(
    (await page.locator("#sourceResults details").count()) === 3,
    "open checks retained",
  );
  offline = false;
  await refresh();
  await page.locator("#showAlerts").click();
  assert(
    (await page.locator("#sourceResults details").count()) === 2,
    "two alerts",
  );
  await page.locator("#sourceGroup").selectOption("stale");
  assert(
    (await page.locator("#sourceResults details").count()) === 1,
    "overdue",
  );
  await page.locator("#showOpen").click();
  await page.locator("#publisher").selectOption("BSA");
  await page.locator("#sourceText").fill("OD104-91");
  const csv = await page.evaluate(() =>
    reportCsv(evidenceRows.filter((r) => r.pending)),
  );
  assert(
    csv.split("\r\n").length === 4 &&
      csv.includes("OD104-98") &&
      csv.includes("OD104-91") &&
      !csv.includes("baseline"),
    "CSV scope",
  );
  await page.setViewportSize({ width: 320, height: 840 });
  await page.locator("#sourceResults summary").click();
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    "open result overflow",
  );
  await page.unroute(endpoint);
  return "Outage, recovery, alerts, stale status, CSV and mobile filters passed";
}
