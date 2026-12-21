const $ = (s) => document.querySelector(s);
const main = $("main");
const enquiry = $("#enquiry");
enquiry.remove();
const shapes = {
  home: "M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
  book: "M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6v15",
  search: "M17 17l5 5M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0",
  list: "M8 3h8v4H8zM7 5H4v17h16V5h-4M8 12h8M8 16h6",
  card: "M5 6h17v13H5zM2 15V3h16M9 11h9M9 15h5",
  star: "M6 3h12v18l-6-4-6 4z",
  folder: "M2 5h8l2 3h10v12H2zM2 11h20",
  next: "M4 12h16m-7-7 7 7-7 7",
  case: "M3 7h18v14H3zM8 7V3h8v4M3 12h18M9 12v2h6v-2",
  wave: "M2 12h4l3-9 5 18 3-9h5",
  path: "M2 5l7-2 6 3 7-2v15l-7 2-6-3-7 2zM9 3v15m6-12v15",
  pen: "M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4",
  moon: "M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
  check: "M3 12l6 6L21 5",
  info: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.5",
};
const icon = (k) =>
  '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  shapes[k] +
  '"/></svg>';
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const educationalDisclaimer = esc(
  $("#educational-disclaimer").textContent.trim().replace(/\s+/g, " "),
);
const groups = {
  Workspace: [
    ["home", "Start here", "home"],
    ["access", "Reading settings", "book"],
    ["dashboard", "My learning", "star"],
    ["review", "Revision plan", "check"],
    ["routes", "Clinical Route Finder", "path"],
    ["map", "Learning map", "path"],
    ["find", "Reference finder", "search"],
    ["saved", "Bookmarks", "star"],
  ],
  "Clinical learning": [
    ["visual", "Clinical interpretation", "wave"],
    ["modules", "Core modules", "book"],
    ["specialist", "Specialist modules", "book"],
    ["advanced", "Advanced modules", "book"],
    ["theory", "Theory into practice", "path"],
    ["easy", "Easy Read", "book"],
    ["deaf", "BSL and Deaf culture", "case"],
  ],
  "Guidance and standards": [
    ["bodies", "Professional bodies", "case"],
    ["anatomy", "Anatomy atlas", "wave"],
    ["law", "Legislation", "book"],
    ["bsa", "BSA procedures", "list"],
    ["practice", "BSA Practice Guidance", "folder"],
    ["pathways", "Practice pathways", "path"],
    ["standards", "Professional standards", "case"],
    ["quick", "Quick reference", "wave"],
    ["glossary", "Glossary", "book"],
  ],
  "Study tools": [
    ["osce", "OSCE preparation", "list"],
    ["student", "Student pathway", "path"],
    ["placement", "Placement preparation", "list"],
    ["hub", "Student & exam hub", "check"],
    ["exam", "Knowledge checks", "check"],
    ["cards", "Flashcards", "card"],
    ["cases", "Case discussions", "case"],
    ["templates", "Printable tools", "folder"],
    ["portfolio", "Professional portfolio", "folder"],
    ["supervision", "Supervision & goals", "pen"],
    ["cpd", "CPD & reflection", "pen"],
  ],
  Library: [
    ["downloads", "Downloads", "folder"],
    ["watch", "Find a reference", "check"],
    ["updates", "What’s changed", "list"],
    ["sources", "Source library", "folder"],
    ["about", "About Us", "info"],
    ["contact", "Contact Us", "info"],
    ["privacy", "Privacy Policy", "folder"],
    ["terms", "Terms of Service", "book"],
  ],
};
const pages = Object.values(groups).flat();
const key = "ultimate-audiology-v1";
let state = {
  development: [],
  profileDraft: ["", "", "", ""],
  results: {},
  due: {},
  levels11: {},
  plan: {},
  ratings: {},
  stations: {},
  special: {},
  flagged: {},
  answers: {},
  prep: {},
  observed: {},
  history: [],
  revise: [],
  goal: "",
  read: [],
  saved: [],
  log: [],
  dark: false,
  last: 1,
};
try {
  Object.assign(state, JSON.parse(localStorage.getItem(key) || "{}"));
} catch {}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
    return true;
  } catch {
    alert("Storage unavailable. Export your work before closing this tab.");
  }
}
function theme() {
  document.documentElement.classList.toggle("dark", state.dark);
  $("#theme").innerHTML = icon(state.dark ? "sun" : "moon");
}
theme();
$("#theme").onclick = () => {
  state.dark = !state.dark;
  theme();
  save();
};
$("#magnify").innerHTML = icon("search");
function menu(show) {
  $("aside").classList.toggle("open", show);
  $("#menu").setAttribute("aria-expanded", String(show));
  if (show) $("#nav summary").focus();
}
document.addEventListener("focusin", (e) => {
  if ($("aside").classList.contains("open") && !e.target.closest("aside,#menu"))
    menu(false);
});
$("#menu").onclick = () => menu(!$("aside").classList.contains("open"));
const num = (n) => String(n).padStart(2, "0");
const tag = (t) => '<span class="tag">' + t + "</span>";
const btn = (id, text) => '<a class="btn" href="#' + id + '">' + text + "</a>";
const heading = (t, more = "") =>
  '<div class="row heading"><h2>' + t + "</h2>" + more + "</div>";
const title = (t, desc = "", k = "Audiology • Learning resource") =>
  tag(k) + "<h1>" + t + '</h1><p class="lead">' + desc + "</p>";
const panel = (t, body) =>
  '<section class="panel"><h2>' + t + "</h2>" + body + "</section>";
const item = (id, t, d = "", b = "") =>
  '<a class="item" href="#' +
  id +
  '">' +
  (b ? '<span class="badge">' + b + "</span>" : "") +
  '<span class="grow"><strong>' +
  t +
  '</strong><span class="quiet">' +
  d +
  "</span></span>" +
  icon("next") +
  "</a>";
const tile = (id, t, d, k) =>
  '<a class="tile" href="#' +
  id +
  '"><div class="row"><span class="badge">' +
  icon(k) +
  "</span>" +
  icon("next") +
  "</div><div><h3>" +
  t +
  "</h3><p>" +
  d +
  "</p></div></a>";
const ext = (url, t) =>
  '<a target="_blank" rel="noopener noreferrer" href="' +
  esc(url) +
  '">' +
  esc(t) +
  " ↗</a>";
const refs = (keys) =>
  keys
    .split(" ")
    .map((k) => {
      const [org, t, url] = sources[k];
      return (
        '<div class="item"><div>' +
        tag(org) +
        "<br>" +
        ext(url, t) +
        "</div></div>"
      );
    })
    .join("");
const fold = (t, b, expanded = false) =>
  "<details" +
  (expanded ? " open" : "") +
  "><summary>" +
  t +
  "</summary>" +
  b +
  "</details>";
