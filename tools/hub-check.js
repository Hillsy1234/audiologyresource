async (page) => {
  const go = async (id) => {
    await page.goto("http://127.0.0.1:8774/#" + id);
    await page.locator('main[data-route="' + id + '"]').waitFor();
  };
  const ok = (x, msg) => {
    if (!x) throw Error(msg);
  };
  await page.setViewportSize({ width: 320, height: 800 });
  for (const id of [
    "hub",
    "maths",
    "written",
    "stats",
    "spaced",
    "plan-7",
    "plan-30",
    "exam",
  ]) {
    await go(id);
    ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= 320),
      id + " overflow",
    );
    if (id === "written")
      ok((await page.locator("main details").count()) === 45, "written");
    if (id === "maths")
      await page.evaluate(() => {
        for (const f of main.querySelectorAll("form")) {
          f.querySelector("input").value = problems[f.dataset.problem][2];
          f.requestSubmit();
          if (!f.querySelector("p").textContent.startsWith("Correct."))
            throw Error("calculation");
        }
      });
    if (id.startsWith("plan")) {
      ok((await page.locator("[data-day]").count()) === +id.slice(5), "days");
      await page.locator("[data-day]").last().check();
    }
    if (id === "spaced") {
      await page.locator("main summary").click();
      await page.locator("[data-grade='1']").click();
    }
  }
  const ids = [];
  for (const code of ["A", "B"]) {
    await page.locator("[data-paper=" + code + "]").click();
    ids.push(
      ...(await page.evaluate(() => {
        const questions = attempt.paper;
        if (questions.length !== 40) throw Error("paper");
        questions.forEach((q, i) => {
          const opts = [...main.querySelectorAll("[data-option]")];
          opts
            .find((b) =>
              i === 0 ? b.textContent !== q.answer : b.textContent === q.answer,
            )
            .click();
          if (
            main.querySelector("[role=status]") ||
            main.innerText.includes(" correct") ||
            main.innerText.includes(q.reason)
          )
            throw Error("revealed " + i);
          main.querySelector("#advance").click();
        });
        if (!main.innerText.includes("39 correct out of 40"))
          throw Error("score");
        main.querySelector("[data-paper=reset]").click();
        return questions.map((q) => q.id);
      })),
    );
  }
  ok(new Set(ids).size === 80, "overlap");
  await page.reload();
  ok(
    await page.evaluate(
      () =>
        savedErrors().length === 2 &&
        state.plan[7] &&
        state.plan[37] &&
        state.due[1] > Date.now(),
    ),
    "saved progress",
  );
  await page.locator("[data-paper=saved]").click();
  await page.evaluate(() => {
    main
      .querySelectorAll("[data-option]")
      [attempt.paper[0].options.indexOf(attempt.paper[0].answer)].click();
    if (savedErrors().length !== 1) throw Error("retry");
  });
  await go("dashboard");
  const download = page.waitForEvent("download");
  await page.locator("#backup").click();
  const path = await (await download).path();
  await page.evaluate(() => {
    window.confirm = () => true;
    state.plan = {};
    state.results = {};
    state.due = {};
    save();
  });
  const reload = page.waitForEvent("load");
  await page.locator("#restore").setInputFiles(path);
  await reload;
  ok(
    await page.evaluate(
      () =>
        savedErrors().length === 1 &&
        state.plan[7] &&
        state.plan[37] &&
        state.due[1] > Date.now(),
    ),
    "restored progress",
  );
  return "Hub tests passed";
}
