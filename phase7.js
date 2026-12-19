// Each placement group pairs a study task with five existing OSCE stations.
const placements = [
  [
    "Communication and choice",
    [1, 5, 10, 17, 24],
    12,
    "Agree how you will introduce your role and check the person's communication preferences.",
    "Observe how the clinician offers options and checks understanding. Identify an adjustment that could be arranged before the visit.",
    "Explain what you would record for the next appointment and what you would leave out.",
  ],
  [
    "Assessment and interpretation",
    [2, 3, 4, 15, 16],
    2,
    "Ask which checks the supervisor expects before an assessment and which tasks you may observe.",
    "Listen for the difference between a measured result, a possible explanation and an unanswered question.",
    "Use a fictional audiogram to explain an uncertainty and ask your supervisor what evidence would change the conclusion.",
  ],
  [
    "Paediatric and objective testing",
    [8, 9, 14, 21, 22],
    9,
    "Discuss developmental readiness, family involvement and who will lead each part of the appointment.",
    "Identify a moment when the child’s state or the room affected confidence in a result.",
    "Explain which finding was ear-specific and how you would hand over an unfinished assessment.",
  ],
  [
    "Hearing technology and rehabilitation",
    [6, 13, 18, 19, 20],
    6,
    "Choose a fictional listening goal and ask how benefit could be evaluated.",
    "Look for separate evidence of technical performance and the wearer’s experience.",
    "Describe a follow-up question that would reveal an unmet goal and a change you could discuss.",
  ],
  [
    "Safety and service improvement",
    [7, 11, 12, 23, 25],
    19,
    "Locate the local escalation policy and identify who will supervise you if a concern arises.",
    "Observe how uncertainty and responsibility for follow-up are communicated.",
    "Present a fictional handover and suggest one measurable improvement for the team.",
  ],
  [
    "Communication support",
    [26, 27, 28, 29, 30],
    5,
    "Identify a communication barrier.",
    "Watch how the person indicates their preference.",
    "How would you confirm consent if access changes?",
  ],
  [
    "Interpreting results",
    [31, 32, 33, 34, 35],
    7,
    "Identify a test limitation.",
    "Watch how uncertainty is recorded.",
    "What would prompt a repeat measurement?",
  ],
  [
    "Paediatric decisions",
    [36, 37, 38, 39, 40],
    14,
    "Choose an age-appropriate task.",
    "Observe how responses are cross-checked.",
    "How would you explain an inconclusive visit to a family?",
  ],
  [
    "Devices and rehabilitation",
    [41, 42, 43, 44, 45],
    10,
    "Agree a listening goal.",
    "Observe a device demonstration.",
    "What evidence of benefit would you seek at follow-up?",
  ],
  [
    "Escalation and governance",
    [46, 47, 48, 49, 50],
    18,
    "Locate your local escalation route.",
    "Observe a structured handover.",
    "Who confirms that the receiving team has taken responsibility?",
  ],
];
const reviewPrompts = [
  [
    "What does the single bone trace establish?",
    "It describes a response. Ear attribution needs supporting evidence.",
    "It establishes the type of loss in each ear.",
  ],
  [
    "What does 50 minus 15 dB tell you here?",
    "A numerical difference that still needs ear attribution.",
    "The masking level to apply.",
  ],
  [
    "What should accompany an unexpected trace?",
    "A check of test conditions, history and other findings.",
    "A diagnosis based on peak shape alone.",
  ],
  [
    "What makes two speech scores comparable?",
    "Check material, language, presentation and noise conditions.",
    "Match only the percentage correct.",
  ],
  [
    "How should you judge a fitting plan?",
    "Relate options to the person’s goals and agree how to review benefit.",
    "Choose by the number of features.",
  ],
  [
    "What remains after matching a target?",
    "Check the person’s experience in meaningful situations.",
    "Assume the listening goal is achieved.",
  ],
  [
    "A vent has changed. What should you revisit?",
    "Acoustic performance and the person’s experience.",
    "Only the appearance of the mould.",
  ],
  [
    "Part of the drum is hidden. What can you record?",
    "Visible landmarks, limitations and next steps.",
    "The condition of the whole drum.",
  ],
  [
    "What limits a sound-field response?",
    "It may reflect either ear.",
    "It always measures the ear nearest the speaker.",
  ],
  [
    "How do you write up uncertainty?",
    "Separate observation, interpretation and follow-up responsibility.",
    "Present the leading explanation as established.",
  ],
  [
    "A child struggles in a noisy classroom. What helps?",
    "Explore context, access and wider evidence before assigning a label.",
    "Infer one cause from the classroom report.",
  ],
  [
    "How should language support be planned?",
    "Ask about preferred language and communication arrangements.",
    "Choose based on the audiogram.",
  ],
  [
    "How can you support a person to decide?",
    "Adapt the explanation and allow time before judging understanding.",
    "Use a diagnostic label to infer capacity.",
  ],
  [
    "What can reduce sensory barriers?",
    "Agree adjustments and document how they affected the task.",
    "Assume everyone needs the same adjustment.",
  ],
  [
    "How could you review benefit with dementia?",
    "Agree a meaningful activity and seek the person’s perspective with support.",
    "Rely solely on hours of device use.",
  ],
  [
    "How should you approach an apparent threshold shift?",
    "Check test comparability and the surveillance pathway.",
    "Attribute it to work from the pattern alone.",
  ],
  [
    "How should you describe an implant referral?",
    "Explain assessment and options without promising an outcome.",
    "Treat referral as confirmation of eligibility.",
  ],
  [
    "How should you explain a normal vestibular result?",
    "Describe what was tested and the limits of the result.",
    "Exclude every vestibular cause.",
  ],
  [
    "How can you tell whether an audit led to change?",
    "Repeat a comparable measure after the intervention.",
    "Count how many people heard the findings.",
  ],
  [
    "How can a private recommendation be made transparent?",
    "Explain options, costs, interests and follow-up.",
    "Discuss only the preferred product.",
  ],
];
reviewPrompts.push(...advanced.map((row) => row.check));
function specialistSummary() {
  const count = chapters
    .slice(0, 20)
    .filter((_, i) => state.special[i + 1]).length;
  return (
    '<div class="panel"><strong>' +
    count +
    ' of 20 specialist modules read</strong><div class="track"><div style="width:' +
    count * 5 +
    '%"></div></div><div class="flex">' +
    btn("specialist", "Specialist modules") +
    btn(
      "advanced",
      advanced.filter((_, i) => state.special[i + 21]).length +
        " of 20 advanced modules read",
    ) +
    btn("review", "Revision plan") +
    btn("placement", "Placement preparation") +
    "</div></div>"
  );
}
const rightSlot = (n) =>
  [
    1, 2, 5, 7, 8, 12, 14, 15, 16, 19, 21, 24, 25, 28, 30, 32, 33, 36, 37, 40,
  ].includes(n)
    ? 1
    : 0;
