const paths = [
  [
    "First-year student",
    "Build your vocabulary",
    [1, 2, 3, 4],
    14,
    "Sketch how sound reaches the cochlea. Explain the diagram without technical language.",
  ],
  [
    "Second-year student",
    "Link observations to test conditions",
    [5, 6, 7, 8, 9],
    4,
    "Compare a fictional history and test record. Identify what you would check before interpreting either.",
  ],
  [
    "Final-year student",
    "Communicate clinical reasoning",
    [10, 11, 15, 18],
    16,
    "Present a case in two minutes, separating findings, uncertainty and the proposed handover.",
  ],
  [
    "Placement preparation",
    "Plan supervised practice",
    [1, 5, 6, 19],
    1,
    "Agree a learning objective and a stopping point with your supervisor. Ask for one specific observation.",
  ],
  [
    "Newly qualified audiologist",
    "Follow the whole care pathway",
    [9, 10, 11, 17, 20],
    6,
    "Use an anonymised review to explain what changed for the person and what needs follow-up.",
  ],
  [
    "Hearing aid dispenser",
    "Connect technology, consent and aftercare",
    [1, 10, 11, 12, 19],
    13,
    "Compare two written offers. Explain fees, choices and how to raise a concern.",
  ],
  [
    "Clinical scientist trainee",
    "Evaluate specialist evidence",
    [3, 14, 15, 16, 20],
    22,
    "Describe an artefact that could affect a result. Identify the control and the limits of your interpretation.",
  ],
  [
    "Practice educator",
    "Give useful feedback",
    [1, 5, 19, 20],
    25,
    "Observe an explanation and agree a measurable improvement. Set a review date with the learner.",
  ],
];
const routes5 = [
  [
    "Sudden hearing change",
    18,
    14,
    7,
    "ng98 loss tinnitusNHS",
    "What onset details and handover arrangements should be documented?",
  ],
  [
    "One-sided or asymmetric hearing loss",
    4,
    14,
    3,
    "ng98 loss",
    "What limits ear-specific interpretation of the record?",
  ],
  [
    "Tinnitus",
    13,
    6,
    7,
    "ng155 tinnitusNHS",
    "Which associated symptoms change the urgency described by the source?",
  ],
  [
    "Dizziness and balance",
    16,
    15,
    23,
    "balance vestibular",
    "How would you describe timing and triggers without assuming a cause?",
  ],
  [
    "Children’s hearing concerns",
    14,
    3,
    8,
    "screen ng233 child",
    "What is known about each ear and who owns the follow-up?",
  ],
  [
    "Hearing aid difficulties",
    11,
    0,
    6,
    "rem ng98 aids",
    "How would you separate a device check from the person’s account of benefit?",
  ],
  [
    "Ear discomfort or discharge",
    6,
    9,
    2,
    "loss ng98",
    "Where would you check precautions and local escalation arrangements?",
  ],
  [
    "Safeguarding",
    19,
    null,
    11,
    "safeguarding adultcare childlaw",
    "Which observations and immediate actions belong in a factual handover?",
  ],
  [
    "Consent and capacity",
    19,
    null,
    10,
    "capacity capacitylaw conduct",
    "Which communication adjustments could support the person’s decision?",
  ],
  [
    "Implant referral",
    10,
    14,
    18,
    "ta566 ng98",
    "How would you explain the purpose and limits of specialist assessment?",
  ],
];
function studentPage() {
  return (
    title(
      "Student pathway",
      "Choose a suggested route for your role. Follow your programme and supervisor’s requirements for practice.",
    ) +
    btn("placement", "Placement preparation") +
    paths
      .map(([t, d, ids, o, task]) =>
        fold(
          t +
            " · " +
            ids.filter((i) => state.read.includes(i)).length +
            "/" +
            ids.length +
            " read",
          heading(d) +
            ids.map(mod).join("") +
            panel("Discuss in supervision", esc(task)) +
            '<div class="flex">' +
            btn("osce-" + o, "Practise · " + stations[o - 1][1]) +
            btn("cpd", "Record a reflection") +
            "</div>",
        ),
      )
      .join("")
  );
}
function routePage(n) {
  const intro = title(
    "Clinical Route Finder",
    "Choose a topic to study using fictional cases. This guide cannot assess symptoms or decide urgency. For live concerns follow your local urgent or emergency pathway.",
  );
  if (!routes5[n - 1])
    return (
      intro +
      routes5
        .map(([name, m], i) =>
          item("routes-" + (i + 1), name, topics[m - 1][0], num(i + 1)),
        )
        .join("")
    );
  const [name, m, p, o, keys, prompt] = routes5[n - 1];
  return (
    intro +
    btn("routes", "All topics") +
    heading(name) +
    panel("In supervision", esc(prompt)) +
    mod(m) +
    (p === null ? "" : heading("Related BSA reading") + proc(p)) +
    heading("Practice and documentation") +
    item("osce-" + o, stations[o - 1][1], "OSCE station") +
    item("cases-" + m, "Discuss a fictional case", topics[m - 1][0]) +
    item(
      "standards",
      "Professional standards",
      "Review scope, conduct and supervision",
    ) +
    item("templates", "Printable tools", "Plan your record or handover") +
    heading("Check the original sources") +
    refs(keys)
  );
}
const levels = ["Not rated", "Revisit", "Building confidence", "Confident"];
function rating(n) {
  return (
    '<label class="rating">How confident do you feel? <select data-confidence="' +
    n +
    '">' +
    levels
      .map(
        (v, i) =>
          '<option value="' +
          i +
          '" ' +
          (i === (state.ratings[n] || 0) ? "selected" : "") +
          ">" +
          v +
          "</option>",
      )
      .join("") +
    "</select></label>"
  );
}
function dashboard() {
  const rated = topics
    .map((_, i) => i + 1)
    .filter((n) => state.ratings[n] === 1);
  return (
    title(
      "My learning",
      "Your study record is saved on this browser. Self-ratings and practice scores do not certify clinical competence.",
    ) +
    progress() +
    specialistSummary() +
    heading("Your study record") +
    '<div class="grid">' +
    tile(
      "m" + state.last,
      "Continue learning",
      topics[state.last - 1][0],
      "book",
    ) +
    tile(
      "revision",
      state.revise.length + " saved cards",
      "Review flagged flashcards",
      "card",
    ) +
    tile(
      "saved",
      state.saved.length + " bookmarks",
      "Modules and BSA procedures",
      "star",
    ) +
    tile(
      "osce",
      Object.keys(state.stations).length + " of 25 stations",
      "Stations attempted",
      "list",
    ) +
    tile("cpd", state.log.length + " reflections", "Open CPD Log", "pen") +
    tile(
      "exam",
      state.history.length + " recent papers",
      "Up to 50 results saved",
      "check",
    ) +
    "</div>" +
    panel(
      "My next goal",
      '<form id="goal"><label>What will you practise? Keep patient details out.<input class="field" maxlength="240" name="goal" value="' +
        esc(state.goal) +
        '"></label><button>Save goal</button> <output role="status"></output></form>',
    ) +
    heading("Revisit next") +
    (rated.map(mod).join("") ||
      "<p>Choose Revisit on a lesson to add it here.</p>") +
    fold(
      "Confidence across 20 modules",
      topics
        .map(
          ([name], i) =>
            '<div class="item"><div class="grow">' +
            btn("m" + (i + 1), esc(name)) +
            rating(i + 1) +
            "</div></div>",
        )
        .join(""),
    ) +
    fold(
      "Knowledge check history",
      state.history
        .map(
          ([date, score, total, name]) =>
            "<p>" +
            esc(date) +
            " · " +
            esc(name) +
            " · " +
            score +
            " / " +
            total +
            "</p>",
        )
        .join("") || "Complete a paper to see your scores.",
    ) +
    fold(
      "OSCE practice",
      Object.entries(state.stations)
        .map(([id, count]) =>
          item(
            "osce-" + id,
            stations[id - 1][1],
            count + " of 4 points observed on last attempt",
          ),
        )
        .join("") || "Tick a station checklist to record your practice.",
    ) +
    panel(
      "Backup and restore",
      '<p>Includes CPD notes and goals in an unencrypted file. Keep it private. Restoring replaces the learning record on this browser.</p><button id="backup">Download backup</button><label class="rating">Restore a backup<input class="field" type="file" id="restore" accept=".json"></label>',
    )
  );
}
function downloads() {
  return (
    title(
      "Downloadable resources",
      "Free printable study packs · December 2026 edition. Follow current source guidance and supervision.",
    ) +
    [
      [
        "anatomy-atlas",
        "Anatomy atlas",
        "Ten labelled diagrams with explanations and reflection prompts.",
        "anatomy",
      ],
      [
        "osce-workbook",
        "OSCE workbook",
        "25 fictional stations with checklists and worked discussion.",
        "osce",
      ],
    ]
      .map(([slug, name, d, r]) =>
        panel(
          name,
          "<p>" +
            d +
            '</p><div class="flex"><a class="btn" download href="/downloads/' +
            slug +
            '.pdf">Download ' +
            name +
            " (PDF)</a>" +
            btn(r, "Read online") +
            "</div>",
        ),
      )
      .join("") +
    btn("templates", "More printable tools")
  );
}
function confidenceSave(target) {
  const id = target.dataset.confidence;
  if (id) {
    state.ratings[id] = +target.value;
    save();
    if (route() === "dashboard") {
      render();
      const el = $('[data-confidence="' + id + '"]');
      el.closest("details").open = true;
      el.focus({ preventScroll: true });
    }
  }
}
function recordQuiz() {
  const { paper, chosen } = attempt;
  const label =
    paper.length === 10 && paper.every((q) => q.module === paper[0].module)
      ? topics[paper[0].module - 1][0]
      : "Mixed or retry";
  state.history.unshift([
    new Date().toLocaleDateString("en-GB"),
    chosen.filter((a, i) => a === paper[i].answer).length,
    paper.length,
    label,
  ]);
  state.history.length = Math.min(50, state.history.length);
  save();
}
function revisionPage() {
  return (
    title(
      "Saved flashcards",
      "Reveal each answer, then remove the card when you feel ready.",
    ) +
    btn("cards", "Open flashcards") +
    (state.revise
      .map((i) =>
        fold(
          esc(deck[i][0]),
          "<p>" +
            esc(deck[i][1]) +
            '</p><button data-revise="' +
            i +
            '">Remove from revision</button>',
        ),
      )
      .join("") || "<p>Choose Save for revision on any flashcard to begin.</p>")
  );
}
function downloadFile(name, value, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([value], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
async function restore(file) {
  if (!file) return;
  try {
    if (file.size > 10000000) throw Error();
    const { version, record: r } = JSON.parse(await file.text());
    const str = (v) => typeof v === "string" && v.length <= 4000;
    const index = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
    const dict = (value, size, max) =>
      value &&
      Object.getPrototypeOf(value) === Object.prototype &&
      Object.entries(value).every(
        ([k, v]) => String(+k) === k && index(+k, 1, size) && index(v, 0, max),
      );
    if (version === "audiology-5")
      Object.assign(r, {
        special: {},
        flagged: {},
        answers: {},
        prep: {},
        observed: {},
      });
    if (
      !["audiology-5", "audiology-7"].includes(version) ||
      !dict(r.special, 20, 1) ||
      !dict(r.flagged, 20, 1) ||
      !dict(r.prep, 15, 1) ||
      !dict(r.answers, 20, 2) ||
      !dict(r.observed, 25, 15) ||
      [r.special, r.flagged, r.prep, r.answers].some((o) =>
        Object.values(o).includes(0),
      ) ||
      !Object.entries(r.observed).every(
        ([k, v]) => r.stations[k] === v.toString(2).replaceAll("0", "").length,
      ) ||
      !str(r.goal) ||
      !index(r.last, 1, 20) ||
      typeof r.dark !== "boolean" ||
      !dict(r.ratings, 20, 3) ||
      !dict(r.stations, 25, 4) ||
      ![r.read, r.saved, r.log, r.history, r.revise].every(Array.isArray) ||
      !r.read.every((i) => index(i, 1, 20)) ||
      !r.saved.every(
        (s) => str(s) && /^(m([1-9]|1[0-9]|20)|p([0-9]|1[0-7]))$/.test(s),
      ) ||
      !r.log.every(
        (row) =>
          Array.isArray(row) &&
          [5, cpdFields.length].includes(row.length) &&
          row.every(str) &&
          /^\d{4}-\d\d-\d\d$/.test(row[0]),
      ) ||
      !r.revise.every((i) => index(i, 0, 499)) ||
      !r.history.every(
        (row) =>
          Array.isArray(row) &&
          str(row[0]) &&
          index(row[2], 1, 200) &&
          index(row[1], 0, row[2]) &&
          str(row[3]),
      )
    )
      throw Error();
    if (
      !confirm("Replace all saved progress and CPD entries with this backup?")
    )
      return;
    const next = Object.fromEntries(
      [
        "goal",
        "history",
        "ratings",
        "stations",
        "special",
        "flagged",
        "answers",
        "prep",
        "observed",
        "read",
        "saved",
        "revise",
        "dark",
        "last",
        "log",
      ].map((k) => [k, r[k]]),
    );
    localStorage.setItem(key, JSON.stringify(next));
    location.reload();
  } catch {
    alert(
      "Could not restore this file. Check the backup and available browser storage. Your existing entries are unchanged.",
    );
  }
}
const cpdFields = [
  "Activity date",
  "Learning activity",
  "What did you learn?",
  "How could this benefit service users?",
  "Next action or review date",
  "Type of learning",
  "Learning objective",
  "Peer discussion or supervision",
  "Evidence reference",
  "Impact on practice",
  "HCPC standards",
];
const standards5 = [
  "Keeping records",
  "Relevant mix of activities",
  "Quality of practice",
  "Benefit to service users",
  "Profile and evidence",
];
let editIndex = -1,
  year = "";
function annual() {
  return state.log
    .map((r, i) => [r, i])
    .filter(([r]) => !year || r[0].startsWith(year));
}
function reportText() {
  return annual()
    .map(([r]) =>
      cpdFields
        .map((k, i) => (r[i] ? k + " — " + r[i] : ""))
        .filter(Boolean)
        .join("\n"),
    )
    .join("\n\n");
}
function portfolio() {
  const entries = annual(),
    row = state.log[editIndex] || [];
  const years = [...new Set(state.log.map((r) => r[0].slice(0, 4)))]
    .sort()
    .reverse();
  const types = [...new Set(entries.map(([r]) => r[5]).filter(Boolean))];
  return (
    title(
      "CPD & reflection",
      "Keep anonymous notes only. Anyone using this browser profile can read them. Use evidence references instead of personal records.",
    ) +
    '<div class="no-print">' +
    refs("cpd") +
    '<form class="panel" id="log"><h2>' +
    (row.length ? "Edit reflection" : "New reflection") +
    "</h2><p>Complete the first five fields. Further detail and standards mapping are optional.</p>" +
    cpdFields
      .slice(0, 10)
      .map(
        (k, i) =>
          "<label>" +
          k +
          (i === 0
            ? '<input class="field" name="date" type="date" required value="' +
              esc(row[0] || "") +
              '">'
            : i === 5
              ? '<input class="field" name="type" maxlength="120" placeholder="Workshop, self-study, supervision…" value="' +
                esc(row[i] || "") +
                '">'
              : '<textarea name="a' +
                i +
                '" maxlength="2500" ' +
                (i < 5 ? "required" : "") +
                ">" +
                esc(row[i] || "") +
                "</textarea>") +
          "</label>",
      )
      .join("") +
    "<fieldset><legend>HCPC CPD standards · reflection prompts</legend>" +
    standards5
      .map(
        (s, i) =>
          '<label><input type="checkbox" name="standard" value="' +
          (i + 1) +
          '" ' +
          ((row[10] || "").split(", ").includes(String(i + 1))
            ? "checked"
            : "") +
          "> " +
          (i + 1) +
          " · " +
          s +
          "</label>",
      )
      .join("") +
    '</fieldset><p>These links help organise your evidence. They do not assess compliance or submit a profile.</p><button class="primary">' +
    (row.length ? "Update reflection" : "Save reflection") +
    "</button>" +
    (row.length
      ? ' <button type="button" data-edit="-1">Cancel</button>'
      : "") +
    "</form></div>" +
    heading("Saved reflections · " + entries.length) +
    '<label class="no-print">Annual summary<select id="year"><option value="">All years</option>' +
    years
      .map(
        (v) =>
          "<option " + (v === year ? "selected" : "") + ">" + v + "</option>",
      )
      .join("") +
    "</select></label>" +
    "<p>" +
    esc(year || "All years") +
    " · " +
    types.length +
    " learning types" +
    (types.length ? " · " + types.map(esc).join(", ") : "") +
    "</p>" +
    (entries.length
      ? '<div class="flex actions"><button id="export">Export as text</button><button id="print">Print / Save as PDF</button></div>'
      : "") +
    entries
      .map(([r, i]) =>
        panel(
          esc(r[1]),
          '<p class="saved">' +
            cpdFields
              .map((k, j) =>
                j !== 1 && r[j]
                  ? "<strong>" + k + "</strong>\n" + esc(r[j])
                  : "",
              )
              .filter(Boolean)
              .join("\n\n") +
            '</p><div class="flex"><button data-edit="' +
            i +
            '">Edit</button><button data-delete="' +
            i +
            '">Delete</button></div>',
        ),
      )
      .join("")
  );
}
function sourceWatch() {
  return (
    title(
      "Source monitor",
      "Automated checks compare page text or PDF files. A difference can be a website edit. Only editorial review can establish a change in guidance.",
    ) +
    '<div id="watch" role="status">Loading the latest checks…</div>' +
    btn("checks", "Editorial follow-up") +
    btn("sources", "Source library")
  );
}
async function loadWatch() {
  const dest = $("#watch");
  try {
    let res = await fetch("/.netlify/functions/source-status");
    if (!res.ok) throw Error();
    const data = await res.json();
    const pending = data.filter(
      (r) => r.review || ["unresolved", "changed"].includes(r.status),
    );
    const stale = data.filter(
      (r) => Date.now() - Date.parse(r.checked) > 36 * 3600000,
    );
    const line = (r) =>
      '<div class="item"><div>' +
      ext(r.url, r.title) +
      "<br>" +
      esc(r.label) +
      " · " +
      esc(r.status) +
      (r.review ? " · Editorial follow-up needed" : "") +
      "<br><small>" +
      esc(new Date(r.checked).toUTCString()) +
      "</small></div></div>";
    dest.innerHTML =
      panel(
        "Daily coverage",
        "<p>" +
          data.filter((r) => r.scheduled).length +
          " of " +
          data.length +
          " links checked by the scheduled service. Initial checks fill gaps during the first 24 hours. " +
          stale.length +
          " checks over 36 hours old.</p>",
      ) +
      heading("Needs review · " + pending.length) +
      pending.map(line).join("") +
      fold("All checks", data.map(line).join(""));
  } catch {
    dest.textContent =
      "Live monitoring is unavailable. Check the original publishers and dated review notes.";
  }
}
