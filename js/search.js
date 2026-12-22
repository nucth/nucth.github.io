document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("local-search-form");
  if (!form) return;
  let index = null;
  async function loadIndex() {
    if (!index) index = await (await fetch("/index.json")).json();
    return index;
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = document.getElementById("local-search-input").value.trim().toLowerCase();
    if (!q) return;
    const pages = await loadIndex();
    const results = pages
      .filter((p) => (p.title + " " + p.content + " " + (p.tags || []).join(" ")).toLowerCase().includes(q))
      .sort((a, b) => (b.title.toLowerCase().includes(q) - a.title.toLowerCase().includes(q)) || (new Date(b.date) - new Date(a.date)));
    const box = document.getElementById("local-search-results");
    box.innerHTML = "";
    results.slice(0, 10).forEach((p) => {
      const a = document.createElement("a");
      a.href = p.permalink;
      a.textContent = p.title + "（" + p.date + "）";
      box.appendChild(a);
    });
  });
});
