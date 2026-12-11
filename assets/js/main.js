(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- Email (assembled at runtime to keep scrapers away) ----------
  const email = ["gabriel.lino", "unesp.br"].join("@");
  $$(".js-email").forEach((a) => (a.href = "mailto:" + email));
  const et = $(".js-email-text");
  if (et) et.textContent = email;

  $("#year").textContent = new Date().getFullYear();

  // ---------- News ----------
  const NEWS_VISIBLE = 5;
  $("#news-list").innerHTML = window.NEWS.map((n, i) => `
    <li class="${i >= NEWS_VISIBLE ? "hidden" : ""}">
      <span class="date">${esc(n.date)}</span>
      <span class="tag">${esc(n.tag)}</span>
      <span class="txt">${n.html}</span>
    </li>`).join("");
  if (window.NEWS.length > NEWS_VISIBLE) {
    const btn = $("#news-more");
    btn.hidden = false;
    btn.onclick = () => {
      const open = btn.classList.toggle("open");
      $$("#news-list li").forEach((li, i) => i >= NEWS_VISIBLE && li.classList.toggle("hidden", !open));
      btn.firstChild.textContent = open ? "Show less " : "Show older news ";
    };
  }

  // ---------- Open-source resources ----------
  $("#resources").innerHTML = window.RESOURCES.map((r) => `
    <a class="card res reveal" href="${r.url}" target="_blank" rel="noopener">
      <div class="res-top">
        <span class="res-kind ${r.kind.toLowerCase()}"><i class="fa-solid ${r.kind === "Model" ? "fa-cube" : "fa-database"}"></i>${r.kind}</span>
        <i class="fa-solid fa-arrow-up-right-from-square res-arrow"></i>
      </div>
      <h3>${esc(r.name)}</h3>
      <p>${esc(r.desc)}</p>
      <div class="res-stat">${esc(r.stat)}</div>
    </a>`).join("");

  // ---------- Publications ----------
  const PUBS = window.PUBS;
  $("#pub-count").textContent = PUBS.length;

  const authors = (list) =>
    list.map((a) => (window.ME.includes(a) ? `<span class="me">${esc(a)}</span>` : esc(a))).join(", ");

  const pubHTML = (p) => {
    const links = Object.entries(p.links || {})
      .map(([k, v]) => `<a class="pill" href="${v}" target="_blank" rel="noopener">${k}</a>`).join("");
    const scholar = "https://scholar.google.com/scholar?q=" + encodeURIComponent('"' + p.title + '"');
    const hay = (p.title + " " + p.authors.join(" ") + " " + p.venue + " " + p.abbr + " " + p.year).toLowerCase();
    return `
      <li class="pub" data-type="${p.type}" data-q="${esc(hay)}">
        <span class="venue-badge t-${p.type}">${esc(p.abbr)}<small>${p.year}</small></span>
        <div>
          <div class="pub-title">${esc(p.title)}</div>
          <div class="pub-authors">${authors(p.authors)}</div>
          <div class="pub-venue">${esc(p.venue)}</div>
          <div class="pub-links">${links}<a class="pill" href="${scholar}" target="_blank" rel="noopener">Scholar</a></div>
        </div>
        ${p.cites ? `<span class="cites ${p.cites >= 10 ? "hot" : ""}" title="Google Scholar citations"><i class="fa-solid fa-quote-right"></i>${p.cites}</span>` : "<span></span>"}
      </li>`;
  };

  let view = "selected", type = "all", term = "";
  const render = () => {
    let list = PUBS;
    if (view === "selected") list = list.filter((p) => p.selected);
    if (type !== "all") list = list.filter((p) => p.type === type);
    if (term) list = list.filter((p) => (p.title + " " + p.authors.join(" ") + " " + p.venue + " " + p.abbr + " " + p.year).toLowerCase().includes(term));

    let html;
    if (view === "selected") {
      html = `<ol class="pubs-list">${list.map(pubHTML).join("")}</ol>`;
    } else {
      const years = [...new Set(list.map((p) => p.year))].sort((a, b) => b - a);
      html = years.map((y) => `
        <div class="year-group">
          <div class="year-label">${y}</div>
          <ol class="pubs-list">${list.filter((p) => p.year === y).map(pubHTML).join("")}</ol>
        </div>`).join("");
    }
    $("#pubs").innerHTML = html;
    $("#pubs-empty").hidden = list.length > 0;
  };

  $$(".pub-toolbar .seg:not(.seg-type) button").forEach((b) => (b.onclick = () => {
    $$(".pub-toolbar .seg:not(.seg-type) button").forEach((x) => x.classList.toggle("on", x === b));
    view = b.dataset.view;
    $("#type-filter").hidden = $("#search-wrap").hidden = view !== "all";
    if (view === "selected") { type = "all"; term = ""; $("#pub-search").value = ""; $$("#type-filter button").forEach((x) => x.classList.toggle("on", x.dataset.type === "all")); }
    render();
  }));
  $$("#type-filter button").forEach((b) => (b.onclick = () => {
    $$("#type-filter button").forEach((x) => x.classList.toggle("on", x === b));
    type = b.dataset.type;
    render();
  }));
  $("#pub-search").addEventListener("input", (e) => { term = e.target.value.trim().toLowerCase(); render(); });
  render();

  // ---------- Nav: scrolled state, progress, scrollspy, mobile ----------
  const nav = $("#nav"), progress = $("#progress");
  const links = $$("#nav-links a");
  const sections = links.map((a) => $(a.getAttribute("href")));
  const onScroll = () => {
    const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", y > 30);
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    let current = 0;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.35) current = i; });
    if (innerHeight + y >= document.documentElement.scrollHeight - 4) current = sections.length - 1;
    links.forEach((a, i) => a.classList.toggle("active", i === current && y > 30));
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("load", onScroll);
  addEventListener("hashchange", () => setTimeout(onScroll, 50));
  onScroll();

  const burger = $("#nav-burger"), menu = $("#nav-links");
  burger.onclick = () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  };
  links.forEach((a) => a.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

  // ---------- Card spotlight ----------
  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest && e.target.closest(".card");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  });

  // ---------- Reveal on scroll ----------
  // Anything at or above the viewport bottom is shown; checked on load and on scroll,
  // so content can never stay hidden (e.g. after a jump to an anchor).
  let pending = $$(".reveal");
  pending.forEach((el, i) => (el.style.transitionDelay = (i % 4) * 60 + "ms"));
  const reveal = () => {
    pending = pending.filter((el) => {
      if (el.getBoundingClientRect().top < innerHeight * 0.94) { el.classList.add("in"); return false; }
      return true;
    });
    if (!pending.length) removeEventListener("scroll", reveal);
  };
  addEventListener("scroll", reveal, { passive: true });
  addEventListener("resize", reveal);
  reveal();

  // ---------- Count-up stats ----------
  $$(".stat .n[data-count]").forEach((el) => {
    const target = +el.dataset.count, suffix = el.dataset.suffix || "";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t0;
    const step = (t) => {
      t0 = t0 || t;
      const k = Math.min((t - t0) / 1400, 1), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * e) + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
})();
