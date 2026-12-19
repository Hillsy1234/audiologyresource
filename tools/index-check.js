async (page) => {
  const base = "http://127.0.0.1:8774/";
  await page.goto(base + "learning/");
  const checkDisclaimer = async () => {
    const text = await page.locator("body").innerText();
    if (
      !text.includes("Educational use only") ||
      !text.includes(
        "This resource supports audiology learning, revision and continuing professional development. Always refer to current professional guidance, manufacturer instructions, local procedures and your individual scope of practice. This resource does not replace clinical judgement or professional supervision.",
      ) ||
      /clinical approval|independent peer review/i.test(text)
    )
      throw Error("Incorrect educational notice on " + page.url());
  };
  await checkDisclaimer();
  const links = await page
    .locator("[data-index]")
    .evaluateAll((links) => links.map((a) => a.href));
  if (links.length !== 60) throw Error("missing lessons");
  await page.locator("#index-search").fill("masking");
  if (!(await page.locator("[data-index]:visible").count()))
    throw Error("no search result");
  for (const url of links) {
    const res = await page.goto(url);
    await checkDisclaimer();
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
