const hubViews = {
  hub: examHub,
  stats: () =>
    title(
      "Results by subject",
      "Latest practice answer or submitted mock answer for each question on this browser. Unanswered questions are excluded from accuracy.",
    ) +
    hubBack() +
    btn("exam", "Knowledge checks") +
    subjectReport(examBank),
  written: writtenPractice,
  maths: calculationPractice,
  spaced: reviewCards,
  "plan-7": () => studyPlan(7),
  "plan-30": () => studyPlan(30),
};
function hubBack() {
  return btn("hub", "Student & exam hub");
}
function examHub() {
  return (
    title(
      "Student & exam hub",
      "Choose a study session or follow a revision plan. Use fictional information only. These independent exercises do not assess fitness to practise.",
    ) +
    '<div class="flex">' +
    btn("plan-7", "7-day plan") +
    btn("plan-30", "30-day plan") +
    btn("stats", "Results by subject") +
    "</div>" +
    heading("Exam preparation") +
    '<div class="grid">' +
    [
      [
        "exam",
        "Knowledge checks & mocks",
        "500 questions · two 40-question papers",
        "check",
      ],
      [
        "written",
        "Written practice",
        "20 short answers and 25 extended responses with marking guides",
        "book",
      ],
      [
        "maths",
        "Calculations",
        "12 problems with units and worked answers",
        "check",
      ],
      [
        "spaced",
        "Spaced revision",
        "Rate recall across all 500 flashcards",
        "card",
      ],
      [
        "osce",
        "OSCE preparation",
        "50 stations with examiner checklists",
        "check",
      ],
      [
        "cases",
        "Case discussions",
        "150 fictional situations for reflection",
        "case",
      ],
    ]
      .map((r) => tile(...r))
      .join("") +
    "</div>" +
    heading("Placement and study resources") +
    [
      ["student", "Student pathway"],
      ["placement", "Ten placement circuits"],
      ["downloads", "Download the OSCE workbook"],
      ["dashboard", "Learning dashboard and backups"],
    ]
      .map((r) => item(...r))
      .join("")
  );
}
function savedErrors() {
  return examBank.filter((q) => state.results[q.id] === 1);
}
function retrySaved() {
  const n = savedErrors().length;
  return n
    ? `<button data-paper="saved">Retry saved mistakes · ${n}</button>`
    : "";
}
function storeAnswer(i) {
  const q = attempt.paper[i];
  state.results[q.id] = attempt.chosen[i] === q.answer ? 2 : 1;
}
function subjectReport(bank, answers) {
  const groups = topics.map(() => [0, 0]);
  bank.forEach((q, i) => {
    const score = answers
      ? answers[i] === q.answer
        ? 2
        : 1
      : state.results[q.id];
    if (score) {
      let g = groups[q.module - 1];
      g[1]++;
      if (score === 2) g[0]++;
    }
  });
  return (
    heading("Subject breakdown") +
    groups
      .map(([right, total], i) =>
        !total && answers
          ? ""
          : item(
              "m" + (i + 1),
              esc(topics[i][0]),
              total
                ? `${right} of ${total} correct · ${Math.round((100 * right) / total)}% · ${total - right} to review`
                : "No attempts yet",
            ),
      )
      .join("")
  );
}
function writtenPractice() {
  return (
    title(
      "Written practice",
      "Write offline before opening the model. Award one mark per distinct point, accepting equivalent wording. Compare safety concerns with a supervisor.",
    ) +
    hubBack() +
    heading("Short answers · 2 marks each") +
    topics
      .map(([t, term, def], i) => {
        const q = examBank[200 + i * 15];
        return panel(
          `${num(i + 1)} · ${esc(t)}`,
          `<p>${esc(q.prompt)} Name the concept and explain what it means in practice.</p>` +
            fold(
              "Model and marks",
              `<p>1 mark for ${esc(term)}. 1 mark for explaining the principle in your own words.</p><p>${esc(def)}</p>` +
                mod(i + 1),
            ),
        );
      })
      .join("") +
    heading("Extended responses · 5 marks each") +
    stations
      .slice(25)
      .map(([n, t, brief, cue, points, safety, example, keys], i) =>
        panel(
          `${num(i + 1)} · ${esc(t)}`,
          `<p>${esc(brief)} ${esc(cue)}</p><p>Write a response to the situation. Explain the actions you would take and the safety issue you would check.</p>` +
            fold(
              "Model response and marking guide",
              `<p>${esc(example)}</p><ol>${[...points, safety].map((x) => `<li>${esc(x)}</li>`).join("")}</ol>` +
                refs(keys) +
                btn("osce-" + (i + 26), "Practise aloud"),
            ),
        ),
      )
      .join("")
  );
}
const problems = [
  [
    "Signal 67 dB SPL and noise 59 dB SPL. Find the signal-to-noise ratio.",
    "dB",
    8,
    "Signal minus noise gives 67 − 59 = 8.",
  ],
  [
    "Speech 60 dB SPL and noise 65 dB SPL. Find the signal-to-noise ratio.",
    "dB",
    -5,
    "60 − 65 = −5. Noise exceeds speech.",
  ],
  [
    "Reliable thresholds for the same ear and frequency, with masking where indicated, are 45 dB HL by air and 20 dB HL by bone. Calculate the air–bone gap.",
    "dB",
    25,
    "Air minus bone gives 45 − 20 = 25.",
  ],
  [
    "Find the arithmetic mean of thresholds 25, 30, 40 and 45 dB HL.",
    "dB HL",
    35,
    "Sum the four thresholds and divide by four. 140 ÷ 4 = 35.",
  ],
  [
    "A listener identifies 17 of 20 words correctly. Find the score.",
    "%",
    85,
    "17 ÷ 20 × 100 = 85.",
  ],
  [
    "A score changes from 48% to 72%. Find the increase in percentage points.",
    "percentage points",
    24,
    "72 − 48 = 24 percentage points.",
  ],
  [
    "A measured output is 88 dB SPL for a 65 dB SPL input. Calculate gain.",
    "dB",
    23,
    "Output minus input gives 88 − 65 = 23.",
  ],
  [
    "A response is 76 dB SPL against a target of 82 dB SPL. Find measured minus target.",
    "dB",
    -6,
    "76 − 82 = −6. The response falls below target.",
  ],
  [
    "Aided gain is 32 dB and unaided gain is 11 dB under matched conditions. Find insertion gain.",
    "dB",
    21,
    "32 − 11 = 21.",
  ],
  [
    "An input rises 20 dB while output rises 10 dB. Find the first number in the compression ratio expressed as x to 1.",
    "ratio numerator",
    2,
    "Input change divided by output change gives 20 ÷ 10 = 2.",
  ],
  ["Convert a 2 kHz tone to hertz.", "Hz", 2000, "2 × 1,000 = 2,000."],
  [
    "What is the period of a 500 Hz tone in milliseconds?",
    "ms",
    2,
    "1,000 milliseconds divided by 500 cycles gives 2 milliseconds per cycle.",
  ],
];
function calculationPractice() {
  return (
    title(
      "Calculation practice",
      "Use the fictional numbers given. Enter a number without units. Arithmetic alone cannot determine diagnosis or device settings.",
    ) +
    hubBack() +
    problems
      .map(([question, unit], i) =>
        panel(
          "Problem " + (i + 1),
          `<form data-problem="${i}"><label>${question} Answer in ${unit}<input type="number" step="any" required></label><button>Check answer</button><p role="status"></p></form>`,
        ),
      )
      .join("")
  );
}
document.addEventListener("submit", (e) => {
  const f = e.target;
  if (!f.matches("[data-problem]")) return;
  e.preventDefault();
  const [, unit, key, explanation] = problems[f.dataset.problem];
  f.querySelector("p").textContent =
    (f.querySelector("input").valueAsNumber === key
      ? "Correct. "
      : "Check your working. ") +
    explanation +
    " Answer · " +
    key +
    " " +
    unit;
});
function reviewCards() {
  const now = Date.now(),
    ids = deck.map((_, i) => i + 1);
  const due = ids
    .filter((id) => state.due[id] <= now)
    .sort((a, b) => state.due[a] - state.due[b]);
  const fresh = ids.filter((id) => !state.due[id]);
  const id = due[0] || fresh[0];
  const intro =
    title(
      "Spaced revision",
      `${due.length} due · ${fresh.length} unseen. Due cards come first. Remembered cards return after 1, 3, 7, 14 and then 30 days. Again resets the interval to ten minutes.`,
    ) +
    hubBack() +
    btn("cards", "Browse all cards");
  if (!id)
    return (
      intro +
      panel(
        "Up to date",
        "Next review · " +
          new Date(Math.min(...Object.values(state.due))).toLocaleString(
            "en-GB",
          ),
      )
    );
  const [front, back, n] = deck[id - 1];
  return (
    intro +
    panel(
      esc(front),
      fold(
        "Reveal answer",
        `<p>${esc(back)}</p><div class="flex"><button data-grade="0" data-card-id="${id}">Again · 10 min</button><button data-grade="1" data-card-id="${id}">Remembered</button></div>`,
      ) + mod(n),
    )
  );
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-grade]");
  if (!b) return;
  const id = b.dataset.cardId;
  const level =
    b.dataset.grade === "0" ? 0 : Math.min(5, (state.levels11[id] || 0) + 1);
  state.levels11[id] = level;
  state.due[id] =
    Date.now() + (level ? [0, 1, 3, 7, 14, 30][level] * 86400000 : 600000);
  save();
  render(true);
});
function studyPlan(days) {
  const fast = days === 7,
    size = fast ? 4 : 1;
  const sessions = Array.from({ length: 20 / size }, (_, i) => [
    "Read and recall",
    topics
      .slice(i * size, i * size + size)
      .map(([t], j) => btn("m" + (i * size + j + 1), esc(t)))
      .join("") +
      btn(
        "written",
        `Short answers ${i * size + 1}${fast ? "–" + (i + 1) * size : ""}`,
      ) +
      btn("spaced", "Recall cards"),
  ]);
  if (!fast)
    for (const [route, task] of [
      ["maths", "Work through all 12 calculations"],
      ["cases", "Discuss three fictional cases"],
      ["placement", "Choose a five-station circuit"],
      ["written", "Mark two extended responses"],
      ["exam", "Complete Mock A"],
      ["stats", "Review your weakest subjects"],
      ["spaced", "Recall due cards"],
      ["osce", "Repeat the most difficult station"],
    ])
      sessions.push([task, btn(route, "Open activity")]);
  sessions.push(
    [
      fast ? "Practise calculations and take Mock A" : "Take Mock B",
      btn("maths", "Calculations") + btn("exam", "Choose mock paper"),
    ],
    [
      "Review errors and rehearse a station",
      btn("stats", "Subject results") +
        btn("exam", "Retry mistakes") +
        btn("osce", "Choose station"),
    ],
  );
  return (
    title(
      days + "-day revision plan",
      "Work at your own pace. Tick each day when finished. Each plan saves separately in this browser.",
    ) +
    hubBack() +
    sessions
      .map(([task, links], i) => {
        const key = i + (fast ? 1 : 8);
        return panel(
          `Day ${i + 1} · ${task}`,
          `<div class="flex">${links}</div><label><input type="checkbox" data-day="${key}" ${state.plan[key] ? "checked" : ""}> Day ${i + 1} complete</label>`,
        );
      })
      .join("")
  );
}
document.addEventListener("change", (e) => {
  const id = e.target.dataset.day;
  if (id) {
    state.plan[id] = Number(e.target.checked);
    save();
  }
});
