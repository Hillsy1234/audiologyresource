async (page) => {
  const issues = {};
  await page.addInitScript({ path: "node_modules/axe-core/axe.min.js" });
  await page.reload();
  const paths = await page
    .locator("#nav a")
    .evaluateAll((a) => a.map((x) => x.hash));
  for (const id of [
    ...paths,
    "#written",
    "#stats",
    "#plan-7",
    "#plan-30",
    "#maths",
    "#spaced",
    "#visual-3",
    "#visual-13",
    "#visual-14",
    "#watch-open",
    "#specialist-21",
    "#specialist-22",
    "#specialist-39",
    "#theory-40",
    "#m7",
    "#placement-3",
    "#specialist-1",
    "#osce-1",
    "#routes-1",
    "#osce-3",
    "#p0",
    "#anatomy-2",
  ]) {
    await page.goto("http://127.0.0.1:8774/" + id);
    await page.locator('main[data-route="' + id.slice(1) + '"]').waitFor();
    const results = await page.evaluate(async () =>
      (
        await axe.run({
          runOnly: {
            type: "tag",
            values: [
              "wcag2a",
              "wcag2aa",
              "wcag21a",
              "wcag21aa",
              "best-practice",
            ],
          },
        })
      ).violations.map((v) => [
        v.id,
        v.nodes[0].target.join(),
        v.nodes[0].failureSummary.slice(0, 110),
      ]),
    );
    for (const [code, target, why] of results)
      issues[code + target] ??= [id, why];
  }
  return issues;
}
