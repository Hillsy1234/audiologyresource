const private12 = `<p class="notice">Use anonymous learning notes and evidence codes only. Leave out names, patient details and employer records. This browser profile and plain-text backups can expose your notes to others. Save before leaving.</p>`;
const actionLabels = [
  "Session date",
  "Skill or development goal",
  "Feedback or learning need",
  "Agreed action and responsibility",
  "Review date",
  "Evidence of progress or outcome",
];
const validDate12 = (s) =>
  typeof s === "string" &&
  /^\d{4}-\d\d-\d\d$/.test(s) &&
  Number.isFinite(Date.parse(s)) &&
  new Date(s).toISOString().slice(0, 10) === s;
function validPortfolio({ development, profileDraft: d }) {
  const text = (s, max) => typeof s === "string" && s.length <= max;
  return (
    Array.isArray(d) &&
    d.length === 4 &&
    (!d[0] || validDate12(d[0])) &&
    (!d[1] || validDate12(d[1])) &&
    d.slice(0, 2).every((s) => typeof s === "string") &&
    (!d[1] || d[0] <= d[1]) &&
    text(d[2], 8000) &&
    text(d[3], 24000) &&
    Array.isArray(development) &&
    development.every(
      (r) =>
        Array.isArray(r) &&
        r.length === 7 &&
        validDate12(r[0]) &&
        validDate12(r[4]) &&
        r[4] >= r[0] &&
        r.slice(0, 6).every((s) => text(s, 2000)) &&
        r.slice(1, 4).every((s) => s.trim()) &&
        typeof r[6] === "boolean" &&
        (!r[6] || r[5].trim()),
    )
  );
}
function commit12(field, value) {
  const old = state[field];
  state[field] = value;
  if (save()) return true;
  state[field] = old;
  return false;
}
function profileEntries([start, end]) {
  return state.log
    .filter(([day]) => (!start || day >= start) && (!end || day <= end))
    .sort((a, b) => a[0].localeCompare(b[0]));
}
function wordCount12(s) {
  return s.match(/\S+/g)?.length || 0;
}
function profileReport(d) {
  const entries = profileEntries(d);
  return [
    "CPD profile • personal draft",
    `${d[0] || "Earliest entry"} – ${d[1] || "Latest entry"}`,
    "1. Summary of practice",
    d[2] || "To complete",
    "2. Dated activity list",
    entries.map((r) => r[0] + " · " + r[1]).join("\n") ||
      "No activities recorded",
    "3. Personal statement",
    d[3] || "To complete",
    "4. Evidence references for review",
    entries
      .map((r) => r[0] + " · " + r[1] + " — " + (r[8] || "No reference"))
      .join("\n") || "No references",
    "Check supporting evidence against activities discussed in your statement. Files are not attached.",
  ].join("\n\n");
}
function profileReview(d) {
  const entries = profileEntries(d);
  const types = new Set(
    entries.map((r) => r[5]?.trim().toLowerCase()).filter(Boolean),
  );
  const mapped = standards5
    .map(
      (t, i) =>
        `<li>${t} · ${entries.filter((r) => r[10]?.split(", ").includes(String(i + 1))).length}</li>`,
    )
    .join("");
  return (
    panel(
      "Evidence review",
      `<p>${entries.length} activities · ${types.size} learning types · ${entries.filter((r) => !r[8]?.trim()).length} without an evidence reference · ${entries.filter((r) => !r[9]?.trim()).length} without a recorded impact</p><p>Your own links to the five HCPC CPD standards are shown below. Counts cannot establish compliance.</p><ol>${mapped}</ol>` +
        btn("cpd", "Add or edit reflections"),
    ) +
    panel(
      "Draft for review",
      `<div class="saved">${esc(profileReport(d))}</div>`,
    )
  );
}
function profilePage() {
  const d = state.profileDraft;
  return (
    title(
      "Professional portfolio",
      "Prepare a draft from your CPD log. Check your own registration route and the instructions for your audit period. Nothing is submitted here.",
    ) +
    '<div class="no-print">' +
    btn("supervision", "Supervision & goals") +
    btn("cpd", "CPD log") +
    btn("dashboard", "Back up records") +
    private12 +
    fold(
      "How to prepare an HCPC profile",
      `<p>Describe your current role, list activities in date order and explain your learning in your own words. Use specific examples to show what changed for your practice and for service users. Explain gaps of three consecutive months or more in the statement.</p><p>Check every activity you discuss has relevant supporting evidence. Keep actual documents in an approved system. Remove identifying details before sharing. The export includes all references for the chosen period so you can select the relevant ones.</p>` +
        refs("cpd profile12"),
    ) +
    `<form class="panel" id="profile12"><h2>Prepare your draft</h2><p>Leave dates blank to include the whole log. Save to refresh the activity list and preview.</p><div class="grid">${["From", "Through"].map((s, i) => `<label>${s}<input class="field" name="part" type="date" value="${esc(d[i])}"></label>`).join("")}</div>` +
    ["Summary of recent work and practice", "Personal statement"]
      .map(
        (s, i) =>
          `<label>${s}<textarea name="part" class="field" rows="${i ? 9 : 4}" maxlength="${i ? 24000 : 8000}" aria-describedby="words${i}">${esc(d[i + 2])}</textarea></label><p id="words${i}">${countLabel(d[i + 2], i)}</p>`,
      )
      .join("") +
    `<div class="flex"><button class="primary">Save and preview</button><button value="download">Save and export draft</button><button value="print">Save and print</button><button type="button" id="clear12">Clear draft</button></div><p role="status" id="draftStatus"></p></form></div><div id="review12">${profileReview(d)}</div>`
  );
}
function countLabel(s, i) {
  const n = wordCount12(s),
    max = i ? 1500 : 500;
  return `${n} words · HCPC maximum ${max}${n > max ? " · Shorten before submitting" : ""}`;
}
const practice12 = [
  [
    "Scope and delegation",
    "You are asked to supervise a test you have only observed.",
    "Identify the limit of your experience. Ask who can take responsibility today and what observation and feedback you need before taking on the task.",
    "Arrange an observed session and agree how competence will be reviewed.",
    1,
  ],
  [
    "Accessible communication",
    "A person cannot follow spoken instructions in the assessment room.",
    "Ask which support would work. Discuss how to check understanding and whether the assessment needs to pause.",
    "Review a fictional appointment plan with an access checklist.",
    5,
  ],
  [
    "Disagreement about a result",
    "A colleague would issue a report despite inconsistent responses.",
    "Separate what you observed from your interpretation. Agree how to describe uncertainty and who will arrange further assessment.",
    "Compare two anonymised reporting examples against the local procedure.",
    7,
  ],
  [
    "Device verification",
    "A fitting record contains a target but no measurement conditions.",
    "Discuss what can be concluded from the record. Identify missing information and the route for checking it with the team.",
    "Audit the completeness of a fictional verification record.",
    11,
  ],
  [
    "Paediatric teamwork",
    "Family observations differ from a short clinic observation.",
    "Explain how each source contributes. Agree what further information is needed, who will seek it and how the family will receive the plan.",
    "Rehearse a plain-language explanation with a supervisor.",
    14,
  ],
  [
    "Responding to a concern",
    "A handover for a potentially urgent presentation is unconfirmed.",
    "Use the current escalation route immediately. Identify who is responsible for confirming receipt and recording the outcome.",
    "Walk through the local escalation policy using a fictional example.",
    18,
  ],
  [
    "Information sharing",
    "An external request asks for the complete clinical file.",
    "Clarify the request, authority and purpose. Consult the information governance lead where uncertain before releasing information.",
    "Discuss how to justify and record what information is necessary.",
    19,
  ],
  [
    "Quality improvement",
    "Several equipment checks have incomplete records.",
    "Raise the gap through the service process and check whether testing can proceed safely. Agree a measure and a review date.",
    "Review a sample of fictional check sheets and repeat after a process change.",
    20,
  ],
];
function actionForm(i = -1) {
  const row = state.development[i] || [];
  return (
    `<form class="panel" id="action12" data-index="${i}"><h2>${row.length ? "Edit" : "New"} supervision or development action</h2>` +
    actionLabels
      .map(
        (s, k) =>
          `<label>${s}${k === 5 ? " · required to close" : ""}` +
          ([0, 4].includes(k)
            ? `<input class="field" type="date" name="part" value="${esc(row[k] || "")}" required>`
            : `<textarea class="field" name="part" maxlength="2000" ${k === 5 ? "" : "required"}>${esc(row[k] || "")}</textarea>`) +
          "</label>",
      )
      .join("") +
    `<label><input type="checkbox" name="closed" ${row[6] ? "checked" : ""}> Completed and reviewed</label><div class="flex"><button class="primary">Save action</button>${row.length ? '<button type="button" data-modify="-1">Cancel edit</button>' : ""}</div><p role="status"></p></form>`
  );
}
function actionList() {
  const now = new Date(),
    today = new Date(now - now.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
  const items = state.development
    .map((r, i) => [r, i])
    .sort(
      ([a], [b]) => Number(a[6]) - Number(b[6]) || a[4].localeCompare(b[4]),
    );
  return (
    heading("Actions and reviews · " + items.length) +
    items
      .map(([r, i]) =>
        panel(
          esc(r[1]),
          tag(
            r[6]
              ? "Completed"
              : r[4] < today
                ? "Overdue"
                : r[4] === today
                  ? "Due today"
                  : "Open",
          ) +
            `<p>Review · ${esc(r[4])}</p>` +
            [0, 2, 3, 5]
              .filter((k) => r[k])
              .map(
                (k) =>
                  `<p class="saved"><strong>${actionLabels[k]}</strong>\n${esc(r[k])}</p>`,
              )
              .join("") +
            `<div class="flex no-print"><button data-modify="${i}">Edit or review</button><button data-remove-action="${i}">Delete action</button></div>`,
        ),
      )
      .join("")
  );
}
function supervisionPage() {
  return (
    title(
      "Supervision & goals",
      "Agree what to practise, how you will know it helped and when to review it. Use local procedures for live concerns immediately.",
    ) +
    '<div class="no-print">' +
    btn("portfolio", "Professional portfolio") +
    btn("cpd", "Record learning in CPD") +
    btn("placement", "Placement circuits") +
    heading("Professional practice discussions") +
    `<p>Choose a fictional prompt. Before supervision, identify a question. During the discussion, agree who will act. At review, compare the outcome with your original aim.</p>` +
    practice12
      .map(([name, brief, guide, action, n]) =>
        fold(
          name,
          `<p>${brief}</p><p>${guide}</p><p><strong>Possible goal</strong> · ${action}</p>` +
            mod(n),
        ),
      )
      .join("") +
    refs("conduct cpd") +
    private12 +
    `<div id="editor12">${actionForm()}</div><p id="actionStatus" role="status"></p><button id="print">Print saved actions</button></div><div id="actions12">${actionList()}</div>`
  );
}
document.addEventListener("input", (e) => {
  if (!e.target.matches("#profile12 textarea")) return;
  const i = e.target.getAttribute("aria-describedby") === "words1" ? 1 : 0;
  $("#words" + i).textContent = countLabel(e.target.value, i);
});
document.addEventListener("submit", (e) => {
  const f = e.target;
  if (!["profile12", "action12"].includes(f.id)) return;
  e.preventDefault();
  const data = new FormData(f),
    parts = data.getAll("part").map((s) => s.trim());
  if (f.id === "profile12") {
    if (!validPortfolio({ ...state, profileDraft: parts })) {
      $("#draftStatus").textContent =
        "Check the date range. The start must be on or before the end.";
      return;
    }
    if (!commit12("profileDraft", parts)) return;
    $("#review12").innerHTML = profileReview(parts);
    $("#draftStatus").textContent = "Draft saved on this browser.";
    if (e.submitter?.value === "download")
      downloadFile("cpd-profile-draft.txt", profileReport(parts), "text/plain");
    if (e.submitter?.value === "print") window.print();
    return;
  }
  const rows = state.development.slice(),
    i = +f.dataset.index;
  parts.push(data.has("closed"));
  if (i < 0) rows.unshift(parts);
  else rows[i] = parts;
  if (!validPortfolio({ ...state, development: rows })) {
    f.querySelector("[role=status]").textContent =
      "Complete the goal, feedback and action. Check the review date follows or matches the session. Include an outcome to close the action.";
    return;
  }
  if (commit12("development", rows)) {
    render();
    $("#actionStatus").textContent = "Action saved on this browser.";
    $("#action12 input").focus();
  }
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (
    b.id === "clear12" &&
    confirm(
      "Clear this draft and date range? Your CPD log and actions will stay.",
    ) &&
    commit12("profileDraft", ["", "", "", ""])
  )
    render();
  if (b.dataset.modify !== undefined) {
    $("#editor12").innerHTML = actionForm(+b.dataset.modify);
    $("#action12 input").focus();
  }
  if (
    b.dataset.removeAction !== undefined &&
    confirm("Delete this action? Unsaved action edits will also be cleared.")
  ) {
    const rows = state.development.slice();
    rows.splice(+b.dataset.removeAction, 1);
    if (commit12("development", rows)) render();
  }
});
