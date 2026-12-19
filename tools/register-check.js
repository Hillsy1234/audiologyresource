async (page) => {
  const base = "http://127.0.0.1:8774/";
  const requests = [];
  page.on("request", (r) => {
    if (r.url().includes("/.netlify/functions/")) requests.push(r.url());
  });
  for (const id of [
    "home",
    "checks",
    "watch-open",
    "sources",
    "updates",
    "specialist-22",
    "specialist-33",
    "watch",
  ]) {
    await page.goto(base + "#" + id);
    await page.locator('main[data-route="' + id + '"] h1').waitFor();
    const visible = await page.locator("main").innerText();
    if (
      /scheduled alerts?|editorial flags?|open checks?|follow-up needed|difference detected|could not verify|release baselines|dates differ|require follow-up|source review notes/i.test(
        visible,
      )
    )
      throw Error(id);
    if (
      await page
        .locator(
          '#showAlerts,#exportSources,#showOpen,a[href="#checks"],a[href="#watch-open"]',
        )
        .count()
    )
      throw Error("Status controls: " + id);
  }
  if (requests.length) throw Error("Browser requested private data");
  if (
    !(await page.evaluate(
      () =>
        evidenceRows.length === 138 &&
        evidenceRows.every((r) =>
          Object.keys(r).every((k) =>
            ["url", "label", "title", "links", "notes", "page", "pdf"].includes(
              k,
            ),
          ),
        ),
    ))
  )
    throw Error("Unexpected fields");
  await page.locator("#sourceText").fill("OD104-98");
  await page.locator("#sourceResults summary").first().click();
  if (
    !(await page
      .locator('#sourceResults details[open] a[href$=".pdf"]')
      .count())
  )
    throw Error("PDF link");
  return "Public references and former monitoring routes passed";
}
