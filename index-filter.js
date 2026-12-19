try {
  document.documentElement.classList.toggle(
    "dark",
    !!JSON.parse(localStorage.getItem("ultimate-audiology-v1"))?.dark,
  );
} catch {}
document.querySelector("#index-search")?.addEventListener("input", (event) => {
  const words = event.target.value.trim().toLowerCase().split(/\s+/);
  let n = 0;
  for (const a of document.querySelectorAll("[data-index]")) {
    a.hidden = !words.every((w) => a.dataset.index.toLowerCase().includes(w));
    if (!a.hidden) n++;
  }
  document.querySelector("[role=status]").textContent = n
    ? n + " lesson" + (n === 1 ? "" : "s")
    : "No matches. Try a shorter term.";
});
