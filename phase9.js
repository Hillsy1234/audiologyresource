const chartSpec = {
  audio: [
    "Hz",
    [250, 500, 1000, 2000, 4000, 8000],
    "Threshold · dB HL",
    [0, 20, 40, 60, 80, 100],
    "Right · air",
    "Left · air",
  ],
  gap: [
    "Hz",
    [500, 1000, 2000, 4000],
    "Threshold · dB HL",
    [0, 20, 40, 60, 80],
    "Left air",
    "Left bone · masked",
  ],
  unmasked: [
    "Hz",
    [500, 1000, 2000, 4000],
    "Threshold · dB HL",
    [0, 20, 40, 60, 80],
    "Left air",
    "Bone · not masked",
  ],
  tymp: [
    "daPa",
    Array.from({ length: 11 }, (_, i) => i * 50 - 300),
    "Compensated volume · mL",
    [1, 0.8, 0.6, 0.4, 0.2, 0],
    "226 Hz probe",
  ],
  rem: [
    "Hz",
    [250, 500, 1000, 2000, 4000, 6000],
    "Output · dB SPL",
    [100, 90, 80, 70, 60, 50],
    "Target",
    "Measured",
  ],
  speech: [
    "Condition",
    ["Quiet", "+5 dB SNR"],
    "Words correct · %",
    [100, 80, 60, 40, 20, 0],
    "Score",
  ],
  abr: [
    "ms",
    Array.from({ length: 21 }, (_, i) => i / 2),
    "Amplitude · µV",
    [0.3, 0.2, 0.1, 0, -0.1, -0.2, -0.3],
    "Run 1",
    "Run 2",
  ],
  oae: [
    "Hz · f2",
    [1000, 2000, 3000, 4000],
    "Level · dB SPL",
    [10, 5, 0, -5, -10, -15],
    "Emission",
    "Noise floor",
  ],
};
function clinicalGraphic([kind, ...series], desc, preview = false) {
  const svg = (body) =>
    '<svg role="img" aria-label="' +
    esc(desc) +
    '" viewBox="0 0 660 374" class="plot9" xmlns="http://www.w3.org/2000/svg">' +
    body +
    "</svg>";
  if (kind === "ear")
    return svg(
      [155, 505]
        .map(
          (x, i) =>
            `<g transform="translate(${x} 163)"><circle r="130" fill="#694239"/><circle r="116" fill="#dd9776"/><ellipse rx="94" ry="107" transform="rotate(24)" fill="#ede5d4" stroke="#8b5041" stroke-width="6"/><path d="M-41 -78 Q-18 -54 3 4" fill="none" stroke="#ad795c" stroke-width="17" stroke-linecap="round"/><circle cx="4" cy="6" r="10" fill="#996547"/><path d="M12 15L60 47L34 75Z" fill="#fffdf6"/>${i ? '<path d="M-111 24 Q-66 -57 -2 14 Q46 35 92 4 Q101 87 29 111 Q-74 140 -111 24Z" fill="#96511b" stroke="#683719" stroke-width="4"/><path d="M-70 20Q-19 56 23 40M-30 87Q12 61 52 64" stroke="#cd8c3d" stroke-width="12" fill="none"/>' : ""}<text y="180" text-anchor="middle">${i ? "B · Partial view" : "A · Clear view"}</text></g>`,
        )
        .join(""),
    );
  if (kind === "aid")
    return svg(
      `<path d="M57 260Q27 74 148 65Q235 64 212 142L169 184L139 298Q70 343 57 260Z" fill="#b0dedb" stroke="#174655" stroke-width="5"/><path d="M193 80Q273 47 300 139" stroke="#457583" stroke-width="25" fill="none"/><path d="M300 139C324 238 389 101 455 178" fill="none" stroke="#77b7ba" stroke-width="17"/><path d="M440 127Q476 90 519 134L541 161L613 167L618 237L536 241Q478 304 432 256Q401 234 440 127Z" fill="#f3c6a3" stroke="#713e29" stroke-width="4"/><path d="M444 169Q475 195 615 189" fill="none" stroke="#13596a" stroke-width="12"/><path d="M439 241L616 222" stroke="#824321" stroke-width="9"/><g fill="#174655"><circle cx="131" cy="94" r="11"/><rect x="102" y="156" width="47" height="50" rx="5"/><rect x="168" y="96" width="27" height="36" rx="5"/></g><path d="M131 94V47H70M253 75V45M375 168V103M502 133V52M571 188V100M539 226V312M126 180L240 180M176 128L216 239" stroke="currentColor" stroke-width="2" fill="none"/><g text-anchor="middle"><text x="86" y="35">Microphone</text><text x="250" y="36">Hook</text><text x="368" y="93">Tubing</text><text x="509" y="43">Earmould</text><text x="572" y="91">Bore</text><text x="539" y="339">Vent</text><text x="256" y="172">Processor</text><text x="224" y="265">Receiver</text></g>`,
    );
  const [unit, labels, scale, ticks, one, two] = chartSpec[kind];
  const x = (i) =>
      kind === "speech" ? 218 + i * 270 : 84 + (i * 530) / (labels.length - 1),
    y = (v) => 72 + ((v - ticks[0]) * 213) / (ticks.at(-1) - ticks[0]);
  const mark = (i, a, b) =>
    ["gap", "unmasked"].includes(kind)
      ? i
        ? `<path d="M${a} ${b - 7}l7 7l-7 7l-7 -7Z" fill="var(--panel)"/>`
        : `<rect x="${a - 6}" y="${b - 6}" width="12" height="12" fill="var(--panel)"/>`
      : i
        ? `<path d="M${a - 6} ${b - 6}l12 12m0 -12l-12 12" />`
        : `<circle cx="${a}" cy="${b}" r="6" fill="var(--panel)"/>`;
  const graph = svg(
    `<text x="22" y="32">${scale}</text>` +
      ticks
        .map(
          (v) =>
            `<text x="62" y="${y(v) + 6}" text-anchor="end">${v}</text><path d="M78 ${y(v)}H628" stroke="currentColor" opacity=".22"/>`,
        )
        .join("") +
      labels
        .map((l, i) =>
          labels.length > 8 && i % (kind === "abr" ? 4 : 2)
            ? ""
            : `<text x="${x(i)}" y="316" text-anchor="middle">${l}</text><path d="M${x(i)} 66V292" stroke="currentColor" opacity=".13"/>`,
        )
        .join("") +
      `<text x="350" y="358" text-anchor="middle">${unit}</text>` +
      series
        .map(
          (a, i) =>
            `<g stroke="var(--plot${i})" stroke-width="3" fill="none">` +
            (kind === "speech"
              ? a
                  .map(
                    (v, k) =>
                      `<rect x="${x(k) - 50}" y="${y(v)}" width="100" height="${285 - y(v)}" fill="var(--plot0)"/>`,
                  )
                  .join("")
              : `<polyline stroke-dasharray="${i ? "9 5" : "none"}" points="${a.map((v, j) => x(j) + "," + y(v)).join(" ")}"/>` +
                (["tymp", "abr"].includes(kind)
                  ? ""
                  : a.map((v, j) => mark(i, x(j), y(v))).join(""))) +
            "</g>",
        )
        .join(""),
  );
  const key =
    series.length === 2
      ? '<p class="legend9">' +
        esc(one) +
        " · solid &nbsp; / &nbsp; " +
        esc(two) +
        " · dashed</p>" +
        (["gap", "unmasked", "rem", "oae"].includes(kind)
          ? "<small>Illustrative symbols and evenly spaced frequency labels. Use the key shown here.</small>"
          : "")
      : "";
  const table =
    '<table class="values9"><caption>' +
    esc(scale) +
    "</caption><thead><tr>" +
    [unit, one, two]
      .filter(Boolean)
      .map((v) => '<th scope="col">' + esc(v) + "</th>")
      .join("") +
    "</tr></thead><tbody>" +
    labels
      .map(
        (v, i) =>
          '<tr><th scope="row">' +
          esc(v) +
          "</th>" +
          series.map((a) => "<td>" + a[i] + "</td>").join("") +
          "</tr>",
      )
      .join("") +
    "</tbody></table>";
  return (
    graph + key + (preview ? "" : fold("Read the values as a table", table))
  );
}
function visualLink(i) {
  const [t, g] = visualCases[i];
  return item("visual-" + (i + 1), esc(t), esc(g), num(i + 1));
}
function visuals(n) {
  if (!visualCases[n - 1])
    return (
      title(
        "Clinical interpretation",
        "Read a fictional result, check the values and compare your reasoning with a worked example. These are teaching illustrations, not diagnostic tools.",
      ) +
      '<div class="notice">Start with the test conditions. Compare like with like and identify what is missing before explaining a pattern. Use current procedures and supervision.</div>' +
      heading("Compare findings") +
      [
        [
          "Air thresholds",
          "Similar levels at each pitch",
          "Louder sounds needed at higher pitches",
          1,
          2,
        ],
        [
          "226 Hz tympanometry",
          "Clear peak near zero",
          "No discernible peak",
          6,
          7,
        ],
        [
          "Air and bone",
          "Confirmed ear-specific gap",
          "Bone response with unknown side",
          4,
          5,
        ],
      ]
        .map(([t, a, b, i, j]) =>
          panel(
            t,
            '<div class="compare9">' +
              [i, j]
                .map(
                  (k, p) =>
                    '<a href="#visual-' +
                    k +
                    '">' +
                    clinicalGraphic(
                      visualCases[k - 1][11],
                      visualCases[k - 1][4],
                      true,
                    ) +
                    esc(p ? b : a) +
                    "</a>",
                )
                .join("") +
              "</div>",
          ),
        )
        .join("") +
      heading("All 14 worked examples") +
      visualCases.map((_, i) => visualLink(i)).join("") +
      btn("easy", "Easy Read summaries")
    );
  const [name, group, m, q, see, meaning, next, record, plain, keys, p, data] =
    visualCases[n - 1];
  return (
    '<div class="reader">' +
    title(esc(name), esc(q), esc(group) + " · Fictional example " + num(n)) +
    '<div class="flex">' +
    btn("visual", "All examples") +
    '<button id="print">Print example</button></div><figure class="panel figure9">' +
    clinicalGraphic(data, see) +
    "<figcaption>" +
    esc(see) +
    "</figcaption></figure>" +
    panel("What might this mean?", "<p>" + esc(meaning) + "</p>") +
    panel("What else would you check?", "<p>" + esc(next) + "</p>") +
    panel("Example record", "<p>" + esc(record) + "</p>") +
    panel("In plain English", "<p>" + esc(plain) + "</p>") +
    heading("Related learning") +
    mod(m) +
    (p === null ? "" : proc(p)) +
    refs(keys) +
    btn("sources","Source library") +
    " " +
    btn(
      n < visualCases.length ? "visual-" + (n + 1) : "visual",
      n < visualCases.length ? "Next example" : "All examples",
    ) +
    "</div>"
  );
}
function accessPage() {
  return (
    title(
      "Accessibility and reading settings",
      "Choose how the resource looks on this browser. These settings also apply to the learning index and its lessons.",
    ) +
    panel(
      "Reading preferences",
      '<label>Text size<select id="text9">' +
        [100, 115, 130, 150]
          .map(
            (v) =>
              '<option value="' +
              v +
              '" ' +
              (readingPrefs.size === v ? "selected" : "") +
              ">" +
              v +
              "%</option>",
          )
          .join("") +
        '</select></label><div class="rubric">' +
        [
          ["spacing", "More space between lines, letters and words"],
          ["contrast", "High contrast"],
          ["motion", "Reduce motion"],
        ]
          .map(
            ([key, label]) =>
              '<label><input type="checkbox" data-pref="' +
              key +
              '" ' +
              (readingPrefs[key] ? "checked" : "") +
              ">" +
              label +
              "</label>",
          )
          .join("") +
        '</div><p>Preview · A hearing test checks which sounds you can hear.</p><button id="reset9">Reset reading preferences</button> <span id="saved9" role="status"></span>',
    ) +
    panel(
      "Ways to learn",
      btn("easy", "Easy Read summaries") +
        " " +
        btn("deaf", "BSL and Deaf culture") +
        "<p>Use Tab to move between controls and Enter to open a link. Space opens a selected section. Escape closes the mobile menu. Press / outside a text field to search. Use the first link on the page to skip to the main content.</p>",
    ) +
    panel(
      "Accessibility statement",
      "<p>Daily Mindset Moments CIC · 19 December 2026</p><p>We aim to make lessons usable with a keyboard, zoom and assistive technology. The visual library includes descriptions and tables for numeric plots. You can use browser zoom alongside these controls. Your device’s reduced motion preference also applies.</p><p>We have not established full WCAG conformance. Detailed illustrations can be difficult to see on small screens. Downloadable PDFs and external documents may not work with every screen reader. Use the online anatomy atlas and OSCE pages as alternatives. The Easy Read material is a first draft for feedback.</p><p>Use Contact Us to tell us about a barrier or request another format. Include the page name and what you were trying to do. Leave out patient details.</p>" +
        btn("contact", "Contact Us"),
    )
  );
}
function saveReading() {
  applyReading();
  const status = $("#saved9");
  try {
    localStorage.setItem("audiology-reading", JSON.stringify(readingPrefs));
    status.textContent = "Saved on this browser.";
  } catch {
    status.textContent =
      "Applied for this visit. Browser storage is unavailable.";
  }
}
document.addEventListener("change", (e) => {
  if (e.target.id === "text9") readingPrefs.size = Number(e.target.value);
  else if (e.target.dataset.pref)
    readingPrefs[e.target.dataset.pref] = e.target.checked;
  else return;
  saveReading();
});
document.addEventListener("click", (e) => {
  if (e.target.id === "reset9") {
    readingPrefs = { size: 100 };
    render();
    saveReading();
    $("#reset9").focus();
  }
});
function easyPage() {
  return (
    title(
      "Easy Read · Hearing checks",
      "Short explanations with pictures. Choose a topic to read with someone or on your own.",
    ) +
    [
      [
        "ear",
        "How do we hear?",
        "Sound travels into the ear.",
        "The ear sends messages to the brain.",
        "The brain helps us make sense of sound.",
        2,
      ],
      [
        "drum",
        "Looking in the ear",
        "The clinician asks if they can look in your ear.",
        "They use a small light to look inside.",
        "Tell them if you want to stop.",
        6,
      ],
      [
        "tube",
        "Checking the eardrum",
        "A soft tip sits in the ear.",
        "The air pressure changes for a short time.",
        "This helps check how the eardrum moves.",
        8,
      ],
      [
        "cochlea",
        "Listening for sounds",
        "You listen for quiet sounds.",
        "Agree how to show you heard a sound.",
        "Ask for a break if you need one.",
        7,
      ],
      [
        "implant",
        "Talking about an implant",
        "An implant is a device that can help some people hear.",
        "A specialist team can explain the choices.",
        "You can ask questions before you decide.",
        10,
      ],
    ]
      .map(([file, t, a, b, c, n]) =>
        panel(
          t,
          '<img class="simple9" src="assets/' +
            file +
            '.svg" alt="' +
            esc(anatomy.find((r) => r[0] === file)[2]) +
            '"><p>' +
            a +
            "</p><p>" +
            b +
            "</p><p>" +
            c +
            "</p>" +
            btn("m" + n, "Learn more"),
        ),
      )
      .join("") +
    heading("Test results in everyday words") +
    visualCases
      .map(([name, , , , , , , , plain], i) =>
        item("visual-" + (i + 1), esc(name), esc(plain)),
      )
      .join("") +
    btn("deaf", "Communication support")
  );
}
function deafPage() {
  return (
    title(
      "BSL and Deaf culture",
      "British Sign Language is a language in its own right. Language, identity and the support a person wants cannot be read from an audiogram.",
    ) +
    panel(
      "Language and identity",
      "<p>Some people use Deaf to describe a cultural and linguistic identity. Others use different words. Follow the person’s own description. Ask how they would like to communicate, including for booking and follow-up.</p><p>Explore a Deaf-led perspective and the RNID learning resources. Fingerspelling is one part of BSL. A few signs cannot replace a qualified interpreter.</p>" +
        refs("culture9 bsl9 bda"),
    ) +
    panel(
      "Communication checklist",
      '<p>Use this during a fictional appointment. Ticks clear when you leave.</p><div class="rubric">' +
        [
          "Ask about preferred language, contact method and support before booking.",
          "Arrange appropriate communication support in advance. Confirm it is available.",
          "Check lighting, sight lines and whether written or visual information helps.",
          "Speak to the person directly. Pause so they can switch attention between an interpreter and a diagram.",
          "Check shared understanding. Agree how results and next steps will be provided.",
          "With the person, confirm how access needs are recorded and passed on through the service.",
        ]
          .map((t) => '<label><input type="checkbox">' + t + "</label>")
          .join("") +
        "</div><p>In England, read the NHS Accessible Information Standard alongside your service policy.</p>" +
        refs("interpreters9 access"),
    ) +
    panel(
      "Try it in supervision",
      "<p>A clinic sends a voice message to a BSL user who requested text contact. How would you repair the missed contact and prevent a repeat?</p>" +
        fold(
          "Discuss a response",
          "<p>Use the agreed accessible route. Apologise, check the person’s wishes and confirm interpreting arrangements. Review the booking record and the handover to the next team.</p>",
        ) +
        btn("osce-1", "Practise the opening conversation") +
        " " +
        btn("specialist-12", "Deaf identity and communication"),
    )
  );
}
