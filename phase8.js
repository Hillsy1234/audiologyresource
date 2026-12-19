function updatesPage() {
  return (
    title("What’s changed", "19 December 2026 · Version 0.12.2") +
    panel(
      "Educational use only",
      "<p>" +
        educationalDisclaimer +
        "</p>" +
        btn("about", "About the resource"),
    ) +
    panel(
      "Professional portfolio",
      "<p>Plan supervision, track development actions and use dated reflections to prepare a personal CPD profile with evidence references.</p>" +
        btn("portfolio", "Open portfolio"),
    ) +
    panel(
      "Student & exam hub",
      "<p>500 knowledge questions, two mock papers, 150 cases and 50 OSCE stations. Practise calculations and written answers or follow a revision plan.</p>" +
        btn("hub", "Start revising"),
    ) +
    panel(
      "20 advanced modules",
      "<p>Explore 60 lessons across three levels. Work through new cases and revision questions, then take the recording exercises to supervision. Existing progress is preserved.</p>" +
        btn("advanced", "Open advanced modules"),
    ) +
    panel(
      "Visual learning and access",
      "<p>14 fictional examples now pair charts and diagrams with clinical reasoning, sample notes and plain language. New reading preferences, illustrated summaries and BSL resources are available from the menu.</p>" +
        btn("visual", "Explore the cases") +
        " " +
        btn("access", "Reading settings"),
    ) +
    panel(
      "Source review",
      "<p>All 135 links matched the release baselines on the final scan. We checked three outstanding questions against the publishers again. The two BSA documents are still listed as current. Their dates remain inconsistent. The ICO still marks its data minimisation guidance as under review.</p>" +
        btn("watch-open", "See the three open checks") +
        " " +
        btn("checks", "Read the December review"),
    ) +
    panel(
      "How to use the evidence register",
      "<p>Search by publisher, document number or lesson. Open a result to compare the original document with its review note and linked teaching material. Download the filtered results for supervision or reporting corrections.</p><p>The scheduled monitor compares text and files. A difference prompts a check. Only a reviewed edit changes the lessons.</p>" +
        btn("watch", "Explore the register") +
        " " +
        btn("contact-correction", "Report a correction"),
    ) +
    panel(
      "Earlier releases",
      "<p><strong>0.7</strong> · Placement circuits, specialist revision and progress tracking. BSA listing checks resolved 14 of 17 flags.</p>" +
        btn("placement", "Placement circuits") +
        "<p><strong>0.6</strong> · Twenty specialist lessons, worked cases and an expanded anatomy atlas.</p>" +
        btn("specialist", "Specialist modules") +
        "<p><strong>0.5</strong> · Learning dashboard, CPD portfolio, public lessons and daily link monitoring.</p>" +
        btn("dashboard", "My learning"),
    )
  );
}
function sourceWatch() {
  return (
    title(
      "Evidence register",
      "Search the monitored sources, see which lessons cite them and check what needs follow-up. A website change alone cannot establish a change in guidance.",
    ) +
    '<div class="flex">' +
    btn("updates", "What’s changed") +
    btn("checks", "Editorial decisions") +
    btn("contact-correction", "Report an error") +
    '</div><div id="watch"></div>'
  );
}
function reportCsv(rows) {
  const quote = (v) => {
    const s = String(v ?? "");
    return (
      '"' + (/^[\s]*[=+@-]/.test(s) ? "'" : "") + s.replaceAll('"', '""') + '"'
    );
  };
  return [
    [
      "Publisher",
      "Source",
      "URL",
      "Editorial status",
      "Scheduled status",
      "Scheduled check UTC",
      "Release check UTC",
      "Review notes",
      "Related learning",
    ],
    ...rows.map((r) => [
      r.label,
      r.title,
      r.url,
      editorialLabel(r),
      r.status,
      r.scheduledAt,
      r.checked,
      r.notes.join(" | "),
      r.links
        .map(([id, name]) => name + " " + location.origin + "/#" + id)
        .join(" | "),
    ]),
  ]
    .map((row) => row.map(quote).join(","))
    .join("\r\n");
}
function editorialLabel(r) {
  return r.pending
    ? "Open check"
    : r.relatedFlag
      ? "Linked to open check"
      : r.notes.length
        ? "Reading note"
        : "No open flag";
}
function loadWatch() {
  const dest = $("#watch"),
    labels = {
      initial: "Awaiting first scheduled check",
      unavailable: "Live status unavailable",
      changed: "Difference detected",
      unresolved: "Could not verify",
      unchanged: "Matches baseline",
    };
  const publishers = [...new Set(evidenceRows.map((r) => r.label))].sort();
  const groupOptions = [
    ["all", "All sources"],
    ["open", "Open editorial checks"],
    ["alert", "Scheduled alerts"],
    ["stale", "Over 36 hours old"],
    ["initial", "Awaiting first check"],
    ["pdf", "PDF documents"],
  ];
  const initial = route() === "watch-open" ? "open" : "all";
  dest.innerHTML =
    '<div class="panel"><h2>Daily coverage</h2><p id="coverage" role="status">Checking the scheduled service…</p><div class="flex"><button id="showOpen">Open checks · ' +
    evidenceRows.filter((r) => r.pending).length +
    '</button><button id="showAlerts" disabled>Scheduled alerts</button><button id="refreshStatus">Refresh status</button></div></div>' +
    '<div class="registerFilters"><label>Search sources<input type="search" class="field" id="sourceText" placeholder="Try masking or OD104-98"></label><label>Publisher<select id="publisher"><option value="">All publishers</option>' +
    publishers.map((s) => "<option>" + esc(s) + "</option>").join("") +
    '</select></label><label>Show<select id="sourceGroup">' +
    groupOptions
      .map(
        ([key, label]) => '<option value="' + key + '">' + label + "</option>",
      )
      .join("") +
    "</select></label></div>" +
    '<div class="row heading"><strong role="status" id="sourceCount"></strong><div class="flex"><button id="clearSources">Clear filters</button><button id="exportSources">Download CSV</button></div></div><div id="sourceResults"></div>';
  const input = $("#sourceText"),
    group = $("#sourceGroup"),
    publisher = $("#publisher"),
    coverage = $("#coverage"),
    alerts = $("#showAlerts"),
    refresh = $("#refreshStatus"),
    exporter = $("#exportSources"),
    results = $("#sourceResults"),
    count = $("#sourceCount");
  group.value = initial;
  let rows = evidenceRows.map((r) => ({ ...r, status: "unavailable" })),
    visible = [];
  const alertRow = (r) => ["changed", "unresolved"].includes(r.status);
  const display = () => {
    const terms = input.value.trim().toLowerCase().split(/\s+/);
    visible = rows
      .filter(
        (r) =>
          (!publisher.value || r.label === publisher.value) &&
          {
            all: true,
            open: r.pending,
            alert: alertRow(r),
            stale: r.stale,
            initial: r.status === "initial",
            pdf: /\.pdf$/i.test(r.url),
          }[group.value] &&
          terms.every((word) =>
            [r.title, r.label, r.url, ...r.notes, ...r.links.map((l) => l[1])]
              .join(" ")
              .toLowerCase()
              .includes(word),
          ),
      )
      .sort(
        (a, b) =>
          Number(b.pending) - Number(a.pending) ||
          Number(alertRow(b)) - Number(alertRow(a)) ||
          a.title.localeCompare(b.title),
      );
    count.textContent = visible.length + " of " + rows.length + " sources";
    exporter.disabled = !visible.length;
    results.innerHTML =
      visible
        .map((r) =>
          fold(
            esc(r.label + " · " + r.title) +
              '<span class="quiet">' +
              esc(
                editorialLabel(r) +
                  " · " +
                  labels[r.status] +
                  (r.stale ? " · Overdue" : ""),
              ) +
              "</span>",
            "<p>" +
              ext(r.url, "Publisher source") +
              (r.pdf ? " · " + ext(r.pdf, "Linked PDF") : "") +
              (r.page ? " · " + ext(r.page, "Publication page") : "") +
              "</p>" +
              "<p>Release check · " +
              esc(new Date(r.checked).toUTCString()) +
              (r.scheduledAt
                ? "<br>Scheduled check · " +
                  esc(new Date(r.scheduledAt).toUTCString())
                : "") +
              "</p>" +
              r.notes.map((note) => "<p>" + esc(note) + "</p>").join("") +
              (r.links.length
                ? "<h3>Related learning</h3>" +
                  r.links.map(([id, name]) => item(id, esc(name))).join("")
                : "") +
              btn("contact-correction", "Report a correction"),
          ),
        )
        .join("") || "<p>No matching sources. Try clearing the filters.</p>";
  };
  function filterBy(key) {
    input.value = publisher.value = "";
    group.value = key;
    display();
  }
  input.oninput = publisher.onchange = group.onchange = display;
  $("#clearSources").onclick = () => filterBy("all");
  $("#showOpen").onclick = () => filterBy("open");
  alerts.onclick = () => filterBy("alert");
  exporter.onclick = () =>
    downloadFile(
      "audiology-source-review.csv",
      "\uFEFF" + reportCsv(visible),
      "text/csv;charset=utf-8",
    );
  async function update() {
    refresh.disabled = true;
    try {
      const response = await fetch("/.netlify/functions/source-status", {
        signal: AbortSignal.timeout(10000),
        cache: "no-store",
      });
      if (!response.ok) throw Error();
      const current = new Map((await response.json()).map((r) => [r.url, r]));
      if (!dest.isConnected) return;
      rows = evidenceRows.map((r) => {
        const record = current.get(r.url);
        if (
          !record ||
          !Object.hasOwn(labels, record.status) ||
          !Number.isFinite(Date.parse(record.checked))
        )
          throw Error();
        return {
          ...r,
          status: record.status,
          scheduledAt: record.scheduled ? record.checked : "",
          stale: Date.now() - Date.parse(record.checked) > 36 * 3600000,
        };
      });
      const n = rows.filter(alertRow).length;
      coverage.textContent =
        rows.filter((r) => r.scheduledAt).length +
        " of " +
        rows.length +
        " links checked by the scheduled service. " +
        rows.filter((r) => r.stale).length +
        " over 36 hours old. Each batch runs once a day. Release checks and editorial decisions are recorded separately.";
      alerts.disabled = false;
      alerts.textContent = "Scheduled alerts · " + n;
    } catch {
      if (!dest.isConnected) return;
      rows = evidenceRows.map((r) => ({ ...r, status: "unavailable" }));
      alerts.disabled = true;
      alerts.textContent = "Scheduled alerts unavailable";
      coverage.textContent =
        "Live monitoring is unavailable. You can still search and export the release checks. Refresh to try again.";
    }
    refresh.disabled = false;
    display();
  }
  refresh.onclick = update;
  display();
  update();
}