const mod = (n) =>
  item(
    "m" + n,
    topics[n - 1][0],
    topics[n - 1][1],
    state.read.includes(n) ? icon("check") : num(n),
  );
const proc = (i) =>
  item(
    "p" + i,
    esc(procedures[i][0]),
    "BSA listing · " + procedures[i][1],
    icon("list"),
  );
const tools = (i) =>
  '<div class="flex actions">' +
  btn("cards-" + i, "Revise this module") +
  btn("cases-" + i, "Discuss a case") +
  btn("cpd", "Reflect") +
  "</div>";
const bookmark = (id) =>
  '<button data-save="' +
  id +
  '">' +
  icon("star") +
  (state.saved.includes(id) ? "Remove bookmark" : "Bookmark") +
  "</button>";
const progress = () =>
  '<div class="panel progress"><strong>' +
  state.read.length +
  ' of 20 core modules read</strong><div class="track"><div style="width:' +
  state.read.length * 5 +
  '%"></div></div><a class="link" href="#map">View progress →</a></div>';
const stages = [
  [
    "Explore the profession",
    "Compare two professional roles and trace the path of sound in your own words.",
    [1, 2, 3, 4],
  ],
  [
    "Prepare for placement",
    "Practise accessible communication and describe the limits of each observation.",
    [5, 6, 7, 8],
  ],
  [
    "Connect findings to daily life",
    "Compare a measured outcome with the person’s listening priorities.",
    [9, 10, 11, 12],
  ],
  [
    "Build specialist awareness",
    "Find the appropriate procedure for the age group and question being studied.",
    [13, 14, 15, 16],
  ],
  [
    "Prepare for qualification",
    "Discuss a referral and a consent dilemma with a supervisor.",
    [17, 18, 19],
  ],
  [
    "Develop your practice",
    "Review evidence of learning and agree one service improvement.",
    [20],
  ],
];
const prompts = [
  "What information is missing?",
  "Which professional document or local pathway would you check?",
  "What would you record and discuss in supervision?",
];
const worksheets = [
  [
    "Case history",
    "Listening priorities|Onset and pattern|Communication preferences|Questions for supervision",
  ],
  [
    "Assessment record",
    "Purpose and consent|Method and conditions|Observations and limitations|Agreed follow-up",
  ],
  [
    "Ear examination",
    "Preparation and consent|Right ear observations|Left ear observations|Limitations and escalation",
  ],
  [
    "Device review",
    "Listening goal|Handling and comfort|Verification evidence|Everyday benefit",
  ],
  [
    "Rehabilitation plan",
    "Goal in the person’s words|Support and adjustments|Agreed action|Review measure",
  ],
  [
    "Referral discussion",
    "Reason and timing|Evidence and uncertainty|Local pathway|Handover and follow-up",
  ],
  [
    "Clinical observation",
    "Activity observed|Role of each professional|Communication|Learning point",
  ],
  [
    "Equipment review",
    "Equipment reference|Applicable check schedule|Evidence and gaps|Escalation and owner",
  ],
  ["Audit cycle", "Standard and sample|Findings|Action owner|Re-audit date"],
  [
    "Incident reflection",
    "Anonymised learning theme|Contributing factors|Escalation route|Prevention",
  ],
  ["Supervision", "Learning goal|Evidence|Feedback|Agreed next step"],
  [
    "Placement agreement",
    "Learning outcomes|Supervision arrangements|Boundaries|Review date",
  ],
  [
    "Competency evidence",
    "Skill|Evidence source|Supervisor feedback|Remaining development",
  ],
  [
    "CPD activity",
    "Activity|Learning|Impact on practice|Benefit to service users",
  ],
  [
    "Reflection",
    "What happened?|What did I assume?|What changed?|What will I do next?",
  ],
  [
    "Development plan",
    "Priority|Support needed|Evidence of progress|Target date",
  ],
  [
    "Procedure revision",
    "Document and edition|Scope|Safety considerations|Questions for a supervisor",
  ],
  [
    "OSCE preparation",
    "Station focus|Communication|Key evidence|Feedback and next practice",
  ],
];
function wave() {
  const lines = Array.from({ length: 34 }, (_, i) => {
    const y = 90 + 3 * i;
    return (
      '<path d="M0 ' +
      y +
      " C120 " +
      y +
      " 150 " +
      (300 - i * 5) +
      " 235 " +
      (150 + i * 2) +
      " S345 " +
      (-180 + 10 * i) +
      " 415 " +
      (138 + i * 2) +
      " S520 " +
      (290 - 9 * i) +
      " 665 " +
      (55 + 4 * i) +
      '" stroke="hsl(' +
      (166 + i) +
      ' 94% 77%)" stroke-width="1.1" opacity=".54"/>'
    );
  }).join("");
  return (
    '<svg aria-hidden="true" class="wave" viewBox="0 0 610 270" preserveAspectRatio="none" fill="none"><defs><linearGradient id="fade"><stop stop-color="white" stop-opacity="0"/><stop offset=".5" stop-color="white"/></linearGradient><mask id="mask"><rect width="100%" height="100%" fill="url(#fade)"/></mask></defs><g mask="url(#mask)">' +
    lines +
    "</g></svg>"
  );
}
const firstEpisodeId = "1RnkwMC2mFtsqnHYq2LbUZ";
const podcastId = "3FySjL64575iqIq7fMHiQn";
function podcast() {
  return `<section class="panel podcast" aria-labelledby="podcast-title">
    <div class="podcast-intro">
      <svg viewBox="0 0 24 24" width="42" height="42" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <path d="M3 15v-3a9 9 0 0 1 18 0v3"/>
        <rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/>
      </svg>
      <div><h2 id="podcast-title">Listen to the podcast</h2>
      <p>Start with Episode 1 – What Is Audiology? New episodes every Monday.</p></div>
    </div>
    <div class="podcast-actions">
      <button type="button" data-podcast aria-controls="podcast-player" aria-expanded="false">Load Spotify player</button>
      ${ext("https://open.spotify.com/show/" + podcastId, "All episodes on Spotify")}
    </div>
    <div id="podcast-player" hidden></div>
  </section>`;
}

