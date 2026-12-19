// Build a public catalogue from explicit citations. Never ship hashes or raw responses.
export function catalogue(
  registry,
  {
    visualCases,
    sources,
    sourceKeys,
    topics,
    deepDive,
    chapters,
    chapterReading,
    stations,
    practiceDocs,
    procedures,
    procedureStudy,
    readingNotes,
    review,
    law,
    anatomy,
    bodies,
    fieldGuides,
    guidance,
    professional,
  },
) {
  const rows = new Map(
    registry.map(({ title, url, label }) => [
      url,
      { title, url, label, links: [], notes: [] },
    ]),
  );
  const add = (url, route, title) => {
    const row = rows.get(url);
    if (!row.links.some(([id]) => id === route)) row.links.push([route, title]);
  };
  const cite = (keys, route, title) =>
    keys.split(" ").forEach((k) => add(sources[k][2], route, title));
  cite(
    "culture9 bsl9 interpreters9 access bda",
    "deaf",
    "BSL and Deaf culture",
  );
  visualCases.forEach(([title, , , , , , , , , keys, p], i) => {
    cite(keys, "visual-" + (i + 1), title);
    if (p !== null) add(procedures[p][2], "visual-" + (i + 1), title);
  });
  chapters.forEach(([title, , , , , , , p], i) => {
    for (const [, , url] of chapterReading[i + 1] || [])
      add(url, "specialist-" + (i + 1), title);
    if (p !== null) add(procedures[p][2], "specialist-" + (i + 1), title);
  });
  cite("cpd profile12", "portfolio", "CPD portfolio");
  cite("conduct", "supervision", "Supervision and development");
  cite("practiceIndex", "practice", "BSA Practice Guidance");
  topics.forEach(([title], i) =>
    cite(
      sourceKeys(i) + " " + deepDive[i][3],
      "m" + (i + 1),
      "Core · " + title,
    ),
  );
  for (const [group, key, name, route, label] of [
    [chapters, 6, 0, "specialist", "Specialist"],
    [stations, 7, 1, "osce", "OSCE"],
    [law, 4, 0, "law", "Legislation"],
    [anatomy, 5, 1, "anatomy", "Anatomy"],
    [bodies, 3, 0, "bodies", "Organisation"],
    [fieldGuides, 4, 0, "pathways", "Pathway"],
  ]) {
    group.forEach((r, i) =>
      cite(
        r[key],
        route + "-" + (i + 1),
        (route === "specialist" && i >= 20 ? "Advanced" : label) +
          " · " +
          r[name],
      ),
    );
  }
  for (const [, , , keys] of [...guidance, ...professional])
    cite(keys, "standards", "Professional standards");
  for (const [k, note] of Object.entries(review))
    rows.get(sources[k][2]).notes.push(note);
  for (const [, url, note, pdf] of readingNotes) {
    const r = rows.get(url);
    r.notes.unshift(note);
    if (pdf) {
      r.pdf = pdf;
      const linked = rows.get(pdf);
      linked.page = url;
      linked.notes.push(note);
    }
  }
  for (const [group, prefix, start] of [
    [practiceDocs, "practice-", 1],
    [procedures, "p", 0],
  ]) {
    group.forEach(([title, , url], i) => {
      const r = rows.get(url);
      add(url, prefix + (i + start), title);
      if (r.pdf) add(r.pdf, prefix + (i + start), title);
      if (prefix === "p") {
        const [version, due] = procedureStudy[i];
        r.notes.unshift(version + " · Printed review date or policy · " + due);
      }
    });
  }
  return [...rows.values()];
}
