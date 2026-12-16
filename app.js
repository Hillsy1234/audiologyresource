const $ = (s) => document.querySelector(s);
const main = $("main");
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
const groups = {
  Workspace: [
    ["home", "Start here", "home"],
    ["map", "Learning map", "path"],
    ["find", "Reference finder", "search"],
    ["saved", "Bookmarks", "star"],
  ],
  "Clinical learning": [
    ["modules", "Core modules", "book"],
    ["bsa", "BSA procedures", "list"],
    ["standards", "Professional standards", "case"],
    ["quick", "Quick reference", "wave"],
    ["glossary", "Glossary", "book"],
  ],
  "Study tools": [
    ["student", "Student pathway", "path"],
    ["cards", "Flashcards", "card"],
    ["cases", "Case discussions", "case"],
    ["templates", "Printable tools", "folder"],
    ["cpd", "CPD & reflection", "pen"],
  ],
  Library: [
    ["sources", "Source library", "folder"],
    ["about", "About & privacy", "info"],
  ],
};
const pages = Object.values(groups).flat();
const key = "ultimate-audiology-v1";
let state = { read: [], saved: [], log: [], dark: false, last: 1 };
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
}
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
const fold = (t, b) =>
  "<details><summary>" + t + "</summary>" + b + "</details>";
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
  ' of 20 modules read</strong><div class="track"><div style="width:' +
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
        "Revise key terms and check your understanding.",
        "card",
      ],
      [
        "cases",
        "Case discussions",
        "Explore fictional scenarios for supervision.",
        "case",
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
    heading("Guidance watch") +
    item(
      "p0",
      "Tympanometry and acoustic reflex thresholds",
      "BSA · November 2026 amendment · guided reading",
    ) +
    item(
      "sources",
      "Review the evidence",
      "Source links checked 16 December 2026 · Independent clinical review pending",
    )
  );
}
function moduleView(n) {
  const [t, term, definition, lesson, q, a, c, task, keys] = topics[n - 1];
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
    panel("Key ideas", "<p>" + lesson + "</p>") +
    fold("Knowledge check · " + q, "<p>" + a + "</p>") +
    panel("In supervision", "<p>" + c + "</p><strong>" + task + "</strong>") +
    tools(n) +
    (relevant ? heading("Related BSA procedures") + relevant : "") +
    heading("Further reading") +
    refs(keys) +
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
  const [t, y, url] = procedures[i],
    [n, note] = procedureNotes[i];
  return (
    '<div class="reader">' +
    title(
      esc(t),
      "BSA listing year · " + y + " · Link checked 16 December 2026",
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
    panel("Read with a question", "<p>" + note + "</p>") +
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
    .map((r, i) => (match(r.join(" ")) ? mod(i + 1) : ""))
    .join("");
  const docs = procedures
    .map(([t, y], i) =>
      match("BSA " + t + " " + y + " " + procedureNotes[i][1]) ? proc(i) : "",
    )
    .join("");
  const links = Object.keys(sources)
    .filter((k) => match([k, ...sources[k].slice(0, 2)].join(" ")))
    .map(refs)
    .join("");
  return (
    (matches ? heading("Learning modules") + matches : "") +
      (docs ? heading("Recommended procedures") + docs : "") +
      (links ? heading("Official sources") + links : "") ||
    "<p>No matches. Try a shorter term such as ABR, consent or tinnitus.</p>"
  );
}
let card = 0,
  side = 0;
function practice(mode, n) {
  const list = topics.flatMap(([t, term, d, l, q, a], i) =>
    !n || n === i + 1
      ? [
          [term, d, i + 1],
          [q, a, i + 1],
        ]
      : [],
  );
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
    const r = topics[n - 1];
    return (
      title(
        "Case discussions",
        "Fictional cases for reflection. Discuss the questions before opening the prompt.",
      ) +
      select +
      panel(
        r[0],
        "<p>" +
          r[6] +
          "</p><ul>" +
          prompts.map((t) => "<li>" + t + "</li>").join("") +
          "</ul>",
      ) +
      fold("Discussion prompt", r[7] + "<p>" + r[3] + "</p>") +
      mod(n) +
      btn("cases-" + ((n % 20) + 1), "Next case →")
    );
  }
  const [front, back, id] = list[card];
  return (
    title(
      "Flashcards",
      "Recall the answer, then turn the card to check your reasoning.",
    ) +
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
    tag(side ? "Answer" : "Question") +
    "<span>" +
    esc(side ? back : front) +
    '</span><small>Turn card ↻</small></button><div class="row heading"><button data-step="-1">← Previous</button>' +
    btn("m" + id, "Read module") +
    '<button data-step="1">Next →</button></div>'
  );
}
function cpd() {
  return (
    title(
      "CPD & reflection",
      "Use anonymous learning notes only. This browser stores your entries locally without encryption. Anyone using this browser profile may see them.",
    ) +
    refs("cpd") +
    '<form class="panel" id="log"><label>Activity date<input class="field" type="date" name="date" required></label>' +
    [
      "Learning activity",
      "What did you learn?",
      "How could this benefit service users?",
      "Next action or review date",
    ]
      .map(
        (t, i) =>
          "<label>" +
          t +
          '<textarea name="a' +
          i +
          '" required maxlength="2500"></textarea></label>',
      )
      .join("") +
    '<button class="primary">Save reflection</button></form>' +
    heading(
      "Saved reflections · " + state.log.length,
      state.log.length ? '<button id="export">Export as text</button>' : "",
    ) +
    state.log
      .map(([date, ...items], i) =>
        panel(
          esc(items[0]),
          "<small>" +
            esc(date) +
            '</small><p class="saved">' +
            items.slice(1).map(esc).join("\n\n") +
            '</p><button data-delete="' +
            i +
            '">Delete</button>',
        ),
      )
      .join("")
  );
}
function view(id) {
  if (/^m\d+$/.test(id) && topics[+id.slice(1) - 1])
    return moduleView(+id.slice(1));
  if (/^p\d+$/.test(id) && procedures[+id.slice(1)])
    return procedure(+id.slice(1));
  const [mode, v] = id.split("-"),
    n = +v;
  if (mode === "cards" || mode === "cases")
    return practice(mode, topics[n - 1] ? n : mode === "cases" ? 1 : 0);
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
    case "map":
      return (
        title(
          id === "map" ? "Learning map" : "Student pathway",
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
          "18 guided reading pages. Dates reflect the British Society of Audiology index checked on 16 December 2026. An older listing may still be current. Check amendments in the original document.",
        ) +
        refs("bsa guide") +
        procedures.map((_, i) => proc(i)).join("")
      );
    case "sources":
      return (
        title(
          "Source library",
          "21 official and professional links plus 18 BSA procedures. Follow the original links for current versions.",
        ) +
        '<div class="notice">16 December 2026 · 39 links responded. Link access does not establish clinical accuracy. Independent clinical review is pending.</div>' +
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
          "Check the role, activity and setting before selecting a professional standard.",
        ) +
        heading("Regulation and registration") +
        refs("scope had cs ahcs cpd") +
        heading("Clinical and professional guidance") +
        refs("guide baa ng98 ng155 ng233") +
        heading("England pathways and governance") +
        refs("child screen access devices work capacity") +
        mod(1)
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
      return (
        title("Glossary", "Key terms from the 20 introductory lessons.") +
        topics
          .slice()
          .sort((a, b) => a[1].localeCompare(b[1]))
          .map((r) => item("m" + (topics.indexOf(r) + 1), r[1], r[2]))
          .join("")
      );
    case "cpd":
      return cpd();
    case "templates":
      return (
        title(
          "Printable learning tools",
          "Choose a worksheet to print or save as PDF. For learning exercises only. Use fictional information.",
        ) +
        '<div class="grid">' +
        worksheets
          .map(([t], i) => tile("sheet-" + i, t, "Printable worksheet", "pen"))
          .join("") +
        "</div>"
      );
    case "about":
      return (
        title(
          "About & privacy",
          "Independent learning preview · 16 December 2026",
        ) +
        panel(
          "Using this resource",
          "<p>Original introductions and study prompts for students and professionals. UK professional context with England-specific service examples. Check local pathways, the full source and professional supervision for live work. No endorsement or clinical sign-off is claimed.</p>",
        ) +
        panel(
          "Your information",
          '<p>Progress, bookmarks, theme and reflections stay in this browser profile. They are not synced. Export reflections before clearing browser data. External resources open on their publishers’ sites. Do not enter patient information.</p><button id="reset">Clear local learning data</button>',
        ) +
        item("sources", "Sources and review status")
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
function render(move = false) {
  const id = route(),
    active = /^m\d/.test(id)
      ? "modules"
      : /^p\d/.test(id)
        ? "bsa"
        : id.startsWith("sheet-")
          ? "templates"
          : id.split("-")[0];
  $("#nav").innerHTML = Object.entries(groups)
    .map(
      ([name, links]) =>
        "<h2>" +
        name +
        "</h2>" +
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
          .join(""),
    )
    .join("");
  main.dataset.route = id;
  main.innerHTML =
    view(id) +
    "<footer>Independent learning preview · Clinical review pending · " +
    btn("about", "About & privacy") +
    "</footer>";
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
  card = side = 0;
  if (route() !== "find") $("#search").value = "";
  render(true);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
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
    const size = Number($("#filter").value) ? 2 : topics.length * 2;
    card = (card + Number(d.step) + size) % size;
    side = 0;
    focus = '[data-step="' + d.step + '"]';
  } else if (d.delete !== undefined) {
    if (!confirm("Delete this reflection?")) return;
    state.log.splice(+d.delete, 1);
    save();
  } else if (b.id === "reset") {
    if (
      confirm(
        "Clear progress, bookmarks, preferences and reflections from this browser?",
      )
    ) {
      localStorage.removeItem(key);
      location.reload();
    }
    return;
  } else if (b.id === "export") {
    const data = state.log
      .map((row) =>
        ["Date", "Activity", "Learning", "Benefit", "Next step"]
          .map((k, i) => k + " — " + row[i])
          .join("\n"),
      )
      .join("\n\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([data], { type: "text/plain" }));
    link.download = "audiology-cpd.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    return;
  } else return;
  render();
  if (focus) $(focus).focus({ preventScroll: true });
});
main.onchange = (e) => {
  if (e.target.id === "filter")
    location.hash = route().split("-")[0] + "-" + e.target.value;
};
main.onsubmit = (e) => {
  e.preventDefault();
  const data = [...new FormData(e.target).values()].map((s) => s.trim());
  if (data.some((s) => !s)) {
    alert("Complete each field first.");
    return;
  }
  state.log.unshift(data);
  if (!save()) {
    state.log.shift();
    return;
  }
  render();
  $("#export").focus();
};
render();
