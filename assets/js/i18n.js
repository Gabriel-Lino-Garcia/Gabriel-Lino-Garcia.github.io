// =====================================================================
//  TRANSLATIONS
//  English lives in index.html itself; this file holds Portuguese (pt)
//  for every element marked with data-i18n="key", plus the strings
//  main.js needs (UI) in both languages.
// =====================================================================

window.I18N = {
  // ---------- Strings used by main.js ----------
  ui: {
    en: {
      title: "Gabriel Lino Garcia · LLMs for Brazilian Portuguese",
      newsMore: "Show older news",
      newsLess: "Show less",
      citesTitle: "Google Scholar citations",
      sortCites: "Most cited first",
      sortDate: "Newest first",
      Project: "Project page", Model: "Model", Dataset: "Dataset", Code: "Code", arXiv: "arXiv", Scholar: "Scholar",
    },
    pt: {
      title: "Gabriel Lino Garcia · LLMs para o português brasileiro",
      newsMore: "Ver notícias anteriores",
      newsLess: "Ver menos",
      citesTitle: "Citações no Google Scholar",
      sortCites: "Mais citados primeiro",
      sortDate: "Mais recentes primeiro",
      Project: "Página do projeto", Model: "Modelo", Dataset: "Dataset", Code: "Código", arXiv: "arXiv", Scholar: "Scholar",
    },
  },

  // ---------- Portuguese for data-i18n elements ----------
  pt: {
    "nav.about": "Sobre",
    "nav.news": "Notícias",
    "nav.research": "Pesquisa",
    "nav.oss": "Código aberto",
    "nav.pubs": "Publicações",
    "nav.bg": "Trajetória",
    "nav.menu": "Abrir menu",

    "hero.eyebrow": "Doutorando · UNESP · Recogna Lab",
    "hero.lede": 'Atuo no desenvolvimento e na adaptação de <span class="hl">modelos de linguagem abertos para o português brasileiro</span> e ao <span class="hl">domínio médico</span>.',
    "hero.bio1": 'Sou doutorando em Ciência da Computação na <b>Universidade Estadual Paulista (UNESP)</b>, no ' +
      '<a href="https://recogna.tech/" target="_blank" rel="noopener"><b>Recogna Lab</b></a>, liderado pelo Prof. Dr. João Paulo Papa. ' +
      'Também sou membro do <a href="https://www.aim-health.ufscar.br/" target="_blank" rel="noopener"><b>AIM-Health</b></a> ' +
      '(AI-Based Support for Mental Health Communication), um projeto de pesquisa Brasil–Reino Unido. Minha pesquisa abrange ' +
      'aprendizado de máquina e processamento de linguagem natural, com foco em fazer LLMs modernos funcionarem bem, e de forma ' +
      'responsável, para quem fala português.',
    "hero.bio2": 'Sou o criador e autor principal do <a href="bode/"><b>Bode</b></a>, um dos primeiros LLMs abertos ajustados por instruções para o ' +
      'português brasileiro. Ele virou uma família de modelos, com variantes pequenas, de raciocínio e médicas que somam mais de ' +
      '<b>117 mil downloads</b>. Hoje meu foco são <b>modelos de linguagem para a medicina</b>: benchmarks de QA clínico, ' +
      'recuperação de informação em bulas de medicamentos, ensembles em tempo de inferência e modelos de visão e linguagem para ' +
      'raios X de tórax.',
    "hero.bio3": 'Antes dos LLMs, trabalhei com desinformação: no mestrado, construí o <b>FakeRecogna</b>, um corpus brasileiro de ' +
      'notícias falsas. Antes disso, cursei Análise e Desenvolvimento de Sistemas na Fatec Garça.',
    "hero.chips": '<li>Grandes Modelos de Linguagem</li><li>PLN em Português</li><li>IA na Saúde</li>' +
      '<li>Raciocínio</li><li>Modelos de Visão e Linguagem</li><li>PLN para Saúde Mental</li><li>LLMs Eficientes</li>',
    "hero.email": "E-mail",
    "hero.photo": "Foto de Gabriel Lino Garcia",
    "hero.loc": "Bauru, SP · Brasil",

    "stat.cites": "citações",
    "stat.h": "índice h",
    "stat.dl": "downloads dos modelos",
    "stat.pubs": "publicações",

    "news.title": "Notícias",

    "research.title": "Pesquisa",
    "research.sub": "Quatro linhas que se repetem no meu trabalho.",
    "r1.h": "LLMs para o português brasileiro",
    "r1.p": "A maioria dos LLMs abertos é treinada principalmente em inglês. Eu os adapto ao português de forma eficiente, " +
      "com ajuste por instruções, modelos pequenos, quantização e, mais recentemente, raciocínio em português. Disso nasceu a família Bode.",
    "r1.refs": "<span>Bode</span><span>GemBode &amp; PhiBode</span><span>Família Bode · JBCS</span><span>Bode Reasoning</span>",
    "r2.h": "Modelos de linguagem para a medicina",
    "r2.p": "Benchmarks e baselines fortes para LLMs médicos em português: QA clínico, a prova nacional de medicina, RAG sobre " +
      "bulas, ensembles em tempo de inferência, fidelidade e calibração, e modelos de visão e linguagem para raios X de tórax.",
    "r3.h": "Desinformação e recursos para o português",
    "r3.p": "Datasets e modelos para detecção de notícias falsas, sumarização, análise de sentimentos e discurso de ódio em " +
      "português, feitos para que outros pesquisadores tenham com o que trabalhar.",
    "r3.refs": "<span>FakeRecogna</span><span>RecognaSumm</span><span>Discurso de ódio · BERTimbau</span>",
    "r4.h": "LLMs eficientes e confiáveis",
    "r4.p": "Bons resultados com modelos pequenos e comprimidos, e modelos em que dá para confiar: quantização, aprendizado em " +
      "contexto para modelos de linguagem pequenos e frameworks de explicabilidade para decisões apoiadas por LLMs.",
    "r4.refs": "<span>Quantização · CIARP</span><span>ICL para SLMs · STIL</span><span>Explicabilidade · RTSI</span>",

    "oss.title": "Código aberto",
    "oss.sub": 'Modelos e datasets lançados com a equipe do Recogna no ' +
      '<a href="https://huggingface.co/recogna-nlp" target="_blank" rel="noopener">Hugging Face</a>.',

    "pubs.title": "Publicações",
    "pubs.sub": 'Número de citações do <a href="https://scholar.google.com.br/citations?user=51Du30IAAAAJ" target="_blank" ' +
      'rel="noopener">Google Scholar</a>. <span class="me-key">Sublinhado</span> = eu.',
    "pubs.selected": "Destaques",
    "pubs.all": "Todas",
    "pubs.any": "Todos os tipos",
    "pubs.conf": "Conferência",
    "pubs.journal": "Periódico",
    "pubs.preprint": "Preprint",
    "pubs.search": "Buscar título, autor, evento…",
    "pubs.empty": "Nenhuma publicação corresponde à busca.",

    "bg.title": "Trajetória",
    "bg.groups": "Grupos de pesquisa",
    "bg.edu": "Formação",
    "g1.where": "Universidade Estadual Paulista (UNESP)",
    "g1.p": "Grupo de pesquisa em reconhecimento de padrões e aprendizado de máquina, onde desenvolvo a família Bode e meu " +
      "trabalho com LLMs médicos.",
    "g1.lead": "<span>Liderado por</span> Prof. Dr. João Paulo Papa",
    "g2.where": "AI-Based Support for Mental Health Communication · Brasil–Reino Unido",
    "g2.p": "Projeto internacional de IA e PLN para ajudar a detectar sinais de depressão e apoiar intervenções em saúde mental.",
    "g2.lead": "<span>Coordenado por</span> Profa. Dra. Aline Villavicencio, Profa. Dra. Helena Caseli e Prof. Dr. Rodrigo Wilkens",
    "e1.when": "2025 – atual",
    "e1.h": "Doutorado em Ciência da Computação",
    "e1.where": "Universidade Estadual Paulista (UNESP) · Recogna Lab",
    "e1.p": "Aprendizado de máquina e processamento de linguagem natural. Grandes modelos de linguagem para o português e para a área médica.",
    "e2.h": "Mestrado em Ciência da Computação",
    "e2.p": "Dissertação: <i>Detecção de Fake News Utilizando Aprendizado de Máquina</i>.",
    "e3.h": "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    "e3.p": "Iniciação científica no grupo RACTSEW, sobre e-learning, gamificação e análise de fraudes em licitações públicas.",

    "contact.h": "Vamos conversar.",
    "contact.p": "Estou aberto a colaborações em LLMs para o português, PLN médico e de saúde mental, e avaliação de modelos.",
    "footer.top": "Voltar ao topo",
  },
};
