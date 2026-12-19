function diagram(i) {
  const [file, name, description, q, a, keys, modules] = anatomy[i];
  return (
    '<section class="panel diagram">' +
    tag("Anatomy • " + num(i + 1)) +
    "<h2>" +
    name +
    '</h2><a target="_blank" rel="noopener" href="assets/' +
    file +
    '.svg"><img width="820" height="460" src="assets/' +
    file +
    '.svg" alt="' +
    esc(description) +
    '">Open full-size diagram ↗</a><p>' +
    description +
    "</p>" +
    fold(q, esc(a)) +
    '<div class="flex actions">' +
    modules.map((n) => btn("m" + n, "Module " + num(n))).join("") +
    "</div>" +
    refs(keys) +
    "</section>"
  );
}
function clinical(n) {
  const [name, brief, explain, keys] = deepDive[n - 1];
  const images = anatomy
    .map(([f, t, , , , , ids], i) =>
      ids.includes(n) ? btn("anatomy-" + (i + 1), t) : "",
    )
    .join("");
  const tests = stations
    .map(([m, t], i) => (n === m ? btn("osce-" + (i + 1), "OSCE · " + t) : ""))
    .join("");
  const legal = law
    .map(([t, , , , , id], i) => (n === id ? btn("law-" + (i + 1), t) : ""))
    .join("");
  return panel(
    name,
    tag("Clinical reasoning") +
      "<p>" +
      brief +
      "</p>" +
      fold("Compare your reasoning", explain) +
      '<div class="flex actions">' +
      images +
      tests +
      legal +
      "</div>",
  );
}
function osce(i) {
  const [n, name, brief, cue, checks, safety, example, keys] = stations[i];
  return (
    '<div class="reader station">' +
    title(
      name,
      "Suggested practice time · 2 minutes to read, 6 minutes to respond, 2 minutes for feedback.",
      "OSCE preparation · " + num(i + 1) + " / " + stations.length,
    ) +
    '<div class="flex actions">' +
    btn("osce", "All stations") +
    '<button id="print">Print station</button></div>' +
    panel(
      "Candidate brief",
      "<p>" +
        brief +
        "</p><p><strong>Additional cue</strong> · " +
        cue +
        "</p>",
    ) +
    "<p>Talk through your answer before opening the review. Use fictional information only.</p>" +
    fold(
      "Examiner checklist and worked discussion",
      '<div class="rubric">' +
        checks
          .map(
            (t, j) =>
              '<label><input type="checkbox" data-point="' +
              j +
              '">' +
              esc(t) +
              "</label>",
          )
          .join("") +
        '</div><output aria-live="polite" id="score">0 of 4 points observed</output><div class="notice"><strong>Safety check</strong> · ' +
        safety +
        "</div><h3>One possible response</h3><p>" +
        example +
        "</p><p>Which point would you improve on a second attempt? Tick marks reset when you leave. My learning keeps the latest count and missed points. This is a study aid, not a competency assessment.</p>",
    ) +
    circuitLinks(i + 1) +
    '<div class="row actions">' +
    btn("downloads", "OSCE workbook") +
    btn("m" + n, "Related lesson") +
    btn(
      i === stations.length - 1 ? "osce" : "osce-" + (i + 2),
      i === stations.length - 1 ? "All stations" : "Next station →",
    ) +
    "</div>" +
    heading("Check the source") +
    refs(keys) +
    "</div>"
  );
}
function study(mode, index) {
  const i = index - 1;
  if (mode === "anatomy") {
    const one = !!anatomy[i];
    return (
      '<div class="reader">' +
      title(
        "Anatomy atlas",
        "Original teaching diagrams, simplified and not to scale. Open any illustration for a larger view.",
      ) +
      '<div class="flex actions">' +
      (one ? btn("anatomy", "All diagrams") : "") +
      btn("downloads", "Download atlas") +
      '<button id="print">Print diagrams</button></div>' +
      (one ? diagram(i) : anatomy.map((_, j) => diagram(j)).join("")) +
      "</div>"
    );
  }
  if (mode === "osce")
    return stations[i]
      ? osce(i)
      : title(
          "OSCE preparation",
          "50 fictional objective structured clinical examination stations. Practise explaining your decisions aloud, then use the checklist with a peer. These are independent exercises, not official examination criteria.",
        ) +
          btn("placement", "Practise in circuits") +
          stations
            .map(([n, name], j) =>
              item("osce-" + (j + 1), name, topics[n - 1][0], num(j + 1)),
            )
            .join("");
  if (mode === "law")
    return (
      '<div class="reader">' +
      title(
        "Legislation in practice",
        "England service examples with territorial scope shown for each topic. Check current law, organisational procedures and specialist advice for live decisions.",
      ) +
      (law[i] ? btn("law", "All legal topics") : "") +
      law
        .map(([t, area, rule, example, keys, n], j) =>
          law[i] && j !== i
            ? ""
            : panel(
                t,
                tag(area) +
                  "<p>" +
                  rule +
                  "</p>" +
                  fold("Apply it in clinic", example) +
                  refs(keys) +
                  btn("m" + n, "Related module"),
              ),
        )
        .join("") +
      "</div>"
    );
}
function reviewNotes() {
  return panel(
    "Targeted source review · 17 December 2026",
    '<p>The 21 original flags and three further pages on consumer rights, professional guidance and mediation were checked against the teaching points below. Earlier fingerprints cannot show exactly what text changed. The archived cochlear chapter has been replaced.</p><div class="notice">Independent clinical review pending. The ICO data minimisation guidance remains under review. Check the live version before changing information governance procedures.</div>' +
      Object.entries(review)
        .map(([k, text]) =>
          fold(
            sources[k][0] + " · " + sources[k][1],
            "<p>" + text + "</p>" + refs(k),
          ),
        )
        .join(""),
  );
}
function learningMatches(match) {
  return [
    [law, "law", "Legislation"],
    [anatomy, "anatomy", "Anatomy"],
    [stations, "osce", "OSCE"],
  ]
    .map(([rows, route, label]) =>
      rows
        .map((r, i) =>
          match(label + " " + r.flat().join(" "))
            ? item(route + "-" + (i + 1), r[route === "law" ? 0 : 1], label)
            : "",
        )
        .join(""),
    )
    .join("");
}
