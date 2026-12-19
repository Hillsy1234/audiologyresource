async (page) => {
  const base = "http://127.0.0.1:8774/";
  const assert = (x, n) => {
    if (!x) throw Error(n);
  };
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(base + "#home");
  await page.reload();
  await page.keyboard.press("Tab");
  assert(
    await page.locator(".skip").evaluate((e) => e === document.activeElement),
    "skip",
  );
  await page.keyboard.press("Enter");
  assert(
    await page.locator("main").evaluate((e) => e === document.activeElement),
    "skip focus",
  );
  await page.locator("#menu").focus();
  await page.keyboard.press("Enter");
  assert(
    await page
      .locator("#nav summary")
      .first()
      .evaluate((e) => e === document.activeElement),
    "menu focus",
  );
  await page.keyboard.press("Escape");
  assert(
    await page.locator("#menu").evaluate((e) => e === document.activeElement),
    "return focus",
  );
  await page.locator("#reading9").focus();
  await page.keyboard.press("Enter");
  await page.locator("#text9").selectOption("150");
  for (const k of ["contrast", "spacing", "motion"])
    await page.locator('[data-pref="' + k + '"]').check();
  await page.reload();
  assert(
    await page.evaluate(() =>
      document.documentElement.matches(
        '.read-contrast.read-spacing.read-motion[data-size="150"]',
      ),
    ),
    "saved settings",
  );
  const problems = [];
  for (const id of [
    "home",
    "access",
    "deaf",
    "easy",
    "advanced",
    "specialist-22",
    "theory-40",
    "visual",
    ...Array.from({ length: 14 }, (_, i) => "visual-" + (i + 1)),
    "watch-open",
    "m7",
    "cards",
    "dashboard",
    "cpd",
    "contact",
    "glossary",
  ]) {
    await page.goto(base + "#" + id);
    await page.locator('main[data-route="' + id + '"]').waitFor();
    if (/^visual-/.test(id)) {
      assert(
        (await page.locator("main svg.plot9[aria-label]").count()) === 1,
        id + " graphic",
      );
      if (+id.split("-")[1] <= 12)
        await page.locator("main summary").first().click();
    }
    if (
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      )
    )
      problems.push([
        id,
        await page.evaluate(() =>
          [...document.querySelectorAll("body *")]
            .filter((e) => e.getBoundingClientRect().right > innerWidth)
            .map((e) => e.tagName + "." + e.className)
            .slice(0, 4),
        ),
      ]);
  }
  await page.goto(base + "learning/");
  assert(
    await page.evaluate(() => document.documentElement.dataset.size === "150"),
    "learning preferences",
  );
  await page.goto(base + "#access");
  await page.locator("#reset9").click();
  assert((await page.locator("#text9").inputValue()) === "100", "reset");
  return problems.length
    ? problems
    : "Keyboard navigation, charts, preferences, 320px enlarged layout and reset passed";
}
