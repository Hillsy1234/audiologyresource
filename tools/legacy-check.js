async (page) => {
  await page.goto("http://127.0.0.1:8774/#dashboard");
  await page.locator("#restore").waitFor();
  const legacy = {
    goal: "Previous goal",
    read: [1, 5],
    stations: { 1: 3 },
    last: 5,
    ratings: {},
    saved: [],
    revise: [],
    log: [],
    dark: false,
    history: [],
  };
  const reloaded = page.waitForEvent("load", { timeout: 8000 });
  await page.evaluate((r) => {
    window.confirm = () => true;
    void restore(
      new File(
        [JSON.stringify({ version: "audiology-5", record: r })],
        "legacy.json",
      ),
    );
  }, legacy);
  await reloaded;
  await page.locator("#restore").waitFor();
  if (
    !(await page.evaluate(
      () =>
        state.goal === "Previous goal" &&
        state.read.length === 2 &&
        state.stations[1] === 3 &&
        Object.keys(state.special).length === 0,
    ))
  )
    throw Error("Legacy restore");
  const ok = await page.evaluate(async () => {
    let error = false;
    window.alert = () => {
      error = true;
    };
    window.confirm = () => true;
    await restore(
      new File(
        [
          JSON.stringify({
            version: "audiology-7",
            record: { ...state, answers: { 21: 1 } },
          }),
        ],
        "invalid.json",
      ),
    );
    return error && state.goal === "Previous goal";
  });
  if (!ok) throw Error("Invalid answers accepted");
  return "Legacy backup restored and out-of-range answer rejected";
}
