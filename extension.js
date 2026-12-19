const examBank = additions.flatMap((group, i) =>
  group.map(([answer, reason, prompt], j) => {
    const options = [0, 1, 4, 7].map((d) => group[(j + d) % 10][0]);
    const swap = (i * 7 + j * 3 + Math.floor(j / 3)) % 4;
    [options[0], options[swap]] = [options[swap], options[0]];
    return { prompt, answer, reason, options, module: i + 1 };
  }),
);
let attempt = null;
function exam() {
  if (!attempt)
    return (
      title(
        "Knowledge checks",
        "200 single-best-answer questions. Choose a ten-question module or a mixed paper. Answers and explanations follow each choice. Leaving a paper pauses it until you reload.",
      ) +
      '<div class="flex"><button class="primary" data-paper="0">20 questions · mixed</button><button data-paper="all">Full paper · 200</button></div>' +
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
            "</strong>10 questions</button>",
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
      missed
        .map((q) =>
          panel(
            q.prompt,
            "<strong>" +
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
        " · " +
        score +
        " correct",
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
    (pick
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
    const paper =
      p === "retry"
        ? attempt.paper.filter((q, i) => q.answer !== attempt.chosen[i])
        : p === "all"
          ? [...examBank]
          : p === "0"
            ? topics.map(
                (_, i) => examBank[10 * i + Math.floor(Math.random() * 10)],
              )
            : examBank.filter((q) => q.module === Number(p));
    attempt = {
      paper: mix(paper).map((q) => ({ ...q, options: mix([...q.options]) })),
      chosen: [],
      position: 0,
    };
  } else if (b.dataset.option !== undefined) {
    attempt.chosen[attempt.position] =
      attempt.paper[attempt.position].options[+b.dataset.option];
  } else if (b.id === "advance") {
    attempt.position++;
    if (attempt.position === attempt.paper.length) recordQuiz();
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
