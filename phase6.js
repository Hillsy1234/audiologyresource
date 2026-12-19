function readingUpdate(url) {
  const row = decemberChecks.find((r) => r[1] === url);
  return row
    ? '<div class="notice"><strong>' +
        (row[3] ? "Follow-up needed" : "Reading note") +
        "</strong><p>" +
        esc(row[2]) +
        "</p>" +
        (row[4] ? ext(row[4], "Read linked PDF") : "") +
        "</div>"
    : "";
}
function procedureExtra(i, url) {
  const [version, due, prep, pitfall, q, a] = procedureStudy[i];
  return (
    panel(
      "Edition and review",
      "<p>" +
        version +
        " · Review " +
        due +
        "</p>" +
        (i >= 11
          ? '<p class="notice">The printed review date has passed. BSA still lists this procedure as current while under review. Check the latest listing before use.</p>'
          : "") +
        readingUpdate(url),
    ) +
    panel(
      "Preparation and interpretation",
      "<p>" +
        prep +
        "</p><p>" +
        pitfall +
        "</p>" +
        fold("Viva · " + q, "<p>" + a + "</p>"),
    )
  );
}
function chapterLink(i, mode = "specialist") {
  const [t, , , scenario] = chapters[i];
  return item(
    mode + "-" + (i + 1),
    esc(mode === "theory" ? principles[i][0] : t),
    (mode === "specialist" && state.special[i + 1] ? "Read · " : "") +
      esc(mode === "theory" ? scenario : principles[i][0]),
    num(i + 1),
  );
}
function phaseMatches(match) {
  return (
    chapters
      .map((r, i) =>
        match([...r, ...principles[i]].join(" "))
          ? chapterLink(i) + chapterLink(i, "theory")
          : "",
      )
      .join("") +
    bodies
      .map((r, i) =>
        match(r.join(" "))
          ? item(
              "bodies-" + (i + 1),
              esc(r[0]),
              "Professional bodies and guidance",
            )
          : "",
      )
      .join("")
  );
}
function phaseView(mode, n) {
  const i = n - 1;
  if (mode === "checks") {
    const rows = (pending) =>
      decemberChecks
        .filter((r) => r[3] === pending)
        .map(([name, url, note, , pdf]) =>
          fold(
            esc(name),
            "<p>" +
              esc(note) +
              "</p>" +
              ext(url, "Publisher") +
              (pdf ? " · " + ext(pdf, "Linked PDF") : ""),
          ),
        )
        .join("");
    return (
      title(
        "Source checks · 19 December 2026",
        "47 flagged pages checked against selected teaching points. A changed page does not establish a change to a recommendation. Independent clinical review remains pending.",
      ) +
      btn("watch-open", "Open checks and related lessons") +
      " " +
      btn("updates", "What’s changed") +
      panel(
        "17 editorial flags revisited",
        "<p>14 resolved. All 16 BSA documents remain on its current lists. BSA keeps listed documents current during review until a replacement is published. Two page and PDF dates still differ. ICO data minimisation guidance is also under review.</p>" +
          refs("bsa practiceIndex"),
      ) +
      panel(
        "Additional link checks",
        "<p>Section 20 matched the local baseline on repeat checks. The live monitor may still show an earlier difference. The BDA page responded on retry. RNID now links directly to its information and support directory.</p>" +
          refs("equality bda rnid"),
      ) +
      heading("Follow-up needed · 3") +
      rows(true) +
      heading("Current BSA procedures under review · 7") +
      "<p>These additional procedures are outside the original 47 checks. Dates below are the printed review dates.</p>" +
      procedureStudy
        .slice(11)
        .map((r, j) =>
          item(
            "p" + (j + 11),
            esc(procedures[j + 11][0]),
            "Review due " + r[1],
          ),
        )
        .join("") +
      heading("Teaching points checked · 44") +
      rows(false)
    );
  }
  if (mode === "bodies")
    return (
      title(
        "Professional bodies and guidance",
        "Choose an organisation by its role. Check the geographical scope and your own registration route before applying guidance.",
      ) +
      bodies
        .map(([name, role, task, keys], j) =>
          fold(
            esc(name),
            "<p>" +
              esc(role) +
              "</p><strong>Try this</strong><p>" +
              esc(task) +
              "</p>" +
              refs(keys),
            j === i,
          ),
        )
        .join("") +
      btn("standards", "Professional standards")
    );
  const theory = mode === "theory",
    label = theory ? "Theory into practice" : "Specialist modules";
  if (!chapters[i])
    return (
      title(
        label,
        theory
          ? "Start with a fictional case. Explain your first thought before revealing the reasoning, then consider how a different detail changes the answer."
          : "20 extension lessons for independent study and supervision. Core module progress is tracked separately.",
      ) +
      (theory ? "" : specialistSummary()) +
      chapters.map((_, j) => chapterLink(j, mode)).join("")
    );
  const [t, core, concept, situation, reason, task, keys, p, station] =
      chapters[i],
    [principle, question] = principles[i];
  return (
    '<div class="reader">' +
    title(
      esc(theory ? principle : t),
      esc(theory ? situation : concept),
      label + " · " + num(n),
    ) +
    btn(mode, "All " + label.toLowerCase()) +
    (theory
      ? panel(
          "Before you decide",
          "<p>" +
            esc(question) +
            "</p>" +
            fold(
              "Reveal the principle and reasoning",
              "<p>" + esc(concept) + "</p><p>" + esc(reason) + "</p>",
            ),
        )
      : panel("Fictional case", "<p>" + esc(situation) + "</p>") +
        panel("Clinical reasoning", "<p>" + esc(reason) + "</p>")) +
    panel("Recording exercise", "<p>" + esc(task) + "</p>") +
    (theory ? "" : specialistControls(n)) +
    heading("Continue learning") +
    chapterLink(i, theory ? "specialist" : "theory") +
    mod(core) +
    (p === null ? "" : proc(p)) +
    item("osce-" + station, "OSCE practice", esc(stations[station - 1][1])) +
    heading("Further reading") +
    refs(keys) +
    btn("checks", "Source review notes") +
    "</div>"
  );
}
