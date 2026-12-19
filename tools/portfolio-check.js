async (page) => {
  const ok = (x, m) => {
    if (!x) throw Error(m);
  };
  const go = async (id) => {
    await page.goto("http://127.0.0.1:8774/#" + id);
    await page.locator('main[data-route="' + id + '"] h1').waitFor();
  };
  await page.setViewportSize({ width: 320, height: 770 });
  await go("supervision");
  ok((await page.locator("main details").count()) === 8, "practice prompts");
  const set = async (selector, values) => {
    for (let i = 0; i < values.length; i++)
      await page
        .locator(selector + " [name=part]")
        .nth(i)
        .fill(values[i]);
  };
  await set("#action12", [
    "2025-01-01",
    "<b>Goal</b>",
    "Feedback",
    "Review",
    "2024-12-01",
  ]);
  const save = () => page.locator("#action12 .primary").click();
  await save();
  ok(await page.evaluate(() => !state.development.length), "date validation");
  await page.locator("#action12 input[type=date]").last().fill("2025-01-02");
  await save();
  ok(
    (await page.locator("#actions12").innerText()).includes("<b>Goal</b>"),
    "safe text",
  );
  await page.locator("[data-modify]").click();
  await page.locator("[name=closed]").check();
  await save();
  ok(await page.evaluate(() => !state.development[0][6]), "missing outcome");
  await page
    .locator("#action12 textarea")
    .last()
    .fill("Reviewed in supervision");
  await save();
  await page.reload();
  ok(await page.evaluate(() => state.development[0][6]), "review");
  await page.evaluate(() => {
    state.log = [
      ["2025-01-01", "First", "a", "b", "c"],
      [
        "2026-02-01",
        "Second",
        "a",
        "b",
        "c",
        "Course",
        "goal",
        "discussion",
        "Ref-7",
        "Impact",
        "1, 3",
      ],
    ];
    save();
  });
  await go("portfolio");
  await set("#profile12", [
    "2026-01-01",
    "2026-02-01",
    "Summary",
    "word ".repeat(1501),
  ]);
  ok(
    (await page.locator("#words1").innerText()).includes("Shorten"),
    "word count",
  );
  await page.locator("#profile12 textarea").last().fill("My statement");
  const download = page.waitForEvent("download");
  await page.locator("#profile12 [value=download]").click();
  ok(
    (await download).suggestedFilename() === "cpd-profile-draft.txt",
    "export",
  );
  const report = await page.locator("#review12").innerText();
  ok(
    report.includes("Ref-7") &&
      !report.includes("First") &&
      report.includes("My statement"),
    "range",
  );
  await go("dashboard");
  const backup = page.waitForEvent("download");
  await page.locator("#backup").click();
  const filename = await (await backup).path();
  await page.evaluate(() => {
    window.confirm = () => true;
    state.profileDraft = ["", "", "", ""];
    state.development = [];
    save();
  });
  const reload = page.waitForEvent("load");
  await page.locator("#restore").setInputFiles(filename);
  await reload;
  ok(
    await page.evaluate(
      () =>
        state.development[0][6] &&
        state.profileDraft[3] === "My statement" &&
        !validPortfolio({ ...state, profileDraft: [null, "", "", ""] }),
    ),
    "restore",
  );
  await go("portfolio");
  await page.evaluate(() => (window.confirm = () => true));
  await page.locator("#clear12").click();
  ok(
    await page.evaluate(() => !state.profileDraft[3] && state.log.length === 2),
    "clear draft",
  );
  await go("supervision");
  await page.locator("[data-remove-action]").click();
  ok(await page.evaluate(() => state.development.length === 0), "delete");
  return "Supervision, validation, CPD filters, word counts, export, restore and deletion passed";
}
