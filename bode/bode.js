/* Bode project page: language switch, results chart, code blocks, nav. */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // =====================================================================
  // Results (Figures 2 and 3 of arXiv:2401.02909). null = not evaluated.
  // =====================================================================
  const MODELS = [
    { name: "Bode 7B", ours: true }, { name: "LLaMA 2 7B" }, { name: "Cabrita 7B" }, { name: "openCabrita 3B" },
    { name: "Falcon 7B" }, { name: "Mistral 7B" }, { name: "Bode 13B", ours: true }, { name: "LLaMA 2 13B" },
  ];
  const TASKS = [
    { id: "s3", ds: "TweetSentBr", n: 4999 },
    { id: "s2", ds: "TweetSentBr", n: 5000 },
    { id: "news", ds: "AG News", n: 7600 },
    { id: "fake", ds: "FakeRecogna", n: 10560 },
  ];
  const SCORES = {
    acc: {
      s3:   [60.3, 74.5, 56.1, 37.4, 47.8, 61.2, 64.3, 44.2],
      s2:   [82.5, 84.3, 83.2, 61.8, 53.3, 78.6, 93.2, 56.9],
      news: [69.1, 59.5, null, 30.3, 43.3, 37.8, 79.5, 82.4],
      fake: [69.4, 57.1, null, 47.2, 52.5, 22.5, 65.9, 64.7],
    },
    f1: {
      s3:   [55.4, 74.1, 46.3, 37.5, 44.4, 58.0, 55.2, 42.1],
      s2:   [82.0, 84.0, 82.7, 61.7, 47.4, 78.0, 93.2, 49.6],
      news: [69.2, 63.0, null, 24.5, 43.7, 50.7, 79.6, 82.7],
      fake: [69.5, 62.0, null, 44.5, 51.6, 31.5, 64.2, 70.6],
    },
  };

  // =====================================================================
  // Language
  // =====================================================================
  const UI = {
    en: {
      title: "Introducing Bode · A Fine-Tuned LLM for Portuguese",
      "task.s3": "Sentiment · 3 classes", "task.s2": "Sentiment · 2 classes",
      "task.news": "News categories · 4 classes", "task.fake": "Fake news detection",
      samples: "test samples", acc: "Accuracy", f1: "F1-score", na: "not evaluated",
      rank: "Rank {r} of {n} in this task", model: "Model", copy: "Copy", copied: "Copied!",
    },
    pt: {
      title: "Bode · Um LLM ajustado para o português",
      "task.s3": "Sentimento · 3 classes", "task.s2": "Sentimento · 2 classes",
      "task.news": "Categorias de notícias · 4 classes", "task.fake": "Detecção de fake news",
      samples: "amostras de teste", acc: "Acurácia", f1: "F1-score", na: "não avaliado",
      rank: "{r}º de {n} nesta tarefa", model: "Modelo", copy: "Copiar", copied: "Copiado!",
    },
  };
  const PT = {
    "nav.abstract": "Resumo", "nav.method": "Método", "nav.results": "Resultados", "nav.models": "Modelos",
    "nav.usage": "Como usar", "nav.cite": "Citar", "nav.menu": "Abrir menu", "footer.top": "Voltar ao topo",
    "hero.eyebrow": "Preprint no arXiv · janeiro de 2024 · cs.CL",
    "hero.def": "· modelo aberto em português",
    "btn.paper": "Artigo", "btn.models": "Modelos",
    "stat.instr": "instruções em português",
    "stat.acc.n": "93,2%", "stat.acc": "maior acurácia · sentimento binário",
    "stat.dl": "downloads no Hugging Face", "stat.cites": "citações · Google Scholar",
    "abs.title": "Resumo",
    "abs.tldr": "LLMs multilíngues costumam responder mal a prompts em português e às vezes trocam para o inglês no meio da " +
      "resposta. Ajustamos o <b>LLaMA 2</b> (7B e 13B) com <b>52 mil instruções em português</b> usando LoRA e lançamos o " +
      "<b>Bode</b>, um modelo aberto e livre para pesquisa e uso comercial.",
    "abs.text": "Os grandes modelos de linguagem (LLMs) trazem cada vez mais avanços ao processamento de linguagem natural. " +
      "Porém, idiomas com poucos recursos, que têm pouco destaque nos datasets de várias tarefas de PLN ou cujos datasets " +
      "existentes não são tão robustos, como o português, já colhem vários benefícios dos LLMs, mas não na mesma medida. LLMs " +
      "treinados em datasets multilíngues normalmente têm dificuldade para responder de forma satisfatória a prompts em " +
      "português e apresentam, por exemplo, alternância de idioma (code switching) nas respostas. Este trabalho propõe um " +
      "modelo baseado no LLaMA 2 e ajustado para prompts em português, chamado Bode, em duas versões: 7B e 13B. Avaliamos o " +
      "desempenho do modelo em tarefas de classificação com a abordagem zero-shot e aprendizado em contexto, e o comparamos " +
      "com outros LLMs. Nossa principal contribuição é oferecer um LLM com resultados satisfatórios em português e um modelo " +
      "livre para fins de pesquisa ou comerciais.",
    "m.title": "Método", "m.sub": "Ajuste por instruções sobre o LLaMA 2, com adaptadores de baixo posto (LoRA).",
    "m.pipe.aria": "Fluxo: o dataset do Cabrita (Alpaca traduzido para o português, 52 mil instruções) e o LLaMA 2 (7B e 13B) " +
      "passam pelo ajuste fino com LoRA, que produz o Bode 7B e 13B.",
    "m.data.k": "Dados", "m.data.t": "Dataset do Cabrita", "m.data.d": "Alpaca traduzido para o português · 52 mil instruções",
    "m.base.k": "Modelo base", "m.base.d": "7B e 13B parâmetros",
    "m.ft.k": "Ajuste fino", "m.out.d": "Segue instruções em português",
    "m.c1.t": "Por que o português?",
    "m.c1.p": "O português tem mais de 260 milhões de falantes, mas LLMs multilíngues costumam respondê-lo com erros de " +
      "gramática ou passar para o inglês. Na época, havia poucos modelos abertos em português, e nenhum de 13B treinado " +
      "especificamente com dados em português.",
    "m.c2.t": "Como foi treinado",
    "m.c2.p": "Ajuste fino com LoRA do LLaMA 2 no dataset Alpaca em português do projeto Cabrita. O treinamento original usou o " +
      "supercomputador <b>Santos Dumont</b> (LNCC).",
    "m.c3.t": "Como foi avaliado",
    "m.c3.p": "Zero-shot com aprendizado em contexto: o prompt descreve a tarefa e traz alguns exemplos rotulados, sem " +
      "treinamento específico para a tarefa. A primeira palavra da resposta é tomada como a classe prevista.",
    "m.prompt": "Ver o prompt de sentimento usado no artigo",
    "r.title": "Resultados", "r.sub": "O Bode contra seis LLMs abertos em quatro tarefas de classificação em português.",
    "f1.n": "93,2%",
    "f1.p": "do <b>Bode 13B</b> em sentimento binário, contra 56,9% do seu modelo base, o LLaMA 2 13B.",
    "f2.n": "+12,3 pts",
    "f2.p": "do <b>Bode 7B</b> sobre o LLaMA 2 7B na detecção de fake news (acurácia no FakeRecogna: 69,4% contra 57,1%).",
    "f3.n": "69,1%",
    "f3.p": "O <b>Bode 7B</b> é o melhor modelo 7B na classificação de notícias em 4 categorias.",
    "r.metric": "Métrica", "r.view": "Visualização", "r.acc": "Acurácia", "r.chart": "Gráfico", "r.table": "Tabela",
    "r.ours": "Bode (nosso)", "r.base": "Outros LLMs",
    "r.note": "Não é uma vitória em tudo: o LLaMA 2 7B continua à frente do Bode 7B em sentimento, o que o artigo atribui a um " +
      "possível esquecimento catastrófico durante o ajuste fino. Apenas conjuntos de teste, zero-shot com aprendizado em " +
      "contexto. O Cabrita 7B não estava disponível nos testes de notícias e do FakeRecogna. Valores das Figuras 2 e 3 do artigo.",
    "mo.title": "Modelos",
    "mo.sub": "Todos os pesos estão abertos no Hugging Face, em " +
      '<a href="https://huggingface.co/recogna-nlp" target="_blank" rel="noopener">recogna-nlp</a>.',
    "mo.lora": "Adaptador LoRA", "mo.lora.p": "Adaptador leve, carregado sobre o LLaMA 2.",
    "mo.full": "Pesos completos", "mo.full.p": "O modelo completo, pronto para carregar sem PEFT.",
    "mo.gguf.p": "Quantizado para o llama.cpp e inferência local.",
    "mo.note": "Os pesos no Hugging Face são uma réplica treinada no Recogna Lab com os mesmos dados e parâmetros da execução " +
      "original no Santos Dumont.",
    "mo.family": "A família Bode começou aqui", "mo.papers": 'Todos os artigos <i class="fa-solid fa-arrow-right"></i>',
    "u.title": "Como usar",
    "u.sub": "Carregue o Bode 7B com 🤗 Transformers e PEFT. É preciso ter acesso ao LLaMA 2 no Hugging Face e uma GPU " +
      "(Kaggle ou Colab funcionam).",
    copy: "Copiar",
    "c.title": "Citação", "c.sub": "Se o Bode ajudar na sua pesquisa, cite:",
    "c.thanks": '<i class="fa-solid fa-heart"></i> Agradecemos ao Laboratório Nacional de Computação Científica ' +
      "(LNCC/MCTI, Brasil) pelos recursos do supercomputador SDumont (projeto Fundunesp 2019/00697-8).",
  };

  const params = new URLSearchParams(location.search);
  let lang = params.get("lang") || localStorage.getItem("lang") ||
    ((navigator.language || "").toLowerCase().startsWith("pt") ? "pt" : "en");
  if (!["en", "pt"].includes(lang)) lang = "en";
  const t = (k) => UI[lang][k] ?? UI.en[k] ?? k;
  const num = (v, d = 1) => v.toLocaleString(lang === "pt" ? "pt-BR" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

  const ATTRS = ["aria-label"];
  const nodes = $$("[data-i18n]").map((el) => ({ el, key: el.dataset.i18n, en: el.innerHTML }));
  const attrNodes = [];
  ATTRS.forEach((a) => $$(`[data-i18n-${a}]`).forEach((el) =>
    attrNodes.push({ el, a, key: el.getAttribute(`data-i18n-${a}`), en: el.getAttribute(a) })));

  function applyStatic() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = t("title");
    nodes.forEach(({ el, key, en }) => { el.innerHTML = lang === "pt" && PT[key] != null ? PT[key] : en; });
    attrNodes.forEach(({ el, a, key, en }) => el.setAttribute(a, lang === "pt" && PT[key] != null ? PT[key] : en));
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  }
  function setLang(l) {
    lang = l;
    localStorage.setItem("lang", l);
    if (params.has("lang")) { params.delete("lang"); history.replaceState(null, "", location.pathname + (params.size ? "?" + params : "") + location.hash); }
    applyStatic();
    renderResults(false);
  }
  $$(".lang button").forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));

  // =====================================================================
  // Results chart: one ranked bar panel per task (small multiples)
  // =====================================================================
  let metric = "acc", view = "chart", chartSeen = false;
  const chartEl = $("#chart"), tableEl = $("#rtable"), tip = $("#tip");

  function rowsFor(task) {
    return MODELS.map((m, i) => ({ ...m, v: SCORES[metric][task.id][i] }))
      .sort((a, b) => (b.v ?? -1) - (a.v ?? -1));
  }

  function renderChart(animate) {
    chartEl.innerHTML = TASKS.map((task) => {
      const rows = rowsFor(task), scored = rows.filter((r) => r.v != null).length;
      return `
      <figure class="panel">
        <figcaption><h3>${esc(t("task." + task.id))}</h3><span>${esc(task.ds)} · ${num(task.n, 0)} ${esc(t("samples"))}</span></figcaption>
        <div class="bars">
          <div class="grid" aria-hidden="true"></div>
          ${rows.map((r, k) => {
            const label = r.v == null ? `${r.name}: ${t("na")}` : `${r.name}: ${num(r.v)}% (${t("rank").replace("{r}", k + 1).replace("{n}", scored)})`;
            return `
            <div class="row${r.ours ? " ours" : ""}" tabindex="0" role="img" aria-label="${esc(label)}"
                 data-name="${esc(r.name)}" data-v="${r.v ?? ""}" data-rank="${k + 1}" data-of="${scored}" data-task="${task.id}">
              <span class="mname">${esc(r.name)}</span>
              <span class="track" style="--w:${animate ? 0 : r.v ?? 0}">${r.v == null
                ? `<span class="na">${esc(t("na"))}</span>`
                : `<span class="bar"></span><span class="val">${num(r.v)}</span>`}</span>
            </div>`;
          }).join("")}
        </div>
        <div class="axis" aria-hidden="true">${[0, 25, 50, 75, 100].map((x) => `<span style="left:${x}%">${x}</span>`).join("")}</div>
      </figure>`;
    }).join("");
    if (animate) {
      // Let the zero widths paint, then grow every bar to its value.
      requestAnimationFrame(() => requestAnimationFrame(() =>
        $$(".row", chartEl).forEach((row) => $(".track", row).style.setProperty("--w", row.dataset.v || 0))));
    }
  }

  function renderTable() {
    const best = Object.fromEntries(TASKS.map((task) => [task.id, Math.max(...SCORES[metric][task.id].filter((v) => v != null))]));
    tableEl.innerHTML = `
      <table class="rtable">
        <caption class="sr-only">${esc(t(metric))}</caption>
        <thead><tr><th>${esc(t("model"))}</th>${TASKS.map((task) =>
          `<th>${esc(t("task." + task.id))}<small>${esc(task.ds)}</small></th>`).join("")}</tr></thead>
        <tbody>${MODELS.map((m, i) => `
          <tr class="${m.ours ? "ours" : ""}">
            <td><i class="sw ${m.ours ? "sw-ours" : "sw-base"}"></i>${esc(m.name)}</td>
            ${TASKS.map((task) => {
              const v = SCORES[metric][task.id][i];
              return v == null ? `<td title="${esc(t("na"))}">—</td>` : `<td class="${v === best[task.id] ? "best" : ""}">${num(v)}</td>`;
            }).join("")}
          </tr>`).join("")}
        </tbody>
      </table>`;
  }

  function renderResults(animate) {
    chartEl.hidden = view !== "chart";
    tableEl.hidden = view !== "table";
    renderChart(animate && chartSeen);
    renderTable();
    hideTip();
  }

  $$("[data-metric]").forEach((b) => (b.onclick = () => {
    metric = b.dataset.metric;
    $$("[data-metric]").forEach((x) => x.classList.toggle("on", x === b));
    renderResults(true);
  }));
  $$("[data-view]").forEach((b) => (b.onclick = () => {
    view = b.dataset.view;
    $$("[data-view]").forEach((x) => x.classList.toggle("on", x === b));
    renderResults(true);
  }));

  // Tooltip: per bar, on hover and keyboard focus.
  function showTip(row, x, y) {
    const v = row.dataset.v, task = TASKS.find((k) => k.id === row.dataset.task);
    const ours = row.classList.contains("ours");
    tip.innerHTML = `<b><i class="tip-sw" style="background:var(${ours ? "--c-ours" : "--c-base"})"></i>${esc(row.dataset.name)}</b><br>` +
      (v ? `${esc(t(metric))}: <b>${num(+v)}%</b><small>${esc(t("rank").replace("{r}", row.dataset.rank).replace("{n}", row.dataset.of))}</small>`
         : `<small>${esc(t("na"))}</small>`) +
      `<small>${esc(t("task." + task.id))} · ${esc(task.ds)}</small>`;
    tip.hidden = false;
    const w = tip.offsetWidth, h = tip.offsetHeight;
    let left = x + 14, top = y - h - 12;
    if (left + w > innerWidth - 8) left = x - w - 14;
    if (top < 8) top = y + 18;
    tip.style.left = left + "px";
    tip.style.top = top + "px";
  }
  function hideTip() { tip.hidden = true; }
  chartEl.addEventListener("pointermove", (e) => {
    const row = e.target.closest(".row");
    row ? showTip(row, e.clientX, e.clientY) : hideTip();
  });
  chartEl.addEventListener("pointerleave", hideTip);
  chartEl.addEventListener("focusin", (e) => {
    const row = e.target.closest(".row");
    if (!row) return;
    const r = $(".track", row).getBoundingClientRect();
    showTip(row, r.left + r.width * 0.5, r.top);
  });
  chartEl.addEventListener("focusout", hideTip);
  addEventListener("scroll", hideTip, { passive: true });

  // =====================================================================
  // Code: syntax colors + copy buttons
  // =====================================================================
  const escCode = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  function highlight(src, rules) {
    let out = "", last = 0, m;
    rules.re.lastIndex = 0;
    while ((m = rules.re.exec(src))) {
      out += escCode(src.slice(last, m.index));
      out += `<span class="tok-${rules.kind(m[0])}">${escCode(m[0])}</span>`;
      last = rules.re.lastIndex;
    }
    return out + escCode(src.slice(last));
  }
  const PY = {
    re: /("""[\s\S]*?"""|"[^"\n]*"|#[^\n]*|\b(?:from|import|as|def|return|True|False|None)\b|\b\d+(?:\.\d+)?\b)/g,
    kind: (s) => (s[0] === "#" ? "c" : s[0] === '"' ? "s" : /^\d/.test(s) ? "n" : "k"),
  };
  const BIB = {
    re: /(@\w+|\b\w+(?==\{))/g,
    kind: (s) => (s[0] === "@" ? "k" : "f"),
  };
  const RAW = {};
  $$(".code-block code").forEach((code) => {
    const src = code.textContent;
    RAW[code.parentElement.id] = src;
    code.innerHTML = highlight(src, code.classList.contains("lang-bib") ? BIB : PY);
  });
  $$(".copy").forEach((btn) => (btn.onclick = async () => {
    const label = $("span", btn);
    try {
      await navigator.clipboard.writeText(RAW[btn.dataset.copy]);
    } catch (e) {
      const ta = Object.assign(document.createElement("textarea"), { value: RAW[btn.dataset.copy] });
      document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    btn.classList.add("done"); label.textContent = t("copied");
    setTimeout(() => { btn.classList.remove("done"); label.textContent = t("copy"); }, 1600);
  }));

  // =====================================================================
  // Nav: scrolled state, progress, scrollspy, mobile menu
  // =====================================================================
  $("#year").textContent = new Date().getFullYear();
  const nav = $("#nav"), progress = $("#progress");
  const links = $$("#nav-links a");
  const sections = links.map((a) => $(a.getAttribute("href")));
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", y > 30);
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    let current = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.35) current = i; });
    if (innerHeight + y >= document.documentElement.scrollHeight - 4) current = sections.length - 1;
    links.forEach((a, i) => a.classList.toggle("active", i === current));
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("load", onScroll);
  addEventListener("hashchange", () => setTimeout(onScroll, 50));

  const burger = $("#nav-burger"), menu = $("#nav-links");
  burger.onclick = () => burger.setAttribute("aria-expanded", menu.classList.toggle("open"));
  links.forEach((a) => a.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest && e.target.closest(".card");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  });

  // Reveal on scroll; the bars grow the first time the chart comes into view.
  let pending = $$(".reveal");
  pending.forEach((el, i) => (el.style.transitionDelay = (i % 3) * 60 + "ms"));
  const reveal = () => {
    pending = pending.filter((el) => {
      if (el.getBoundingClientRect().top < innerHeight * 0.94) { el.classList.add("in"); return false; }
      return true;
    });
    if (!chartSeen && chartEl.getBoundingClientRect().top < innerHeight * 0.85) {
      chartSeen = true;
      renderResults(true);
    }
    if (!pending.length && chartSeen) removeEventListener("scroll", reveal);
  };

  applyStatic();
  renderResults(false);
  // Start the chart at zero so it can grow into view.
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    $$(".row", chartEl).forEach((row) => $(".track", row).style.setProperty("--w", 0));
  } else {
    chartSeen = true;
  }
  addEventListener("scroll", reveal, { passive: true });
  addEventListener("resize", reveal);
  reveal();
  onScroll();
})();
