// article.js: small reading helpers for every article.
// 1. builds the "In this article" contents rail from the h2 headings
// 2. highlights the section you are reading
// 3. shows a reading-progress bar and the estimated reading time
(function () {
  const article = document.querySelector("article");
  if (!article) return;

  // reading time at about 230 words per minute
  const words = article.innerText.trim().split(/\s+/).length;
  const rt = document.querySelector("[data-reading-time]");
  if (rt) rt.textContent = Math.max(1, Math.round(words / 230)) + " min read";

  // contents rail
  const toc = document.querySelector(".toc ol");
  const heads = [...article.querySelectorAll("h2")];
  heads.forEach((h, i) => {
    if (!h.id) h.id = "s" + (i + 1) + "-" + h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (toc) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "#" + h.id; a.textContent = h.textContent.replace(/^For security teams:.*/i, "For security teams");
      li.appendChild(a); toc.appendChild(li);
    }
  });

  // progress bar
  const bar = document.createElement("div");
  bar.className = "progress"; bar.innerHTML = "<span></span>";
  document.body.prepend(bar);
  const fill = bar.firstChild;

  const links = toc ? [...toc.querySelectorAll("a")] : [];
  function onScroll() {
    const start = article.offsetTop, end = start + article.offsetHeight - innerHeight;
    fill.style.width = Math.min(100, Math.max(0, (scrollY - start) / (end - start) * 100)) + "%";
    let current = -1;
    heads.forEach((h, i) => { if (h.getBoundingClientRect().top < innerHeight * 0.35) current = i; });
    links.forEach((a, i) => a.classList.toggle("on", i === current));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
