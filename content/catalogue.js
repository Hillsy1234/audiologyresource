const terms = topics
  .flatMap(([, term, def], i) =>
    [[term, def], ...vocabulary[i], ...additions[i]].map(([t, d]) => [
      t,
      d,
      i + 1,
    ]),
  )
  .sort(([a], [b]) => a.localeCompare(b, "en"));
const deck = topics.flatMap(([, term, def, , q, a], i) =>
  [
    [term, def],
    [q, a],
    ...vocabulary[i],
    ...additions[i]
      .slice(0, challengeCards.some(([n]) => n === i + 1) ? 8 : 9)
      .map(([t, d]) => [t, d]),
    ...challengeCards
      .filter(([id]) => id === i + 1)
      .map(([, question, answer]) => [question, answer]),
  ].map(([front, back]) => [front, back, i + 1]),
);
const cases = topics.flatMap((r, i) => [
  [i + 1, r[6], r[7], caseReviews[i]],
  [i + 1, ...lessons[i].slice(3, 6)],
  ...additionalCases.filter(([id]) => id === i + 1),
]);
cases.push(...extraCases);
const deckFor = (n) => (n ? deck.filter((c) => c[2] === n) : deck);
const sourceKeys = (i) =>
  [...new Set((topics[i][8] + " " + lessons[i][6]).split(" "))].join(" ");
