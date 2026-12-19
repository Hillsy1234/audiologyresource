let attempt = null;
function exam() {
  if (!attempt)
    return (
      title(
        "Knowledge checks",
        "500 single-best-answer questions. Practice gives immediate feedback. Mock papers use two different sets of 40 questions and reveal answers after submission. Reloading ends an unfinished paper.",
      ) +
      btn("hub", "Student & exam hub") +
      btn("stats", "Subject results") +
      panel(
        "Mock examinations",
        '<div class="flex"><button data-paper="A">Mock A · 40</button><button data-paper="B">Mock B · 40</button></div><p>Allow 40 minutes if useful. Each paper covers all 20 subjects. These are independent revision exercises without a pass mark.</p>',
      ) +
      heading("Practice") +
      '<div class="flex"><button class="primary" data-paper="0">20 questions · mixed</button><button data-paper="all">Full paper · 500</button>' +
      retrySaved() +
      "</div>" +
      heading("Study by module") +
      '<div class="grid">' +
      topics
        .map(
          ([t], i) =>
            '<button class="tile" data-paper="' +
            (i + 1) +
            '">' +
            tag("Module " + num(i + 1)) +
            "<strong>" +
            esc(t) +
            "</strong>25 questions</button>",
        )
        .join("") +
      "</div>"
    );
  const { paper, chosen } = attempt;
  const score = chosen.filter((a, i) => a === paper[i].answer).length;
  const pos = attempt.position;
  const q = paper[pos];
  if (!q) {
    const missed = paper.filter((q, i) => q.answer !== chosen[i]);
    return (
      title(
        "Review your paper",
        score +
          " correct out of " +
          paper.length +
          ". This is a revision score only.",
      ) +
      '<div class="flex">' +
      (missed.length
        ? '<button data-paper="retry">Retry missed questions</button>'
        : "") +
      '<button data-paper="reset">Choose another paper</button></div>' +
      subjectReport(paper, chosen) +
      (attempt.mock ? paper : missed)
        .map((q) =>
          panel(
            esc(q.prompt),
            "<p>Your choice · " +
              esc(chosen[paper.indexOf(q)]) +
              "</p><strong>Answer · " +
              esc(q.answer) +
              "</strong><p>" +
              esc(q.reason) +
              "</p>" +
              mod(q.module),
          ),
        )
        .join("")
    );
  }
  const pick = chosen[pos];
  return (
    '<div class="reader">' +
    tag(
      "Question " +
        (pos + 1) +
        " of " +
        paper.length +
        (attempt.mock ? " · Mock " + attempt.mock : " · " + score + " correct"),
    ) +
    title(esc(topics[q.module - 1][0])) +
    '<button data-paper="reset">End paper</button>' +
    '<section class="panel"><h2>' +
    esc(q.prompt) +
    "</h2>" +
    q.options
      .map(
        (o, j) =>
          '<button class="item option" data-option="' +
          j +
          '" ' +
          (pick ? "disabled" : "") +
          ">" +
          (pick === o ? "Your choice · " : "") +
          esc(o) +
          "</button>",
      )
      .join("") +
    (pick && attempt.mock
      ? '<button class="primary" id="advance">' +
        (pos === paper.length - 1 ? "Submit mock paper" : "Next question →") +
        "</button>"
      : pick
        ? '<div role="status" class="notice"><strong>' +
          (pick === q.answer ? "Correct" : "Answer · " + esc(q.answer)) +
          "</strong><p>" +
          esc(q.reason) +
          '</p></div><div class="row">' +
          btn("m" + q.module, "Review lesson") +
          '<button class="primary" id="advance">' +
          (pos === paper.length - 1 ? "See results" : "Next question →") +
          "</button></div>"
        : "") +
    "</section></div>"
  );
}
function mix(arr) {
  for (let j = arr.length - 1; j > 0; j--) {
    const i = Math.floor(Math.random() * (j + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
document.querySelector("main").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || route() !== "exam") return;
  const p = b.dataset.paper;
  if (p === "reset") {
    if (
      attempt.position < attempt.paper.length &&
      attempt.chosen.length &&
      !confirm("End this paper and discard the current answers?")
    )
      return;
    attempt = null;
  } else if (p) {
    const mock = ["A", "B"].includes(p) ? p : null;
    const group = (n) => examBank.filter((q) => q.module === n);
    const paper = mock
      ? topics.flatMap((_, i) => {
          const bank = group(i + 1),
            k = mock === "A" ? 0 : 1;
          return [bank[(i * 3 + k) % 10], bank[10 + ((i * 7 + k) % 15)]];
        })
      : p === "saved"
        ? savedErrors()
        : p === "retry"
          ? attempt.paper.filter((q, i) => q.answer !== attempt.chosen[i])
          : p === "all"
            ? [...examBank]
            : p === "0"
              ? topics.map((_, i) => mix(group(i + 1))[0])
              : group(Number(p));
    attempt = {
      mock,
      paper: mix(paper).map((q) => ({ ...q, options: mix([...q.options]) })),
      chosen: [],
      position: 0,
    };
  } else if (b.dataset.option !== undefined) {
    attempt.chosen[attempt.position] =
      attempt.paper[attempt.position].options[+b.dataset.option];
    if (!attempt.mock) {
      storeAnswer(attempt.position);
      save();
    }
  } else if (b.id === "advance") {
    attempt.position++;
    if (attempt.position === attempt.paper.length) {
      if (attempt.mock) attempt.paper.forEach((_, i) => storeAnswer(i));
      recordQuiz();
    }
  } else return;
  render(b.dataset.option === undefined);
  if (b.dataset.option !== undefined)
    $("#advance").focus({ preventScroll: true });
});
function practiceLibrary(n) {
  return (
    title(
      "BSA Practice Guidance",
      "21 documents from the British Society of Audiology index, checked 19 December 2026. The years are index entries. Check the publisher for amendments before applying guidance.",
    ) +
    refs("practiceIndex") +
    btn("bsa", "Recommended procedures") +
    (practiceDocs[n - 1] ? btn("practice", "All guidance") : "") +
    practiceDocs
      .map(([t, y, u], i) =>
        practiceDocs[n - 1] && n !== i + 1
          ? ""
          : fold(
              y + " · " + esc(t),
              "<p>" +
                readingTasks[i][1] +
                "</p>" +
                ext(u, "Read BSA guidance") +
                readingUpdate(u) +
                mod(readingTasks[i][0]),
              n === i + 1,
            ),
      )
      .join("")
  );
}
function pathways(n) {
  return (
    title(
      "Practice pathways",
      "Use these reading guides alongside local procedures and professional supervision. The referral examples are for England.",
    ) +
    (fieldGuides[n - 1] ? btn("pathways", "All pathways") : "") +
    fieldGuides
      .map(([t, d, e, q, s, m], i) =>
        fieldGuides[n - 1] && n !== i + 1
          ? ""
          : fold(
              t,
              "<p>" +
                esc(d) +
                "</p><p>" +
                esc(e) +
                "</p><strong>Discuss</strong><p>" +
                esc(q) +
                "</p>" +
                refs(s) +
                mod(m),
              n === i + 1,
            ),
      )
      .join("")
  );
}
