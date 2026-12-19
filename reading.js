let readingPrefs = { size: 100 };
try {
  const prefs = JSON.parse(localStorage.getItem("audiology-reading"));
  if (prefs && [100, 115, 130, 150].includes(prefs.size)) readingPrefs = prefs;
} catch {}
function applyReading() {
  const root = document.documentElement;
  root.dataset.size = String(readingPrefs.size);
  for (const k of ["spacing", "contrast", "motion"])
    root.classList.toggle("read-" + k, readingPrefs[k] === true);
}
applyReading();