function home() {
  return (
    '<div class="hero">' +
    wave() +
    tag("Learning workspace") +
    "<h1>Ultimate Audiology<br>Resource</h1><p>Explore hearing science, find BSA procedures and reflect on your practice.</p>" +
    btn(
      "m" + state.last,
      (state.read.length || state.last !== 1
        ? "Continue learning"
        : "Start learning") +
        " " +
        icon("next"),
    ) +
    "</div>" +
    progress() +
    '<div class="flex launch">' +
    btn("dashboard", "My learning") +
    btn("review", "Revision plan") +
    btn("placement", "Placement preparation") +
    btn("routes", "Clinical Route Finder") +
    '<a class="btn" href="/learning/">Learning index</a>' +
    btn("downloads", "Downloads") +
    "</div>" +
    podcast() +
    heading("Visual learning") +
    item(
      "visual",
      "Clinical interpretation",
      "14 illustrated cases · Charts, measurements and worked explanations",
      icon("wave"),
    ) +
    item(
      "easy",
      "Easy Read summaries",
      "Hearing checks in everyday words",
      icon("book"),
    ) +
    item(
      "deaf",
      "BSL and Deaf culture",
      "Language, identity and communication support",
      icon("case"),
    ) +
    heading("Study and assessment") +
    '<div class="grid">' +
    tile(
      "hub",
      "Student & exam hub",
      "Mock papers, written answers, calculations and revision plans.",
      "check",
    ) +
    tile(
      "exam",
      "Knowledge checks",
      "500 questions with feedback and retries.",
      "check",
    ) +
    tile(
      "practice",
      "BSA Practice Guidance",
      "21 documents with guided reading tasks.",
      "folder",
    ) +
    tile(
      "pathways",
      "Practice pathways",
      "NHS, independent care and referral priorities.",
      "path",
    ) +
    "</div>" +
    heading("Learning tools", '<a href="#map">Learning map →</a>') +
    '<div class="grid">' +
    [
      [
        "modules",
        "Core modules",
        "20 topics from hearing science to clinical governance.",
        "book",
      ],
      [
        "bsa",
        "BSA procedures",
        "18 recommended procedures with guided reading.",
        "list",
      ],
      [
        "find",
        "Reference finder",
        "Find a topic, guideline or professional standard.",
        "search",
      ],
      [
        "cards",
        "Flashcards",
        "500 cards with definitions and applied questions.",
        "card",
      ],
      [
        "cases",
        "Case discussions",
        "150 fictional scenarios for reflection and supervision.",
        "case",
      ],
      [
        "portfolio",
        "Professional portfolio",
        "Plan supervision, review evidence and prepare a CPD profile.",
        "folder",
      ],
      [
        "cpd",
        "CPD & reflection",
        "Keep a learning log on this browser.",
        "pen",
      ],
    ]
      .map((t) => tile(...t))
      .join("") +
    "</div>" +
    heading("Core modules", '<a href="#modules">View all 20 →</a>') +
    [1, 2, 3].map(mod).join("") +
    heading("Anatomy and clinical practice") +
    '<div class="grid">' +
    tile(
      "anatomy",
      "Anatomy atlas",
      "10 labelled diagrams with study questions.",
      "wave",
    ) +
    tile(
      "law",
      "Legislation",
      "11 legal topics with clinical examples.",
      "book",
    ) +
    tile(
      "osce",
      "OSCE preparation",
      "50 stations with marking checklists.",
      "list",
    ) +
    "</div>" +
    heading("Professional learning") +
    item(
      "standards",
      "Standards and guidance",
      "20 topics · HCPC, BSA, NICE, NHS and professional practice",
      icon("case"),
    ) +
    item(
      "glossary",
      "Audiology glossary",
      "500 terms · Search by keyword or module",
      icon("book"),
    ) +
    heading("Further study") +
    item(
      "advanced",
      "20 advanced modules",
      "Paediatrics, balance, tinnitus, technology and rehabilitation",
      icon("book"),
    ) +
    item(
      "specialist",
      "20 specialist modules",
      "From masking to ethical dispensing",
      icon("book"),
    ) +
    item(
      "theory",
      "Theory into practice",
      "Work through 40 fictional cases",
      icon("path"),
    ) +
    item(
      "bodies",
      "Professional bodies and guidance",
      "Explore 17 organisations",
      icon("case"),
    ) +
    heading("Sources and updates") +
    item(
      "updates",
      "What’s changed",
      "19 December 2026 · Learning resource updates",
      icon("list"),
    ) +
    item(
      "watch",
      "Find a reference",
      "Search 138 sources and find related lessons",
      icon("search"),
    ) +
    item(
      "p0",
      "Tympanometry and acoustic reflex thresholds",
      "BSA · November 2026 amendment · guided reading",
    ) +
    panel(
      "Educational use only",
      "<p>" +
        educationalDisclaimer +
        "</p>" +
        btn("sources", "Review the evidence"),
    )
  );
}
function moduleView(n) {
  const [aim, explanation, exercise] = lessons[n - 1];
  const words = terms.filter((r) => r[2] === n);

  const [t, term, definition, lesson, q, a, c, task] = topics[n - 1];
  state.last = n;
  save();
  const relevant = procedureNotes
    .map(([id], i) => (id === n ? proc(i) : ""))
    .join("");
  return (
    '<div class="reader">' +
    title(t, definition, "Module " + num(n) + " / 20 · " + term) +
    '<div class="flex actions">' +
    bookmark("m" + n) +
    '<button id="print">Print</button></div>' +
    rating(n) +
    panel("Key ideas", "<p>" + lesson + "</p>") +
    panel(aim, "<p>" + explanation + "</p>") +
    clinical(n) +
    visualCases.map((r, i) => (r[2] === n ? visualLink(i) : "")).join("") +
    chapters.map((r, i) => (r[1] === n ? chapterLink(i) : "")).join("") +
    '<div class="notice"><strong>Recording exercise</strong><br>' +
    exercise +
    "</div>" +
    fold(
      "Study the 25 key terms",
      words
        .map(
          ([term, def]) =>
            "<p><strong>" + esc(term) + "</strong><br>" + esc(def) + "</p>",
        )
        .join(""),
    ) +
    fold("Knowledge check · " + q, "<p>" + a + "</p>") +
    panel("In supervision", "<p>" + c + "</p><strong>" + task + "</strong>") +
    tools(n) +
    '<div class="flex actions">' +
    btn("exam", "Knowledge checks") +
    fieldGuides
      .map(([t, , , , , m]) =>
        m === n
          ? btn("pathways-" + (fieldGuides.findIndex((r) => r[0] === t) + 1), t)
          : "",
      )
      .join("") +
    (readingTasks.some(([m]) => m === n)
      ? btn("practice", "Related BSA guidance")
      : "") +
    "</div>" +
    (relevant ? heading("Related BSA procedures") + relevant : "") +
    heading("Further reading") +
    refs(
      [
        ...new Set((sourceKeys(n - 1) + " " + deepDive[n - 1][3]).split(" ")),
      ].join(" "),
    ) +
    '<div class="row heading actions"><button class="primary" data-read="' +
    n +
    '">' +
    (state.read.includes(n) ? "✓ Read · mark unread" : "Mark as read") +
    "</button>" +
    btn(
      n === 20 ? "map" : "m" + (n + 1),
      n === 20 ? "Learning map" : "Next module →",
    ) +
    "</div></div>"
  );
}
function procedure(i) {
  const [aim, context, read, example] = companions[i];
  const [t, y, url] = procedures[i],
    [n, note] = procedureNotes[i];
  return (
    '<div class="reader">' +
    title(
      esc(t),
      "BSA listing year · " + y + " · Link checked 19 December 2026",
      "Recommended procedure · Guided reading",
    ) +
    '<div class="flex">' +
    ext(
      url,
      url.endsWith(".pdf")
        ? "Open BSA procedure (PDF)"
        : "Open BSA document page",
    ) +
    bookmark("p" + i) +
    '</div><div class="notice">This study companion does not reproduce the procedure. Check the current BSA version and local protocol before practical work.</div>' +
    panel(aim, "<p>" + context + "</p>") +
    panel(
      "Work through the document",
      "<p>" + read + "</p><strong>" + note + "</strong>",
    ) +
    panel("Practice example", "<p>" + example + "</p>") +
    procedureExtra(i, url) +
    btn("cards-" + n, "Related flashcards") +
    " " +
    btn("cases-" + n, "Case discussions") +
    heading("Discuss with your supervisor") +
    "<ol>" +
    prompts.map((t) => "<li>" + t + "</li>").join("") +
    "</ol>" +
    mod(n) +
    refs("bsa") +
    btn("bsa", "All BSA procedures") +
    "</div>"
  );
}
function finder(q = "") {
  const text = q.toLowerCase().trim();
  const match = (s) =>
    text.split(/\s+/).every((w) => s.toLowerCase().includes(w));
  const matches = topics
    .map((r, i) =>
      match([r, lessons[i], vocabulary[i], deepDive[i]].flat(3).join(" "))
        ? mod(i + 1)
        : "",
    )
    .join("");
  const docs = procedures
    .map(([t, y], i) =>
      match(
        "BSA " +
          t +
          " " +
          y +
          " " +
          procedureNotes[i][1] +
          " " +
          companions[i].join(" ") +
          " " +
          procedureStudy[i].join(" "),
      )
        ? proc(i)
        : "",
    )
    .join("");
  const links = Object.keys(sources)
    .filter((k) => match([k, ...sources[k].slice(0, 2)].join(" ")))
    .map(refs)
    .join("");
  return (
    (text
      ? practiceDocs
          .map(([t, y], i) =>
            match(t + " " + readingTasks[i][1])
              ? item(
                  "practice-" + (i + 1),
                  esc(t),
                  "BSA Practice Guidance · " + y,
                )
              : "",
          )
          .join("") +
        fieldGuides
          .map((r, i) =>
            match(r.join(" "))
              ? item("pathways-" + (i + 1), r[0], "Practice pathways")
              : "",
          )
          .join("")
      : "") +
      (text
        ? visualCases
            .map((r, i) => (match(r.flat(2).join(" ")) ? visualLink(i) : ""))
            .join("") +
          (match("BSL Deaf culture language interpreters")
            ? item("deaf", "BSL and Deaf culture")
            : "") +
          phaseMatches(match) +
          learningMatches(match) +
          termMatches(text, 8)
        : "") +
      (text
        ? cases
            .map(([id, body], i) =>
              match(body)
                ? item("cases-" + id + "-" + (i + 1), "Case " + (i + 1), body)
                : "",
            )
            .join("")
        : "") +
      (matches ? heading("Learning modules") + matches : "") +
      (docs ? heading("Recommended procedures") + docs : "") +
      (links ? heading("Official sources") + links : "") ||
    "<p>No matches. Try a shorter term such as ABR, consent or tinnitus.</p>"
  );
}
let card = 0,
  side = 0;