function specialistControls(n) {
  const [question, right, wrong] = reviewPrompts[n - 1],
    answer = state.answers[n],
    first = rightSlot(n) === 0;
  return (
    '<section class="panel"><h2>Check your understanding</h2><p>' +
    esc(question) +
    '</p><div class="rubric">' +
    [first ? right : wrong, first ? wrong : right]
      .map(
        (v, i) =>
          '<button class="choice7" data-answer="' +
          i +
          '" aria-pressed="' +
          (answer === (v === right ? 2 : 1)) +
          '">' +
          esc(v) +
          "</button>",
      )
      .join("") +
    '</div><div role="status" id="answer7">' +
    answerFeedback(n) +
    "</div></section>" +
    '<div class="flex actions"><button data-special="' +
    n +
    '" aria-pressed="' +
    !!state.special[n] +
    '">' +
    (state.special[n] ? "Mark as unread" : "Mark as read") +
    '</button><button data-flag="' +
    n +
    '" aria-pressed="' +
    !!state.flagged[n] +
    '">' +
    (state.flagged[n] ? "Remove revision flag" : "Flag for revision") +
    "</button>" +
    btn("review", "Revision plan") +
    "</div>"
  );
}
function answerFeedback(n) {
  const v = state.answers[n];
  return v
    ? "<p><strong>" +
        (v === 2 ? "Correct" : "Revisit this point") +
        "</strong></p><p>" +
        esc(chapters[n - 1][4]) +
        "</p>" +
        (v === 1
          ? "<p>Added to your revision plan. Try again when ready.</p>"
          : "")
    : "";
}
function reviewPlan() {
  const list = chapters.map((_, i) => i + 1),
    priority = list.filter((n) => state.flagged[n] || state.answers[n] === 1),
    pending = list.filter((n) => !state.answers[n] && !state.flagged[n]);
  const prev = stations
    .map((_, i) => i + 1)
    .filter((n) => state.stations[n] < 4)
    .sort((a, b) => state.stations[a] - state.stations[b]);
  return (
    title(
      "Revision plan",
      "Your latest answers and personal flags guide this list. Correct a missed question to clear it. A manual flag stays until you remove it.",
    ) +
    btn("plan-7", "7-day plan") +
    btn("plan-30", "30-day plan") +
    btn("stats", "Subject results") +
    panel(
      "Specialist and advanced checks",
      "<p>" +
        list.filter((n) => state.answers[n] === 2).length +
        " of 40 answered correctly · " +
        priority.length +
        " to revisit · " +
        pending.length +
        " unattempted and unflagged</p>" +
        (pending.length
          ? btn("specialist-" + pending[0], "Next unanswered check")
          : btn("specialist", "Specialist lessons") +
            " " +
            btn("advanced", "Advanced lessons")),
    ) +
    heading("Revisit first") +
    (priority
      .map((n) =>
        item(
          "specialist-" + n,
          esc(chapters[n - 1][0]),
          [
            state.answers[n] === 1 ? "Missed question" : "",
            state.flagged[n] ? "Flagged" : "",
          ]
            .filter(Boolean)
            .join(" · "),
        ),
      )
      .join("") || "<p>No specialist topics waiting for review.</p>") +
    heading("OSCE points to practise") +
    (prev
      .map((n) =>
        item(
          "osce-" + n,
          esc(stations[n - 1][1]),
          state.stations[n] + " of 4 observed · Review the last attempt",
        ),
      )
      .join("") ||
      "<p>Stations with missed points appear here after practice.</p>") +
    btn("placement", "Choose an OSCE circuit") +
    heading("Core revision") +
    btn("revision", state.revise.length + " saved flashcards") +
    stateReadiness()
  );
}
function stateReadiness() {
  return topics
    .map(([name], j) =>
      state.ratings[j + 1] === 1
        ? item("m" + (j + 1), esc(name), "Rated for review")
        : "",
    )
    .join("");
}
function placementPage(n) {
  const row = placements[n - 1];
  if (!row)
    return (
      title(
        "Placement preparation",
        "Ten practice circuits cover all 50 stations. Prepare with fictional cases, then use the discussion prompts with your supervisor. Your checklist records study activity only.",
      ) +
      panel(
        "Before any placement",
        "<p>Agree your role, supervision, consent arrangements and when to stop and seek help. Follow local policy. Keep patient information out of this resource.</p>" +
          refs("scope conduct"),
      ) +
      placements
        .map(([name, ids], i) =>
          item(
            "placement-" + (i + 1),
            name,
            ids.filter((s) => state.stations[s] !== undefined).length +
              " of 5 stations attempted · " +
              [1, 2, 3].filter((k) => state.prep[i * 3 + k]).length +
              " of 3 tasks reviewed",
            num(i + 1),
          ),
        )
        .join("") +
      btn("review", "Revision plan")
    );
  const [name, ids, chapter, ...tasks] = row;
  return (
    '<div class="reader">' +
    title(
      name,
      "Allow around 50 minutes for five stations. Practise individually or take turns as candidate and observer.",
      "Placement circuit · " + num(n),
    ) +
    btn("placement", "All circuits") +
    ' <button id="print">Print plan</button>' +
    panel(
      "Supervision checklist",
      '<div class="rubric">' +
        tasks
          .map((t, i) => {
            const id = (n - 1) * 3 + i + 1;
            return (
              '<label><input type="checkbox" data-prep="' +
              id +
              '" ' +
              (state.prep[id] ? "checked" : "") +
              "><span><strong>" +
              ["Prepare", "Observe", "Discuss"][i] +
              "</strong><br>" +
              esc(t) +
              "</span></label>"
            );
          })
          .join("") +
        "</div>",
    ) +
    heading("Practise in order") +
    ids
      .map((s, i) =>
        item(
          "osce-" + s,
          esc(stations[s - 1][1]),
          state.stations[s] === undefined
            ? "Not attempted"
            : state.stations[s] + " of 4 points observed",
          num(i + 1),
        ),
      )
      .join("") +
    heading("After the circuit") +
    chapterLink(chapter) +
    "<p>Choose one point to repeat and agree how you will recognise improvement. Record an anonymised learning goal in My learning.</p>" +
    btn("dashboard", "My learning") +
    btn("cpd", "Reflect in CPD Log") +
    "</div>"
  );
}
function circuitLinks(n) {
  const group = placements.findIndex((r) => r[1].includes(n)),
    ids = placements[group][1],
    next = ids[ids.indexOf(n) + 1];
  const missed = stations[n - 1][4].filter(
    (_, i) => !(state.observed[n] & (1 << i)),
  );
  return (
    '<div class="flex">' +
    btn("placement-" + (group + 1), "Placement circuit " + (group + 1)) +
    (next ? btn("osce-" + next, "Next in circuit") : "") +
    "</div>" +
    (state.observed[n] !== undefined
      ? panel(
          "Previous attempt",
          missed.length
            ? "<p>Focus on these points this time.</p><ul>" +
                missed.map((t) => "<li>" + esc(t) + "</li>").join("") +
                "</ul>"
            : "<p>All four points observed. Repeat with a different explanation.</p>",
        )
      : "")
  );
}
function toggleStudy(field, id) {
  if (state[field][id]) delete state[field][id];
  else state[field][id] = 1;
  save();
}
