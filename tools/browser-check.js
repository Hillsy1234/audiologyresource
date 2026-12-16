async (page) => {
  const base = "http://127.0.0.1:8774/";
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const assert = (ok, name) => {
    if (!ok) throw Error(name);
  };
  const go = async (id) => {
    await page.goto(base + "#" + id);
    await page.waitForFunction(
      (id) =>
        document.querySelector("main h1") &&
        document.querySelector("main").dataset.route === id,
      id,
    );
    await page.waitForTimeout(25);
  };
  await go("home");
  const sections = await page
    .locator("nav a")
    .evaluateAll((links) => links.map((a) => a.hash.slice(1)));
  const routes = [
    ...sections,
    ...Array.from({ length: 20 }, (_, i) => "m" + (i + 1)),
    ...Array.from({ length: 18 }, (_, i) => "p" + i),
    ...Array.from({ length: 18 }, (_, i) => "sheet-" + i),
  ];
  for (const width of [320, 1360]) {
    await page.setViewportSize({ width, height: 840 });
    for (const id of routes) {
      await go(id);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        id + " overflow " + width,
      );
      assert(
        (await page.locator("main h1").innerText()).length > 1,
        id + " heading",
      );
      if (/^p\d/.test(id))
        assert(
          (await page
            .locator('main .flex a[href^="https://www.thebsa.org.uk/"]')
            .count()) >= 1,
          id + " document",
        );
    }
  }
  await go("m7");
  await page.locator("[data-save]").click();
  await page.locator("[data-read]").click();
  await page.reload();
  assert(
    (await page.locator("[data-read]").innerText()).includes("unread"),
    "read progress",
  );
  await go("saved");
  assert((await page.locator('main a[href="#m7"]').count()) === 1, "bookmark");
  await page.locator("#search").fill("tympanometry");
  assert((await page.locator('main a[href="#p0"]').count()) === 1, "search");
  await go("cards");
  await page.locator("#filter").selectOption("7");
  await page.locator("#flip").click();
  assert((await page.locator("#flip").innerText()).includes("noise"), "flip");
  await page.locator('[data-step="1"]').click();
  assert(
    (await page.locator("#flip").innerText()).includes("unmasked"),
    "next",
  );
  await go("cpd");
  await page.locator("input[type=date]").fill("2026-12-16");
  for (let i = 0; i < 4; i++)
    await page
      .locator("textarea")
      .nth(i)
      .fill("Test <only> " + i);
  await page.locator("form button").click();
  await page.reload();
  assert(
    (await page.locator(".saved").innerText()).includes("<only>"),
    "reflection",
  );
  const download = page.waitForEvent("download");
  await page.locator("#export").click();
  assert(
    (await download).suggestedFilename() === "audiology-cpd.txt",
    "export",
  );
  await page.evaluate(() => (window.confirm = () => true));
  await page.locator("[data-delete]").click();
  await page.locator("#export").waitFor({ state: "detached" });
  await go("about");
  await page.evaluate(() => (window.confirm = () => true));
  await page.locator("#reset").click();
  await page.waitForTimeout(300);
  await go("home");
  assert(
    (await page.locator(".progress").innerText()).includes("0 of 20"),
    "reset",
  );
  assert(!errors.length, errors.join());
  return (
    routes.length +
    " routes at both widths, search, reading, flashcards, CPD and reset passed"
  );
}