function termMatches(text, max = 500, module = 0) {
  const norm = (x) => x.toLowerCase().replace(/[^a-z0-9]/g, "");
  const matches = terms.filter(
    ([t, d, n]) =>
      (!module || module === n) &&
      (!text || norm(t + " " + d).includes(norm(text))),
  );
  matches.sort(
    ([a], [b]) =>
      Number(norm(b).includes(norm(text))) -
      Number(norm(a).includes(norm(text))),
  );
  if (max === 8 && !matches.length) return "";
  return (
    heading(
      matches.length + " matching terms",
      max === 8 ? btn("glossary", "Glossary") : "",
    ) +
    matches
      .slice(0, max)
      .map(([t, d, n]) => item("m" + n, esc(t), esc(d), num(n)))
      .join("")
  );
}
function glossary() {
  return (
    title(
      "Glossary",
      terms.length + " terms. Select a definition to open its learning module.",
    ) +
    '<div class="flex"><input class="field" id="termQuery" type="search" placeholder="Search terms and definitions" aria-label="Filter glossary"><select id="termModule" aria-label="Filter by module"><option value="0">All modules</option>' +
    topics
      .map(
        ([t], i) =>
          '<option value="' +
          (i + 1) +
          '">' +
          num(i + 1) +
          " · " +
          t +
          "</option>",
      )
      .join("") +
    '</select></div><div id="termResults">' +
    termMatches("") +
    "</div>"
  );
}
function practice(mode, n) {
  const list = deckFor(n);
  const select =
    '<select id="filter" aria-label="Select a module">' +
    (mode === "cards" ? '<option value="0">All modules</option>' : "") +
    topics
      .map(
        ([t], i) =>
          '<option value="' +
          (i + 1) +
          '" ' +
          (i + 1 === n ? "selected" : "") +
          ">" +
          num(i + 1) +
          " · " +
          t +
          "</option>",
      )
      .join("") +
    "</select>";
  if (mode === "cases") {
    const requested = Number(route().split("-")[2]) - 1;
    const idx =
      cases[requested]?.[0] === n
        ? requested
        : cases.findIndex(([m]) => m === n);
    const [, body, question, discussion] = cases[idx];
    const link = (i) => "cases-" + cases[i][0] + "-" + (i + 1);
    return (
      '<div class="reader">' +
      title(
        "Case discussions",
        "150 fictional scenarios for independent study or supervision. Use the discussion to compare reasoning, not as a clinical decision rule.",
      ) +
      select +
      '<div class="flex heading">' +
      cases
        .map(([m], i) =>
          m === n
            ? '<a class="pill ' +
              (i === idx ? "active" : "") +
              '" href="#' +
              link(i) +
              '">Case ' +
              (i + 1) +
              "</a>"
            : "",
        )
        .join("") +
      "</div>" +
      panel(
        topics[n - 1][0],
        "<p>" +
          body +
          "</p><strong>" +
          question +
          "</strong><ul>" +
          prompts.map((t) => "<li>" + t + "</li>").join("") +
          "</ul>",
      ) +
      fold("Reveal discussion", "<p>" + discussion + "</p>") +
      '<div class="row">' +
      btn(link((idx + cases.length - 1) % cases.length), "← Previous case") +
      "<small>" +
      (idx + 1) +
      " of " +
      cases.length +
      "</small>" +
      btn(link((idx + 1) % cases.length), "Next case →") +
      "</div>" +
      mod(n) +
      refs(
        [
          ...new Set((sourceKeys(n - 1) + " " + deepDive[n - 1][3]).split(" ")),
        ].join(" "),
      ) +
      "</div>"
    );
  }
  const [front, back, id] = list[card];
  return (
    title(
      "Flashcards",
      "500 cards covering 475 key terms and 25 applied questions. Choose a module or revise the full deck.",
    ) +
    btn("spaced", "Spaced revision") +
    select +
    '<div class="row heading"><strong>' +
    topics[id - 1][0] +
    "</strong><span>" +
    (card + 1) +
    " / " +
    list.length +
    '</span></div><button id="flip" class="card ' +
    (side ? "answer" : "") +
    '">' +
    tag(
      side ? "Answer" : front.endsWith("?") ? "Question" : "Define this term",
    ) +
    "<span>" +
    esc(side ? back : front) +
    '</span><small>Turn card ↻</small></button><div class="row heading"><button data-step="-1">← Previous</button>' +
    btn("m" + id, "Read module") +
    '<button data-step="1">Next →</button></div><div class="flex"><button data-revise="' +
    deck.indexOf(list[card]) +
    '">' +
    (state.revise.includes(deck.indexOf(list[card]))
      ? "Remove from revision"
      : "Save for revision") +
    "</button>" +
    btn("revision", "Saved cards") +
    "</div>"
  );
}
function cpd() {
  return portfolio();
}
function aboutUs() {
  const projects = [
    [
      "Daily Mindset Moments",
      "https://daily-mindset-moments.com/",
      "Digital tools and AI software for work, care and learning.",
    ],
    [
      "Amplify You",
      "https://amplify-you.ai/",
      "Tools for planning and sharing marketing content.",
    ],
    [
      "Vent It Out",
      "https://vent-it-out.org/",
      "Space for reflection, voice journalling and wellbeing.",
    ],
    [
      "Grace Companion",
      "https://grace-companion.com/",
      "Support for older people and families with everyday routines and connection.",
    ],
    [
      "Nexus Historia",
      "https://nexus-historia.co.uk/",
      "Interactive stories and timelines for exploring history.",
    ],
    [
      "My Civic Circles",
      "https://mycivic-circles.com/",
      "Local meetups and community connections.",
    ],
  ];
  return (
    '<div class="reader">' +
    title(
      "About Us",
      "Daily Mindset Moments CIC created the Ultimate Audiology Resource as a free place to study, prepare for placements and reflect on practice.",
      "Ultimate Audiology Resource",
    ) +
    panel(
      "Our mission",
      "<p>We want to make it easier to find, understand and use the information that matters in everyday work. In audiology, that means leaving more time to listen to the person in front of you and understand what they want from their care.</p>",
    ) +
    panel(
      "Why we built this resource",
      "<p>When you’re preparing for a placement, it can take several open tabs to get from a question to the guidance you need. We brought the lessons, practice questions and original sources together so you can move between them as you learn.</p>" +
        "<p>Take a question that often comes up in hearing tests. How do you know which ear responded? You can explore masking in the lesson, check the British Society of Audiology procedure and practise explaining the result to a colleague.</p>" +
        '<div class="flex">' +
        btn("m7", "Read the lesson") +
        btn("p14", "Explore the BSA procedure") +
        btn("osce-3", "Try the OSCE station") +
        "</div>",
    ) +
    panel(
      "Meet Ray Hill",
      "<p>Ray Hill is a Hearing Aid Dispenser, a social worker and the founder of Daily Mindset Moments CIC. After creating the Social Worker Resource, Ray wanted to bring the same approach to audiology. His work combines social work values with software development, with a particular interest in making complex information easier to use under pressure.</p>",
    ) +
    panel("Educational use only", "<p>" + educationalDisclaimer + "</p>") +
    panel(
      "Responsible technology",
      "<p>We use fictional cases so you can practise without sharing patient information. Keep names and identifying details out of your reflections, especially when using a shared device.</p>" +
        "<p>This is an independent UK learning resource with some England-specific pathways. Links to professional bodies do not imply endorsement.</p>" +
        '<div class="flex">' +
        btn("sources", "Source library") +
        btn("privacy", "Privacy Policy") +
        "</div>",
    ) +
    panel(
      "More from Daily Mindset Moments CIC",
      projects
        .map(
          ([name, url, description]) =>
            '<div class="item"><div class="grow"><strong>' +
            ext(url, name) +
            '</strong><span class="quiet">' +
            esc(description) +
            "</span></div></div>",
        )
        .join(""),
    ) +
    "</div>"
  );
}
function view(id) {
  if (id === "portfolio") return profilePage();
  if (id === "supervision") return supervisionPage();
  if (Object.hasOwn(hubViews, id)) return hubViews[id]();
  if (/^m\d+$/.test(id) && topics[+id.slice(1) - 1])
    return moduleView(+id.slice(1));
  if (/^p\d+$/.test(id) && procedures[+id.slice(1)])
    return procedure(+id.slice(1));
  const [mode, v] = id.split("-"),
    n = +v;
  if (["specialist", "theory", "bodies"].includes(mode))
    return phaseView(mode, n);
  if (id === "advanced") return advancedPage();
  if (mode === "visual") return visuals(n);
  if (id === "easy") return easyPage();
  if (id === "deaf") return deafPage();
  if (id === "access") return accessPage();
  if (id === "updates") return updatesPage();
  if (mode === "checks" || id === "watch-open") return view("sources");
  if (mode === "placement") return placementPage(n);
  if (id === "review") return reviewPlan();
  if (mode === "routes") return routePage(n);
  if (mode === "cards" || mode === "cases")
    return practice(mode, topics[n - 1] ? n : mode === "cases" ? 1 : 0);
  if (["anatomy", "osce", "law"].includes(mode)) return study(mode, n);
  if (id === "exam") return exam();
  if (mode === "practice") return practiceLibrary(n);
  if (mode === "pathways") return pathways(n);
  switch (id) {
    case "modules":
      return (
        title(
          "Core modules",
          "Choose a short lesson, check your understanding and explore the linked guidance.",
        ) +
        progress() +
        topics.map((_, i) => mod(i + 1)).join("")
      );
    case "student":
      return studentPage();
    case "routes":
      return routePage(0);
    case "dashboard":
      return dashboard();
    case "revision":
      return revisionPage();
    case "downloads":
      return downloads();
    case "watch":
      return sourceWatch();
    case "map":
      return (
        title(
          "Learning map",
          "Six stages for independent study and placement supervision. Reading progress is separate from clinical competency.",
        ) +
        progress() +
        stages
          .map(
            ([t, d, ids], i) =>
              heading(i + 1 + ". " + t) +
              "<p>" +
              d +
              "</p>" +
              ids.map(mod).join(""),
          )
          .join("")
      );
    case "saved":
      return (
        title("Bookmarks", "Saved modules and procedures on this browser.") +
        (state.saved
          .map((t) => (t[0] === "m" ? mod(+t.slice(1)) : proc(+t.slice(1))))
          .join("") ||
          item(
            "modules",
            "Choose a module",
            "Use Bookmark to keep a link here.",
          ))
      );
    case "find":
      return (
        title(
          "Reference finder",
          "Search the directory by subject. Use keywords only. Do not enter patient details.",
        ) +
        '<div class="flex">' +
        ["Masking", "Tinnitus", "Referral", "ABR", "Consent", "HCPC"]
          .map((x) => '<button data-find="' + x + '">' + x + "</button>")
          .join("") +
        '<div id="results">' +
        finder($("#search").value) +
        "</div>"
      );
    case "bsa":
      return (
        title(
          "BSA procedures",
          "18 guided reading pages. Dates reflect the British Society of Audiology index checked on 19 December 2026. BSA says listed documents remain current while under review until replaced. Check amendments in the original document.",
        ) +
        btn("practice", "BSA Practice Guidance") +
        refs("bsa guide") +
        procedures.map((_, i) => proc(i)).join("")
      );
    case "sources":
      return (
        btn("watch", "Find a reference") +
        title(
          "Source library",
          Object.keys(sources).length +
            " professional and background links plus 18 BSA procedures and 21 practice guidance entries. Two documents appear in both collections. Follow the original links for current versions.",
        ) +
        tag("Sources last reviewed 19 December 2026") +
        panel("Educational use only", "<p>" + educationalDisclaimer + "</p>") +
        btn("practice", "Practice Guidance library") +
        reviewNotes() +
        item(
          "bsa",
          "BSA recommended procedures",
          "11 PDF links and 7 publisher pages",
        ) +
        refs(
          Object.keys(sources)
            .sort((a, b) => sources[a][0].localeCompare(sources[b][0]))
            .join(" "),
        )
      );
    case "standards":
      return (
        title(
          "Professional standards",
          "Twenty guided topics for UK practice. England service examples are labelled in the linked sources. Check the original standards and local procedures.",
        ) +
        btn("law", "Explore legislation") +
        [...professional, ...guidance]
          .map(([t, d, q, keys, n]) =>
            fold(
              t,
              "<p>" +
                d +
                "</p><strong>Supervision exercise</strong><p>" +
                q +
                "</p>" +
                refs(keys) +
                btn("m" + n, "Read module " + num(n)),
            ),
          )
          .join("")
      );
    case "quick":
      return (
        title(
          "Quick reference",
          "Select a learning question to open its explanation and linked module.",
        ) +
        topics
          .map(([t, , , , q, a], i) =>
            fold(q, "<p>" + a + "</p>" + btn("m" + (i + 1), t)),
          )
          .join("")
      );
    case "glossary":
      return glossary();
    case "cpd":
      return cpd();
    case "templates":
      return (
        title(
          "Printable learning tools",
          "Choose a worksheet to print or save as PDF. For learning exercises only. Use fictional information.",
        ) +
        heading("Choose a worksheet") +
        '<div class="grid">' +
        worksheets
          .map(([t], i) => tile("sheet-" + i, t, "Printable worksheet", "pen"))
          .join("") +
        "</div>"
      );
    case "about":
      return aboutUs();
    case "contact-correction":
    case "contact":
      return (
        '<div class="reader">' +
        title(
          "Contact Us",
          "Get in touch with Daily Mindset Moments CIC about the Ultimate Audiology Resource, training, partnerships or digital projects.",
        ) +
        "<p>Spotted a mistake or have an idea for a lesson? Include the page title and, for a correction, a link to the relevant source if you have one.</p>" +
        '<div class="notice" id="contact-warning"><strong>Before you send</strong><br>Leave out patient names, NHS numbers, test results and identifiable case details. For personal clinical advice or urgent help, contact the appropriate healthcare service.</div>' +
        '<div id="contact-slot"></div></div>'
      );
    case "privacy":
      return (
        '<div class="reader">' +
        title(
          "Privacy Policy",
          "Updated 17 December 2026 · Daily Mindset Moments CIC",
        ) +
        panel(
          "Who handles your information",
          '<p>Daily Mindset Moments CIC runs the Ultimate Audiology Resource and is the controller for personal information you send us. You can use the learning tools without an account. For privacy questions, email <a href="mailto:info@daily-mindset-moments.com">info@daily-mindset-moments.com</a>.</p>',
        ) +
        panel(
          "Learning records on this device",
          '<p>Your browser stores progress, the last module, bookmarks, theme, reading settings, confidence ratings, saved card references, goals, OSCE checklist counts, up to 50 completed quiz scores and CPD reflections, portfolio drafts and supervision actions locally. Reading settings stay on this device. Downloaded backups contain your learning records in plain text. Keep them private. The learning tools do not send these records to us or to a regulator. Latest question results, revision plans and spaced card schedules are also stored locally. Individual quiz answers last until you reset the paper or reload the page.</p><p>Anyone using this browser profile may see your notes. Keep patient information out of them. Clearing site data, closing a private session or resetting a device may erase your work. Export your reflections first and keep the file secure.</p><p>Clearing local data leaves downloaded files and submitted enquiries intact.</p><div class="flex">' +
            btn("cpd", "Open CPD Log") +
            '<button id="reset">Clear local learning data</button></div>',
        ) +
        panel(
          "Contact enquiries",
          "<p>When you choose to contact us, we ask for your name, email address, topic, message and consent to reply. Your organisation is optional. We rely on your consent to handle the enquiry. We do not use it for marketing. Please leave out confidential details, hearing results and patient identifiers.</p><p>Netlify Forms stores submissions and sends email notifications to our team. Netlify uses Akismet for spam checks. Automated filtering can misclassify messages. If you think we missed yours, email us directly.</p><p>We keep enquiries for up to 12 months after the last meaningful contact, then delete or anonymise them unless an ongoing relationship or legal obligation requires longer retention.</p>",
        ) +
        panel(
          "Podcast player",
          "<p>Choosing Load Spotify player connects your browser to Spotify. Spotify receives your IP address and browser information and may use cookies. You can use the rest of the resource without loading the player. See " +
            ext("https://www.spotify.com/uk/legal/privacy-policy/", "Spotify’s privacy policy") + ".</p>",
        ) +
        panel(
          "Hosting and external links",
          "<p>Netlify hosts this website and may process IP addresses, device information and request logs to deliver and protect it. Netlify and its providers may process information outside the UK. See " +
            ext(
              "https://www.netlify.com/privacy/",
              "Netlify’s privacy policy",
            ) +
            " for information about international transfers, safeguards and retention. External websites have their own privacy policies.</p>",
        ) +
        panel(
          "Your choices and rights",
          '<p>Email <a href="mailto:info@daily-mindset-moments.com">info@daily-mindset-moments.com</a> to withdraw consent, raise a concern or ask for access, correction, deletion, restriction, portability or to object. Rights depend on the circumstances. Withdrawal does not affect earlier lawful processing.</p><p>If we cannot resolve your concern, you can ' +
            ext(
              "https://ico.org.uk/make-a-complaint/",
              "complain to the Information Commissioner’s Office",
            ) +
            ".</p>",
        ) +
        btn("terms", "Terms of Service") +
        "</div>"
      );
    case "terms":
      return (
        '<div class="reader">' +
        title(
          "Terms of Service",
          "Updated 17 December 2026 · Daily Mindset Moments CIC",
        ) +
        panel(
          "Using the resource",
          "<p>Students, educators and practitioners can use these free materials for learning, revision and reflection. You may print our worksheets for personal study and supervision. Credit Daily Mindset Moments CIC when sharing links. Ask us before republishing or selling our original material, except where the law permits use without permission.</p>",
        ) +
        panel(
          "Educational use only",
          "<p>" +
            educationalDisclaimer +
            "</p><p>The examples are fictional. Lessons, diagrams and quizzes cannot diagnose a condition, recommend individual treatment or confirm competence. Some examples apply specifically to England.</p>",
        ) +
        panel(
          "Study and CPD",
          "<p>OSCE stations and scores are independent exercises. The CPD Log saves drafts in your browser and does not submit evidence to the HCPC, an employer or a course provider. Check their requirements and keep your own copy of any evidence you need.</p>",
        ) +
        panel(
          "Confidentiality and contact",
          "<p>Use anonymous learning notes. Do not enter identifiable patient details in forms, search or reflections. Contact Us is for website enquiries and corrections. It is not monitored for urgent clinical help. Use the appropriate healthcare service for personal concerns.</p>" +
            btn("privacy", "Privacy Policy"),
        ) +
        panel(
          "Sources and changes",
          "<p>We may revise these materials and terms. Review dates identify the checks performed. External publishers control their own guidance, permissions and terms. Links do not imply endorsement. If you spot an error, tell us the page title and include a source where possible.</p><div class='flex'>" +
            btn("sources", "Source Library") +
            btn("contact-correction", "Report an error") +
            "</div>",
        ) +
        "</div>"
      );
    default:
      if (mode === "sheet" && worksheets[n]) {
        const [t, d] = worksheets[n];
        return (
          title(
            t,
            "Fictional learning exercise · No identifying information",
            "Ultimate Audiology Resource",
          ) +
          '<div class="actions flex">' +
          btn("templates", "All worksheets") +
          '<button id="print">Print / save PDF</button></div>' +
          d
            .split("|")
            .map((x) => '<div class="blank">' + x + "</div>")
            .join("")
        );
      }
      return home();
  }
}
const route = () => location.hash.slice(1) || "home";
function selectCorrection() {
  enquiry.elements.namedItem("project_type").value = "Report a correction";
  enquiry.querySelector("[role=status]").textContent = "";
}
const compactFooter = matchMedia("(max-width: 760px)");
function footerLayout() {
  for (const group of document.querySelectorAll(".end-columns details")) {
    group.open = !compactFooter.matches;
    group.querySelector("summary").tabIndex = compactFooter.matches ? 0 : -1;
  }
}
compactFooter.addEventListener("change", footerLayout);
footerLayout();
for (const summary of document.querySelectorAll(".end-columns summary")) {
  summary.addEventListener("click", (event) => {
    if (!compactFooter.matches) event.preventDefault();
  });
}
$("#back-top").onclick = () => {
  window.scrollTo(0, 0);
  $(".brand").focus({ preventScroll: true });
};
function render(move = false) {
  const id = route(),
    active = /^specialist-(2[1-9]|3[0-9]|40)$/.test(id)
      ? "advanced"
      : /^m\d/.test(id)
        ? "modules"
        : /^p\d/.test(id)
          ? "bsa"
          : id.startsWith("sheet-")
            ? "templates"
            : id.split("-")[0];
  const section = ["cards", "glossary", "cpd", "about", "contact"].includes(
    active,
  )
    ? active
    : ["privacy", "terms"].includes(active)
      ? ""
      : "home";
  for (const link of document.querySelectorAll("#primary a")) {
    const current = link.hash === "#" + section;
    link.classList.toggle("active", current);
    if (current)
      link.setAttribute("aria-current", id === section ? "page" : "location");
    else link.removeAttribute("aria-current");
  }
  const expanded = new Set(
    [...document.querySelectorAll("#nav details[open]")].map(
      (el) => el.dataset.name,
    ),
  );
  $("#nav").innerHTML = Object.entries(groups)
    .map(
      ([name, links]) =>
        '<details data-name="' +
        name +
        '" ' +
        (links.some(([k]) => k === active) ||
        expanded.has(name) ||
        (!expanded.size && name === "Workspace")
          ? "open"
          : "") +
        "><summary>" +
        name +
        "</summary>" +
        links
          .map(
            ([key, t, k]) =>
              '<a href="#' +
              key +
              '" ' +
              (key === active ? 'class="active" aria-current="page"' : "") +
              ">" +
              icon(k) +
              t +
              "</a>",
          )
          .join("") +
        "</details>",
    )
    .join("");
  main.dataset.route = id;
  main.innerHTML = view(id);
  if (id === "watch") loadWatch();
  if (active === "contact" && $("#contact-slot")) {
    $("#contact-slot").append(enquiry);
    if (id === "contact-correction") selectCorrection();
  }
  document.title =
    main.querySelector("h1").innerText.replaceAll("\n", " ") + " | Audiology";
  if (move) {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
}
function find() {
  const s = $("#search");
  menu(false);
  if (route() !== "find") {
    history.pushState(null, "", "#find");
    render();
  } else $("#results").innerHTML = finder(s.value);
  scrollTo(0, 0);
  s.focus();
}
$("#search").oninput = find;
window.addEventListener("hashchange", () => {
  menu(false);
  if (route() !== "cpd") editIndex = -1;
  card = side = 0;
  if (route() !== "find") $("#search").value = "";
  render(true);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if ($("aside").classList.contains("open")) $("#menu").focus();
    menu(false);
    $("#search").blur();
  }
  if (
    e.key === "/" &&
    !e.ctrlKey &&
    !e.metaKey &&
    !["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)
  ) {
    e.preventDefault();
    $("#search").focus();
  }
});
document.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (a) {
    menu(false);
    if (a.classList.contains("skip")) {
      e.preventDefault();
      main.focus();
      return;
    }
    if (a.hash === "#contact-correction" && route() === "contact-correction") {
      selectCorrection();
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
    }
    if (a.hash === "#find") {
      $("#search").value = "";
      if (route() === "find") render(true);
    }
    return;
  }
  const b = e.target.closest("button");
  if (!b || !main.contains(b)) return;
  const d = b.dataset;
  let focus;
  if (b.hasAttribute("data-podcast")) {
    const player = $("#podcast-player");
    const open = player.hidden;
    if (open) {
      const frame = document.createElement("iframe");
      frame.title = "Episode 1 – What Is Audiology? on Spotify";
      frame.src = "https://open.spotify.com/embed/episode/" + firstEpisodeId;
      frame.loading = "lazy";
      frame.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      player.append(frame);
    } else {
      player.replaceChildren();
    }
    player.hidden = !open;
    b.setAttribute("aria-expanded", String(open));
    b.textContent = open ? "Close Spotify player" : "Load Spotify player";
    return;
  }
  if (d.special || d.flag) {
    toggleStudy(d.special ? "special" : "flagged", +(d.special || d.flag));
    render();
    $(d.special ? "[data-special]" : "[data-flag]").focus({
      preventScroll: true,
    });
    return;
  }
  if (d.answer !== undefined) {
    const n = +route().split("-")[1];
    state.answers[n] = +d.answer === rightSlot(n) ? 2 : 1;
    save();
    for (const choice of main.querySelectorAll("[data-answer]"))
      choice.setAttribute("aria-pressed", String(b === choice));
    $("#answer7").innerHTML = answerFeedback(n);
    return;
  }
  if (d.find) {
    $("#search").value = d.find;
    find();
    return;
  }
  if (b.id === "print") {
    window.print();
    return;
  }
  if (d.save || d.read) {
    const group = d.save ? "saved" : "read",
      value = d.save || Number(d.read),
      list = state[group];
    state[group] = list.includes(value)
      ? list.filter((x) => x !== value)
      : [...list, value];
    save();
    focus = d.save ? "[data-save]" : "[data-read]";
  } else if (b.id === "flip") {
    side = 1 - side;
    focus = "#flip";
  } else if (d.step) {
    const size = deckFor(Number($("#filter").value)).length;
    card = (card + Number(d.step) + size) % size;
    side = 0;
    focus = '[data-step="' + d.step + '"]';
  } else if (d.delete !== undefined) {
    if (!confirm("Delete this reflection?")) return;
    const previous = state.log.slice();
    state.log.splice(+d.delete, 1);
    if (!save()) {
      state.log = previous;
      return;
    }
    editIndex = -1;
    if (!annual().length) year = "";
  } else if (b.id === "reset") {
    if (
      confirm(
        "Clear progress, bookmarks, preferences and reflections from this browser?",
      )
    ) {
      localStorage.removeItem(key);
      localStorage.removeItem("audiology-reading");
      location.reload();
    }
    return;
  } else if (b.id === "export") {
    downloadFile("audiology-cpd.txt", reportText(), "text/plain");
    return;
  } else if (b.id === "backup") {
    downloadFile(
      "audiology-backup.json",
      JSON.stringify({ version: "audiology-12", record: state }),
      "application/json",
    );
    return;
  } else if (d.edit !== undefined) {
    editIndex = +d.edit;
    render(true);
    $("#log input").focus();
    return;
  } else if (d.revise !== undefined) {
    const i = +d.revise;
    state.revise = state.revise.includes(i)
      ? state.revise.filter((v) => v !== i)
      : [...state.revise, i];
    save();
    if (route().startsWith("cards")) focus = "[data-revise]";
  } else return;
  render();
  if (focus) $(focus).focus({ preventScroll: true });
});
main.addEventListener("input", (e) => {
  if (["termQuery", "termModule"].includes(e.target.id))
    $("#termResults").innerHTML = termMatches(
      $("#termQuery").value,
      500,
      Number($("#termModule").value),
    );
});
main.onchange = (e) => {
  if (e.target.id === "restore") return restore(e.target.files[0]);
  if (e.target.id === "year") {
    year = e.target.value;
    render();
    $("#year").focus();
    return;
  }
  if (e.target.dataset.confidence) return confidenceSave(e.target);
  if (e.target.dataset.prep) {
    toggleStudy("prep", +e.target.dataset.prep);
    return;
  }
  if (e.target.matches("[data-point]")) {
    state.observed[+route().split("-")[1]] = Array.from(
      main.querySelectorAll("[data-point]:checked"),
    ).reduce((mask, el) => mask | (1 << Number(el.dataset.point)), 0);
    state.stations[+route().split("-")[1]] = main.querySelectorAll(
      "[data-point]:checked",
    ).length;
    save();
    $("#score").textContent =
      main.querySelectorAll("[data-point]:checked").length +
      " of 4 points observed";
  }
  if (e.target.id === "filter")
    location.hash = route().split("-")[0] + "-" + e.target.value;
};
enquiry.addEventListener("submit", async (e) => {
  e.preventDefault();
  const button = enquiry.querySelector("button");
  if (button.disabled) return;
  const status = enquiry.querySelector("[role=status]");
  const message = enquiry.elements.namedItem("message");
  if (!message.value.trim()) {
    status.textContent = "Please enter a message.";
    message.focus();
    return;
  }
  const body = new URLSearchParams(new FormData(enquiry));
  button.disabled = true;
  status.textContent = "Sending…";
  try {
    const response = await fetch("/", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw Error("Submission failed");
    enquiry.reset();
    status.textContent =
      "Thank you. Your message has been submitted to Daily Mindset Moments CIC.";
  } catch {
    status.textContent =
      "We couldn’t confirm delivery. Your message is still here. Check your connection and try again.";
  } finally {
    button.disabled = false;
    if (enquiry.isConnected) status.focus();
  }
});
main.onsubmit = (e) => {
  if (e.target.id === "goal") {
    e.preventDefault();
    state.goal = e.target.elements.goal.value.trim();
    if (save()) e.target.querySelector("output").textContent = "Goal saved";
    return;
  }
  if (e.target.id !== "log") return;
  e.preventDefault();
  const form = new FormData(e.target);
  const data = [...form.entries()]
    .filter(([k]) => k !== "standard")
    .map(([, s]) => s.trim());
  if (data.slice(0, 5).some((s) => !s)) {
    alert("Complete the first five fields.");
    return;
  }
  data.push(form.getAll("standard").join(", "));
  const old = state.log.slice();
  if (editIndex >= 0) state.log[editIndex] = data;
  else state.log.unshift(data);
  if (!save()) {
    state.log = old;
    return;
  }
  year = "";
  editIndex = -1;
  render();
  $("#export").focus();
};
render();

window.addEventListener("beforeprint", () => {
  const d = main.querySelector(".station details");
  if (d && !d.open) {
    d.dataset.printOnly = "yes";
    d.open = true;
  }
});
window.addEventListener("afterprint", () => {
  const d = main.querySelector("[data-print-only]");
  if (d) {
    d.open = false;
    delete d.dataset.printOnly;
  }
});
