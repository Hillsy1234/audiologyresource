async (page) => {
  const base = "http://127.0.0.1:8774/";
  await page.goto(base + "learning/");
  const links = await page
    .locator("[data-index]")
    .evaluateAll((links) => links.map((a) => a.href));
  if (links.length !== 60) throw Error("missing lessons");
  await page.locator("#index-search").fill("masking");
  if (!(await page.locator("[data-index]:visible").count()))
    throw Error("no search result");
  for (const url of links) {
    const res = await page.goto(url);
    if (
      !res.ok() ||
      (await page.locator("main h1").count()) !== 1 ||
      !(await page.locator("link[rel=canonical]").count())
    )
      throw Error(url);
    if (
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth > innerWidth ||
          document.body.innerText.includes("undefined"),
      )
    )
      throw Error(url);
  }
  return "60 lesson pages and search passed";
}
