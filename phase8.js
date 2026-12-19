function updatesPage() {
  return (
    title("What’s changed", "19 December 2026 · Version 0.12.4") +
    panel(
      "Clinical teaching and exam review",
      "<p>Updated tinnitus and sudden hearing loss guidance, clarified infant tympanometry and revised the examination questions and OSCE workbook. Added specialist reading on vestibular testing.</p>" +
        btn("downloads", "Get the revised workbook"),
    ) +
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
      "Finding guidance",
      "<p>Search by publisher, document number or lesson. Follow the original links for current guidance and check the edition before use.</p>" +
        btn("watch", "Find a reference") +
        btn("contact-correction", "Report a correction"),
    ) +
    panel(
      "Earlier releases",
      "<p><strong>0.7</strong> · Placement circuits, specialist revision and progress tracking.</p>" +
        btn("placement", "Placement circuits") +
        "<p><strong>0.6</strong> · Twenty specialist lessons, worked cases and an expanded anatomy atlas.</p>" +
        btn("specialist", "Specialist modules") +
        "<p><strong>0.5</strong> · Learning dashboard, CPD portfolio, public lessons and source links.</p>" +
        btn("dashboard", "My learning"),
    )
  );
}
function sourceWatch() {
  const publishers = [...new Set(evidenceRows.map((r) => r.label))].sort();
  return (
    title(
      "Find a reference",
      "Search by title, publisher, document number or lesson. Check the publisher’s latest edition before use.",
    ) +
    btn("sources", "Source library") +
    btn("contact-correction", "Report an error") +
    '<section class="panel"><h2>Search references</h2><label>Search<input class="field" type="search" id="sourceText"></label><label>Publisher<select id="publisher"><option value="">All publishers</option>' +
    publishers.map((p) => "<option>" + esc(p) + "</option>").join("") +
    '</select></label><button id="clearSources">Clear filters</button><p id="sourceCount" role="status"></p></section><div id="sourceResults"></div>'
  );
}
function loadWatch() {
  const field = $("#sourceText"),
    publisher = $("#publisher");
  function filter() {
    const q = field.value.trim().toLowerCase();
    const rows = evidenceRows
      .filter(
        (r) =>
          (!publisher.value || publisher.value === r.label) &&
          [
            r.title,
            r.label,
            r.url,
            r.pdf,
            r.page,
            ...r.notes,
            ...r.links.map((x) => x[1]),
          ]
            .join(" ")
            .toLowerCase()
            .includes(q),
      )
      .sort((a, b) => a.title.localeCompare(b.title, "en"));
    $("#sourceCount").textContent =
      rows.length + " of " + evidenceRows.length + " references";
    $("#sourceResults").innerHTML =
      rows
        .map((r) =>
          fold(
            esc(r.label) + " · " + esc(r.title),
            ext(r.url, "Open original source") +
              (r.pdf ? ext(r.pdf, "Open linked PDF") : "") +
              (r.page ? ext(r.page, "Publisher page") : "") +
              r.notes.map((n) => "<p>" + esc(n) + "</p>").join("") +
              r.links.map(([id, t]) => item(id, esc(t))).join(""),
          ),
        )
        .join("") || "<p>Try another search or clear the filters.</p>";
  }
  field.oninput = publisher.onchange = filter;
  $("#clearSources").onclick = () => {
    field.value = publisher.value = "";
    filter();
    field.focus();
  };
  filter();
}
