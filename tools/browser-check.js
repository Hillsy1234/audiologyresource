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
    if (id.startsWith("anatomy"))
      await page
        .locator(".diagram img")
        .evaluateAll((imgs) => Promise.all(imgs.map((i) => i.decode())));
  };
  await go("home");
  for (const route of [
    "home",
    "about",
    "updates",
    "sources",
    "terms",
    "checks",
  ]) {
    await go(route);
    for (const area of ["main", "footer"]) {
      const copy = (await page.locator(area).innerText()).replace(/\s+/g, " ");
      assert(
        copy.includes("Educational use only") &&
          copy.includes(
            "This resource supports audiology learning, revision and continuing professional development. Always refer to current professional guidance, manufacturer instructions, local procedures and your individual scope of practice. This resource does not replace clinical judgement or professional supervision.",
          ) &&
          !/clinical approval|independent peer review/i.test(copy),
        route + " disclaimer " + area,
      );
      if (route === "about" && area === "main")
        assert(
          copy.includes("Ray Hill is a Hearing Aid Dispenser"),
          "Professional credentials",
        );
    }
  }
  await go("home");
  const primary = page.locator("#primary a");
  assert(
    (await primary.allTextContents()).join("|") ===
      "Learning Resource|Flashcards|Glossary|CPD Log|About Us|Contact Us",
    "six headings",
  );
  for (const width of [320, 801, 1360]) {
    await page.setViewportSize({ width, height: 840 });
    for (const id of ["home", "cards", "glossary", "cpd", "about", "contact"]) {
      await page.locator('#primary a[href="#' + id + '"]').click();
      await page.locator('main[data-route="' + id + '"]').waitFor();
      assert(
        (await page
          .locator('#primary a.active[href="#' + id + '"]')
          .count()) === 1,
        id + " navigation",
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        id + " overflow " + width,
      );
    }
  }
  const form = page.locator("#enquiry");
  const send = form.locator("button");
  let posts = [];
  const mock = async (route) => {
    const req = route.request();
    if (req.method() !== "POST") return route.continue();
    posts.push(Object.fromEntries(new URLSearchParams(req.postData())));
    await route.fulfill({
      status: posts.length === 1 ? 503 : 200,
      body: "test",
    });
  };
  await page.route(base, mock);
  await send.click();
  assert(
    !posts.length && (await form.evaluate((f) => !f.checkValidity())),
    "empty submission blocked",
  );
  await form.locator("[name=name]").fill("Website QA");
  await form.locator("[name=email]").fill("qa@example.com");
  await form.locator("select").selectOption({ index: 1 });
  await form.locator("textarea").fill("Test & retry");
  await form.locator("[type=checkbox]").check();
  await send.click();
  await form.getByText(/confirm delivery/).waitFor();
  assert(
    (await form.locator("textarea").inputValue()) === "Test & retry",
    "retry retains message",
  );
  await send.click();
  await form.getByText(/Thank you/).waitFor();
  await page.unroute(base, mock);
  assert(
    posts.length === 2 &&
      posts[1]["form-name"] === "audiology-contact" &&
      posts[1]["bot-field"] === "" &&
      posts[1].message === "Test & retry" &&
      posts[1].contact_consent === "yes",
    "contact payload",
  );
  assert(
    await page.evaluate(
      () =>
        state.log.length === 0 &&
        !document.querySelector("#enquiry textarea").value,
    ),
    "CPD separation",
  );
  for (const width of [320, 1360]) {
    await page.setViewportSize({ width, height: 840 });
    const groups = page.locator("footer details");
    for (let i = 0; i < 3; i++) {
      const group = groups.nth(i);
      if (width === 320) await group.locator("summary").click();
      assert(
        (await group.locator("a").count()) === (i === 2 ? 9 : 6) &&
          (await group.locator("a").last().isVisible()),
        "footer group " + i,
      );
    }
    await page.locator('footer a[href="#terms"]').click();
    await page.locator('main[data-route="terms"]').waitFor();
    await page.locator('footer a[href="#privacy"]').click();
    await page.locator("#reset").waitFor();
    await page.locator('footer a[href="#contact-correction"]').click();
    await page.locator("#enquiry").waitFor();
    assert(
      (await page.locator("#enquiry select").inputValue()) ===
        "Report a correction",
      "correction topic",
    );
    await page.locator("#back-top").click();
    assert(
      await page.evaluate(
        () => scrollY === 0 && document.activeElement.matches(".brand"),
      ),
      "back to top",
    );
  }
  const sections = await page
    .locator("#nav a")
    .evaluateAll((links) => links.map((a) => a.hash.slice(1)));
  const routes = [
    ...sections,
    "stats",
    "maths",
    "written",
    "plan-7",
    "plan-30",
    "spaced",
    "watch-open",
    ...[
      ["visual", 14],
      ["osce", 50],
      ["placement", 10],
      ["practice", 21],
      ["pathways", 11],
      ["law", 11],
      ["specialist", 40],
      ["theory", 40],
      ["bodies", 17],
      ["routes", 10],
      ["anatomy", 10],
    ].flatMap(([prefix, size]) =>
      Array.from({ length: size }, (_, i) => prefix + "-" + (i + 1)),
    ),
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
      if (/^(practice|pathways)-/.test(id))
        assert((await page.locator("main details[open]").count()) === 1, id);
      if (id.startsWith("osce-")) {
        await page.locator("main summary").click();
        assert(
          (await page.locator("[data-point]").count()) === 4,
          "marking points",
        );
        await page.locator("[data-point]").first().check();
        assert(
          (await page.locator("#score").innerText()).includes("1 of 4"),
          "feedback",
        );
      }
      if (id.startsWith("anatomy"))
        assert(
          await page
            .locator(".diagram img")
            .evaluateAll(
              (es) =>
                es.length > 0 &&
                es.every((e) => e.complete && e.naturalWidth && e.alt),
            ),
          "diagrams",
        );
      if (/^p\d/.test(id))
        assert(
          (await page
            .locator("main summary")
            .filter({ hasText: "Viva" })
            .count()) === 1,
          id + " viva",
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
  await go("advanced");
  assert(
    (await page.locator('main a[href^="#specialist-"]').count()) === 20,
    "advanced index",
  );
  await go("specialist-40");
  await page.locator("[data-special]").click();
  await page.locator("[data-flag]").click();
  await page.locator('[data-answer="0"]').click();
  await go("review");
  assert(
    (await page
      .locator('main a[href="#specialist-40"]')
      .filter({ hasText: "Missed question" })
      .count()) === 1,
    "advanced revision",
  );
  await go("specialist-40");
  await page.locator('[data-answer="1"]').click();
  await go("placement-1");
  await page.locator("[data-prep]").first().check();
  await go("specialist-1");
  await page.locator("[data-special]").click();
  await page.locator("[data-flag]").click();
  await page.locator('[data-answer="0"]').click();
  assert(
    (await page.locator("#answer7").innerText()).includes("Revisit"),
    "feedback",
  );
  await go("review");
  assert(
    (await page
      .locator('main a[href="#specialist-1"]')
      .filter({ hasText: "Missed question" })
      .count()) === 1,
    "revision",
  );
  await go("specialist-1");
  await page.locator('[data-answer="1"]').click();
  assert(
    (await page.locator("#answer7").innerText()).includes("Correct"),
    "retry",
  );
  await go("osce-1");
  assert(
    (await page.locator("main").innerText()).includes("Previous attempt"),
    "practice feedback",
  );
  await go("watch-open");
  await page.locator("#refreshStatus:enabled").waitFor();
  assert(
    (await page.locator("#sourceResults details").count()) === 3,
    "open publisher checks",
  );
  await page.locator("#publisher").selectOption({ label: "BSA" });
  assert(
    (await page.locator("#sourceResults details").count()) === 2,
    "two BSA checks",
  );
  await page.locator("#sourceText").fill("OD104-98");
  assert(
    (await page.locator("#sourceResults details").count()) === 1,
    "document search",
  );
  await page.locator("#sourceResults summary").click();
  assert(
    (await page.locator('#sourceResults a[href$=".pdf"]').count()) === 1,
    "publisher PDF",
  );
  const report = page.waitForEvent("download");
  await page.locator("#exportSources").click();
  assert(
    (await report).suggestedFilename() === "audiology-source-review.csv",
    "filtered report",
  );
  await page.locator('#sourceResults a[href^="#practice-"]').click();
  await page.locator('main[data-route^="practice-"] details[open]').waitFor();
  await go("watch");
  await page.locator("#refreshStatus:enabled").waitFor();
  assert(
    (await page.locator("#sourceResults details").count()) === 135,
    "all monitored links",
  );
  assert(
    await page.evaluate(
      (ids) =>
        evidenceRows.every((r) => r.links.every(([id]) => ids.includes(id))),
      routes,
    ),
    "related learning routes",
  );
  await go("checks");
  assert(
    (await page.locator("main").innerText()).includes("Follow-up needed · 3"),
    "open checks",
  );
  assert(
    (await page.locator("main details").count()) === 47,
    "December checks",
  );
  await go("bodies");
  assert((await page.locator("main details").count()) === 17, "bodies");
  await go("sources");
  assert((await page.locator("main details").count()) === 24, "source checks");
  assert(
    (await page.locator("main details a[href^='https:']").count()) === 24,
    "source notes linked",
  );
  assert(
    (await page.locator("main a[href*='NBK531483']").count()) === 0,
    "archived link removed",
  );
  await go("pathways-4");
  assert(
    (await page.locator("main details").innerText()).includes("24 hours"),
    "referral timing",
  );
  await go("osce-3");
  assert(
    (await page.locator("main h1").innerText()).includes("not-masked"),
    "BSA terminology",
  );
  await go("law");
  assert((await page.locator("main details").count()) === 11, "law");
  await go("exam");
  const result = await page.evaluate(() => {
    document.querySelector('[data-paper="all"]').click();
    for (let j = 0; j < 500; j++) {
      let q = attempt.paper[j],
        opts = [...document.querySelectorAll("[data-option]")];
      if (opts.length !== 4 || new Set(q.options).size !== 4)
        throw Error("options " + j);
      opts
        .find((b) =>
          j === 0 ? b.textContent !== q.answer : b.textContent === q.answer,
        )
        .click();
      if (!document.querySelector("main [role=status]"))
        throw Error("feedback " + j);
      document.querySelector("#advance").click();
    }
    const t = document.querySelector("main").innerText;
    document.querySelector("[data-paper=retry]").click();
    return [t.slice(0, 150), attempt.paper.length];
  });
  assert(
    result[0].includes("499 correct") && result[1] === 1,
    "score and retry " + result,
  );
  await go("glossary");
  assert(
    (await page.locator("#termResults .item").count()) === 500,
    "term list",
  );
  await page.locator("#termModule").selectOption("7");
  assert(
    (await page.locator("#termResults .item").count()) === 25,
    "term filter",
  );
  await page.locator("#termQuery").fill("air bone gap");
  assert(
    (await page.locator("#termResults .item").count()) === 1,
    "term query",
  );
  await go("standards");
  assert((await page.locator("main details").count()) === 20, "standards");
  await go("cases-1");
  const seen = new Set();
  for (let i = 1; i <= 150; i++) {
    await page.locator("main details summary").click();
    seen.add(await page.locator("main .panel p").innerText());
    await page.getByText("Next case →", { exact: true }).click();
    await page.waitForFunction(
      (i) =>
        document.querySelector("main .row small")?.textContent ===
        i + " of 150",
      (i % 150) + 1,
    );
  }
  assert(seen.size === 150, "case loop");
  await go("cards");
  const count = await page.evaluate(() => {
    const items = new Set();
    for (let i = 0; i < 500; i++) {
      const front = document.querySelector("#flip").textContent;
      items.add(front);
      document.querySelector("#flip").click();
      if (document.querySelector("#flip").textContent === front)
        throw Error("flip");
      document.querySelector('[data-step="1"]').click();
    }
    return items.size;
  });
  assert(count === 500, "full deck");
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
    (await page.locator("#flip").innerText()).includes("not-masked"),
    "next",
  );
  await go("cpd");
  await page.locator("input[type=date]").fill("2026-12-16");
  for (let i = 0; i < 4; i++)
    await page
      .locator("#log textarea")
      .nth(i)
      .fill("Test <only> " + i);
  await page.locator("#log button.primary").click();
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
  await go("student");
  assert((await page.locator("main details").count()) === 8, "student routes");
  await go("dashboard");
  assert(
    await page.evaluate(
      () =>
        state.history.length === 1 &&
        state.history[0][1] === 499 &&
        Object.keys(state.stations).length === 50,
    ),
    "practice records",
  );
  await page.locator("#goal input").fill("Check masking");
  await page.locator("#goal button").click();
  await go("m7");
  await page.locator("[data-confidence]").selectOption("1");
  await go("cards-7");
  await page.locator("[data-revise]").click();
  await go("revision");
  assert((await page.locator("main details").count()) === 1, "saved revision");
  await go("cpd");
  await page.locator("[data-edit]").first().click();
  await page.locator("textarea").first().fill("Revised activity");
  await page.locator("fieldset input").first().check();
  await page.locator("#log button.primary").click();
  await page.locator("#year").selectOption("2026");
  assert(
    await page.evaluate(
      () => state.log[0][1] === "Revised activity" && state.log[0][10] === "1",
    ),
    "CPD update",
  );
  await go("dashboard");
  const backup = page.waitForEvent("download");
  await page.locator("#backup").click();
  const file = await (await backup).path();
  await page.locator("#goal input").fill("Temporary");
  await page.locator("#goal button").click();
  await page.evaluate(() => (window.confirm = () => true));
  const reloaded = page.waitForEvent("load");
  await page.locator("#restore").setInputFiles(file);
  await reloaded;
  await page.locator("#goal").waitFor();
  assert(
    await page.evaluate(
      () =>
        state.special[40] === 1 &&
        state.flagged[40] === 1 &&
        state.answers[40] === 2 &&
        state.special[1] === 1 &&
        state.flagged[1] === 1 &&
        state.prep[1] === 1 &&
        state.answers[1] === 2 &&
        state.observed[1] === 1 &&
        state.goal === "Check masking" &&
        state.log[0][1] === "Revised activity" &&
        state.ratings[7] === 1 &&
        state.revise.length === 1,
    ),
    "backup restored",
  );
  await go("cpd");
  await page.evaluate(() => (window.confirm = () => true));
  await page.locator("[data-delete]").click();
  await page.locator("#export").waitFor({ state: "detached" });
  await go("about");
  assert((await page.locator("main h1").innerText()) === "About Us", "about");
  assert(
    (await page.locator('main .reader a[href^="https://"]').count()) === 6,
    "project links",
  );
  await page.locator('main .reader a[href="#privacy"]').click();
  await page.locator("#reset").waitFor();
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
