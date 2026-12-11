(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const ext = (url) => (/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const I18N = window.I18N;

  // ---------- Language ----------
  const params = new URLSearchParams(location.search);
  let lang = params.get("lang") || localStorage.getItem("lang") ||
    ((navigator.language || "").toLowerCase().startsWith("pt") ? "pt" : "en");
  if (!["en", "pt"].includes(lang)) lang = "en";
  const t = (k) => I18N.ui[lang][k] ?? I18N.ui.en[k] ?? k;

  // Snapshot the English already in the HTML so we can switch back to it.
  const ATTRS = ["placeholder", "aria-label", "alt"];
  const nodes = $$("[data-i18n]").map((el) => ({ el, key: el.dataset.i18n, en: el.innerHTML }));
  const attrNodes = [];
  ATTRS.forEach((a) => $$(`[data-i18n-${a}]`).forEach((el) =>
    attrNodes.push({ el, a, key: el.getAttribute(`data-i18n-${a}`), en: el.getAttribute(a) })));

  function applyStatic() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = t("title");
    nodes.forEach(({ el, key, en }) => { el.innerHTML = lang === "pt" && I18N.pt[key] != null ? I18N.pt[key] : en; });
    attrNodes.forEach(({ el, a, key, en }) => el.setAttribute(a, lang === "pt" && I18N.pt[key] != null ? I18N.pt[key] : en));
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  }

  // ---------- Email (assembled at runtime to keep scrapers away) ----------
  const email = ["gabriel.lino", "unesp.br"].join("@");
  $$(".js-email").forEach((a) => (a.href = "mailto:" + email));
  $(".js-email-text").textContent = email;
  $("#year").textContent = new Date().getFullYear();

  // ---------- News ----------
  const NEWS_VISIBLE = 5;
  let newsOpen = false;
  function renderNews() {
    $("#news-list").innerHTML = window.NEWS.map((n, i) => `
      <li class="${i >= NEWS_VISIBLE && !newsOpen ? "hidden" : ""}">
        <span class="date">${esc(n.date)}</span>
        <span class="tag">${esc(lang === "pt" && n.tag_pt ? n.tag_pt : n.tag)}</span>
        <span class="txt">${lang === "pt" && n.pt ? n.pt : n.html}</span>
      </li>`).join("");
    const btn = $("#news-more");
    btn.hidden = window.NEWS.length <= NEWS_VISIBLE;
    btn.classList.toggle("open", newsOpen);
    $("#news-more-label").textContent = newsOpen ? t("newsLess") : t("newsMore");
  }
  $("#news-more").onclick = () => { newsOpen = !newsOpen; renderNews(); };

  // ---------- Open-source resources ----------
  let resourcesShown = false;
  function renderResources() {
    $("#resources").innerHTML = window.RESOURCES.map((r) => `
      <a class="card res reveal${resourcesShown ? " in" : ""}" href="${r.url}"${ext(r.url)}>
        <div class="res-top">
          <span class="res-kind ${r.kind.toLowerCase()}"><i class="fa-solid ${r.kind === "Model" ? "fa-cube" : "fa-database"}"></i>${t(r.kind)}</span>
          <i class="fa-solid ${/^https?:/.test(r.url) ? "fa-arrow-up-right-from-square" : "fa-arrow-right"} res-arrow"></i>
        </div>
        <h3>${esc(r.name)}</h3>
        <p>${esc(lang === "pt" && r.desc_pt ? r.desc_pt : r.desc)}</p>
        <div class="res-stat">${esc(lang === "pt" && r.stat_pt ? r.stat_pt : r.stat)}</div>
      </a>`).join("");
  }

  // ---------- Publications ----------
  const PUBS = window.PUBS.map((p, i) => ({ ...p, _i: i }));
  $("#pub-count").textContent = PUBS.length;

  const authors = (list) =>
    list.map((a) => (window.ME.includes(a) ? `<span class="me">${esc(a)}</span>` : esc(a))).join(", ");

  const pubHTML = (p) => {
    const links = Object.entries(p.links || {})
      .map(([k, v]) => `<a class="pill${k === "Project" ? " pill-project" : ""}" href="${v}"${ext(v)}>${k === "Project" ? '<i class="fa-solid fa-globe"></i> ' : ""}${t(k)}</a>`).join("");
    const scholar = "https://scholar.google.com/scholar?q=" + encodeURIComponent('"' + p.title + '"');
    const venue = lang === "pt" && p.venue_pt ? p.venue_pt : p.venue;
    return `
      <li class="pub" data-type="${p.type}">
        <span class="venue-badge t-${p.type}">${esc(p.abbr)}<small>${p.year}</small></span>
        <div>
          <div class="pub-title">${esc(p.title)}</div>
          <div class="pub-authors">${authors(p.authors)}</div>
          <div class="pub-venue">${esc(venue)}</div>
          <div class="pub-links">${links}<a class="pill" href="${scholar}" target="_blank" rel="noopener">${t("Scholar")}</a></div>
        </div>
        ${p.cites ? `<span class="cites ${p.cites >= 10 ? "hot" : ""}" title="${t("citesTitle")}"><i class="fa-solid fa-quote-right"></i>${p.cites}</span>` : "<span></span>"}
      </li>`;
  };

  // Selected: most cited first. All: newest first (same-year papers keep data.js order).
  const byCites = (a, b) => (b.cites || 0) - (a.cites || 0) || b.year - a.year || a._i - b._i;
  const byDate = (a, b) => b.year - a.year || a._i - b._i;

  let view = "selected", type = "all", term = "";
  function renderPubs() {
    let list = PUBS;
    if (view === "selected") list = list.filter((p) => p.selected);
    if (type !== "all") list = list.filter((p) => p.type === type);
    if (term) list = list.filter((p) =>
      [p.title, p.authors.join(" "), p.venue, p.venue_pt || "", p.abbr, p.year].join(" ").toLowerCase().includes(term));

    let html;
    if (view === "selected") {
      html = `<ol class="pubs-list">${[...list].sort(byCites).map(pubHTML).join("")}</ol>`;
    } else {
      list = [...list].sort(byDate);
      const years = [...new Set(list.map((p) => p.year))];
      html = years.map((y) => `
        <div class="year-group">
          <div class="year-label">${y}</div>
          <ol class="pubs-list">${list.filter((p) => p.year === y).map(pubHTML).join("")}</ol>
        </div>`).join("");
    }
    $("#pubs").innerHTML = html;
    $("#pubs-empty").hidden = list.length > 0;
    $("#sort-hint").innerHTML = `<i class="fa-solid fa-arrow-down-wide-short"></i> ${view === "selected" ? t("sortCites") : t("sortDate")}`;
  }

  $$(".seg-view button").forEach((b) => (b.onclick = () => {
    $$(".seg-view button").forEach((x) => x.classList.toggle("on", x === b));
    view = b.dataset.view;
    $("#type-filter").hidden = $("#search-wrap").hidden = view !== "all";
    if (view === "selected") {
      type = "all"; term = ""; $("#pub-search").value = "";
      $$("#type-filter button").forEach((x) => x.classList.toggle("on", x.dataset.type === "all"));
    }
    renderPubs();
  }));
  $$("#type-filter button").forEach((b) => (b.onclick = () => {
    $$("#type-filter button").forEach((x) => x.classList.toggle("on", x === b));
    type = b.dataset.type;
    renderPubs();
  }));
  $("#pub-search").addEventListener("input", (e) => { term = e.target.value.trim().toLowerCase(); renderPubs(); });

  // ---------- Render everything in the current language ----------
  function renderAll() {
    applyStatic();
    renderNews();
    renderResources();
    renderPubs();
  }
  function setLang(next) {
    if (next === lang) return;
    lang = next;
    localStorage.setItem("lang", lang);
    if (params.has("lang")) { params.delete("lang"); history.replaceState(null, "", location.pathname + (params.size ? "?" + params : "") + location.hash); }
    resourcesShown = true;
    renderAll();
  }
  $$(".lang button").forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));
  renderAll();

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
      if (!el.isConnected) return false;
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
    const step = (ts) => {
      t0 = t0 || ts;
      const k = Math.min((ts - t0) / 1400, 1), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * e) + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
})();
