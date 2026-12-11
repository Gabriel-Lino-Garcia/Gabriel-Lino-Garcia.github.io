// =====================================================================
//  SITE DATA: edit this file to update news, open-source resources
//  and publications. The page re-renders from it automatically.
// =====================================================================

// Name variants highlighted in author lists
window.ME = ["G. L. Garcia", "G. Garcia"];

// ---------------------------------------------------------------------
//  NEWS: newest first
// ---------------------------------------------------------------------
window.NEWS = [
  { date: "2026", tag: "SIBGRAPI", html: "<b>Text-Bridged Contrastive Pretraining</b> for chest radiographs, using privileged CT information, accepted at <b>SIBGRAPI 2026</b>." },
  { date: "2026", tag: "CBMS", html: "Three papers at <b>IEEE CBMS 2026</b>: inference-time ensembles for medical QA, small Portuguese vision-language models for chest X-rays, and faithfulness and calibration of medical LLMs." },
  { date: "2026", tag: "PROPOR", html: "<b>Think Portuguese with Bode Reasoning</b> and two more papers, on clinical RAG and the Brazilian medical exam, accepted at <b>PROPOR 2026</b>." },
  { date: "2026", tag: "LREC", html: "<b>EduBench</b>, a Portuguese benchmark for open-ended discursive question answering, accepted at <b>LREC 2026</b>." },
  { date: "2026", tag: "Release", html: "Released <a href=\"https://huggingface.co/recogna-nlp/bode-reasoning-8B\" target=\"_blank\" rel=\"noopener\">Bode Reasoning 8B</a>, a Portuguese reasoning model." },
  { date: "2025", tag: "JBCS", html: "Three papers in the <b>Journal of the Brazilian Computer Society</b>, including <i>The Bode Family of Large Language Models</i>." },
  { date: "2024", tag: "Release", html: "<b>Bode</b>, our open LLM for Brazilian Portuguese, is out. The Bode models have now passed <b>117k downloads</b> on Hugging Face." },
];

// ---------------------------------------------------------------------
//  OPEN-SOURCE MODELS & DATASETS (Hugging Face, as of Dec 2026)
// ---------------------------------------------------------------------
window.RESOURCES = [
  { kind: "Model", name: "Bode 7B / 13B", desc: "LLaMA-2-based LLMs instruction-tuned for Brazilian Portuguese. The first model of the Bode family.", stat: "78k+ downloads", url: "https://huggingface.co/recogna-nlp/bode-7b-alpaca-pt-br" },
  { kind: "Model", name: "Bode Reasoning 8B", desc: "A Portuguese model that reasons step by step in Portuguese before it answers.", stat: "New · 2026", url: "https://huggingface.co/recogna-nlp/bode-reasoning-8B" },
  { kind: "Model", name: "GemBode & PhiBode", desc: "Small language models (2B–3.8B) adapted to Brazilian Portuguese for low-resource deployment.", stat: "17k+ downloads", url: "https://huggingface.co/recogna-nlp/GemBode-2b-it" },
  { kind: "Model", name: "Doutor Bode", desc: "Bode models adapted to medicine in Portuguese with clinical instruction data.", stat: "1.3k+ downloads", url: "https://huggingface.co/recogna-nlp/doutor-bode-v2" },
  { kind: "Dataset", name: "FakeRecogna", desc: "A corpus of real and fake Brazilian news for misinformation detection.", stat: "Dataset + code", url: "https://huggingface.co/datasets/recogna-nlp/FakeRecogna", code: "https://github.com/Gabriel-Lino-Garcia/FakeRecogna" },
  { kind: "Dataset", name: "RecognaSumm", desc: "A large Brazilian Portuguese news summarization dataset.", stat: "Dataset", url: "https://huggingface.co/datasets/recogna-nlp/recognasumm" },
  { kind: "Dataset", name: "EduBench", desc: "A benchmark for open-ended discursive question answering in Portuguese.", stat: "LREC 2026", url: "https://huggingface.co/datasets/recogna-nlp/EduBench" },
  { kind: "Dataset", name: "Bulas QA", desc: "Clinical question answering over Brazilian drug leaflets, for evaluating RAG.", stat: "PROPOR 2026", url: "https://huggingface.co/datasets/recogna-nlp/bulas_qa" },
];

// ---------------------------------------------------------------------
//  PUBLICATIONS
//  type: conference | journal | preprint | chapter | thesis
//  selected: true -> shown under "Selected"
//  cites: Google Scholar citations (Dec 2026)
// ---------------------------------------------------------------------
const PROPOR16 = "Proceedings of the 16th International Conference on Computational Processing of Portuguese (PROPOR)";
const PROPOR17 = "Proceedings of the 17th International Conference on Computational Processing of Portuguese (PROPOR)";
const CBMS26 = "IEEE 39th International Symposium on Computer-Based Medical Systems (CBMS)";
const CIARP = "Iberoamerican Congress on Pattern Recognition (CIARP)";
const JBCS = "Journal of the Brazilian Computer Society";

window.PUBS = [
  // ---------- 2026 ----------
  { year: 2026, abbr: "PROPOR", type: "conference", selected: true, cites: 4,
    title: "Think Portuguese with Bode Reasoning",
    authors: ["G. L. Garcia", "A. F. Schuck", "J. R. R. Manesco", "P. H. Paiola", "L. A. Passos", "J. P. Papa"],
    venue: PROPOR17,
    links: { Model: "https://huggingface.co/recogna-nlp/bode-reasoning-8B", Dataset: "https://huggingface.co/datasets/recogna-nlp/Bode-reasoning" } },
  { year: 2026, abbr: "CBMS", type: "conference", selected: true,
    title: "Enhancing Medical Question Answering in Open LLMs via Inference-Time Ensembles",
    authors: ["G. L. Garcia", "A. L. A. Garcia", "R. S. Sikora", "J. R. R. Manesco", "P. H. Paiola", "J. P. Papa"],
    venue: CBMS26 },
  { year: 2026, abbr: "CBMS", type: "conference",
    title: "Enhancing Brazilian Portuguese Small Visual Language Models Through Progressive Learning for Thorax X-Ray Analysis",
    authors: ["G. L. Garcia", "L. A. Passos", "J. R. R. Manesco", "P. H. Paiola", "J. V. M. Correia", "J. P. Papa"],
    venue: CBMS26 },
  { year: 2026, abbr: "CBMS", type: "conference",
    title: "Faithfulness and Uncertainty Calibration of Large Language Models in Portuguese Medical Question Answering",
    authors: ["J. V. M. Correia", "J. R. R. Manesco", "G. L. Garcia", "G. C. Tunes", "J. A. S. Bittencourt", "et al."],
    venue: CBMS26 },
  { year: 2026, abbr: "PROPOR", type: "conference", cites: 1,
    title: "Retrieval-Augmented Generation for Clinical Question Answering in Portuguese Drug Leaflets: Benefits and Limitations",
    authors: ["G. L. Garcia", "P. H. Paiola", "J. V. M. Correia", "D. Rodrigues", "J. P. Papa"],
    venue: PROPOR17,
    links: { Dataset: "https://huggingface.co/datasets/recogna-nlp/bulas_qa" } },
  { year: 2026, abbr: "PROPOR", type: "conference", cites: 2,
    title: "Class of LLMs: Benchmarking Large Language Models on the Brazilian National Medical Examination",
    authors: ["J. V. M. Correia", "P. H. A. de Castro", "G. L. Garcia", "P. H. Paiola", "J. P. Papa"],
    venue: PROPOR17 },
  { year: 2026, abbr: "SIBGRAPI", type: "conference",
    title: "Text-Bridged Contrastive Pretraining with Privileged CT Information for Chest Radiographs",
    authors: ["J. R. R. Manesco", "Y. R. Sobrinho", "G. L. Garcia", "L. C. M. Junior", "J. P. Papa"],
    venue: "39th SIBGRAPI Conference on Graphics, Patterns and Images (SIBGRAPI)" },
  { year: 2026, abbr: "LREC", type: "conference",
    title: "EduBench: A Portuguese Benchmark for Open-Ended Discursive Question Answering",
    authors: ["P. H. Paiola", "L. G. D. Mendes", "B. de Oliveira Monchelato", "A. da Fonseca Schuck", "G. L. Garcia", "et al."],
    venue: "Proceedings of the Fifteenth Language Resources and Evaluation Conference (LREC)",
    links: { Dataset: "https://huggingface.co/datasets/recogna-nlp/EduBench" } },
  { year: 2026, abbr: "STIL", type: "conference", cites: 1,
    title: "Prompt Engineering for Small Language Models: Evaluating ICL for Portuguese Sentiment Analysis",
    authors: ["A. F. Schuck", "G. L. Garcia", "J. R. R. Manesco", "P. H. Paiola", "L. A. Passos", "J. P. Papa"],
    venue: "Proceedings of the 17th Brazilian Symposium in Information and Human Language Technology (STIL)" },
  { year: 2026, abbr: "arXiv", type: "preprint", cites: 2,
    title: "Protection Is (Nearly) All You Need: Structural Protection Dominates Scoring in Globally Capped KV Eviction",
    authors: ["G. Garcia"], venue: "arXiv preprint arXiv:2605.18053",
    links: { arXiv: "https://arxiv.org/abs/2605.18053" } },
  { year: 2026, abbr: "arXiv", type: "preprint", cites: 1,
    title: "No Free Swap: Protocol-Dependent Layer Redundancy in Transformers",
    authors: ["G. Garcia"], venue: "arXiv preprint arXiv:2605.16234",
    links: { arXiv: "https://arxiv.org/abs/2605.16234" } },
  { year: 2026, abbr: "Chapter", type: "chapter",
    title: "Capítulo 5: Sumarização Automática",
    authors: ["J. W. da Cruz Souza", "P. C. F. Cardoso", "C. A. Paixão", "P. H. Paiola", "G. L. Garcia", "et al."],
    venue: "Book chapter" },

  // ---------- 2025 ----------
  { year: 2025, abbr: "CBMS", type: "conference", selected: true, cites: 8,
    title: "A Step Forward for Medical LLMs in Brazilian Portuguese: Establishing a Benchmark and a Strong Baseline",
    authors: ["G. L. Garcia", "J. R. R. Manesco", "P. H. Paiola", "P. H. C. Ribeiro", "A. L. A. Garcia", "J. P. Papa"],
    venue: "IEEE 38th International Symposium on Computer-Based Medical Systems (CBMS), pp. 214–219" },
  { year: 2025, abbr: "JBCS", type: "journal", selected: true, cites: 4,
    title: "The Bode Family of Large Language Models: Investigating the Frontiers of LLMs in Brazilian Portuguese",
    authors: ["P. H. Paiola", "G. L. Garcia", "J. V. M. Correia", "J. R. R. Manesco", "A. L. A. Garcia", "J. P. Papa"],
    venue: JBCS + ", 31(1), 917–938" },
  { year: 2025, abbr: "JBCS", type: "journal", cites: 4,
    title: "Evaluating Large Language Models for Brazilian Portuguese Sentiment Analysis: A Comparative Study of Multilingual State-of-the-Art vs. Brazilian Portuguese Fine-Tuned LLMs",
    authors: ["A. da Fonseca Schuck", "G. L. Garcia", "J. R. R. Manesco", "P. H. Paiola", "J. P. Papa"],
    venue: JBCS + ", 31(1), 884–916" },
  { year: 2025, abbr: "JBCS", type: "journal", cites: 3,
    title: "Abstractive Summarization with LLMs for Texts in Brazilian Portuguese",
    authors: ["H. A. P. G. De Camargo", "P. H. Paiola", "G. L. Garcia", "J. P. Papa"],
    venue: JBCS + ", 31(1), 1030–1048" },
  { year: 2025, abbr: "RTSI", type: "conference",
    title: "Enhancing Governance and Explainability in Large Language Models: A Framework for Interpretability-Driven Decision-Making",
    authors: ["P. H. Paiola", "G. L. Garcia", "J. R. R. Manesco", "L. Miranda", "M. P. de Salvo", "J. P. Papa"],
    venue: "IEEE 9th Forum on Research and Technologies for Society and Industry (RTSI)" },

  // ---------- 2024 ----------
  { year: 2024, abbr: "arXiv", type: "preprint", selected: true, cites: 38,
    title: "Introducing Bode: A Fine-Tuned Large Language Model for Portuguese Prompt-Based Task",
    authors: ["G. L. Garcia", "P. H. Paiola", "L. H. Morelli", "G. Candido", "A. C. Júnior", "D. S. Jodas", "et al."],
    venue: "arXiv preprint arXiv:2401.02909",
    links: { arXiv: "https://arxiv.org/abs/2401.02909", Model: "https://huggingface.co/recogna-nlp/bode-7b-alpaca-pt-br" } },
  { year: 2024, abbr: "arXiv", type: "preprint", selected: true, cites: 22,
    title: "A Review on Scientific Knowledge Extraction using Large Language Models in Biomedical Sciences",
    authors: ["G. L. Garcia", "J. R. R. Manesco", "P. H. Paiola", "L. Miranda", "M. P. de Salvo", "J. P. Papa"],
    venue: "arXiv preprint arXiv:2412.03531",
    links: { arXiv: "https://arxiv.org/abs/2412.03531" } },
  { year: 2024, abbr: "CIARP", type: "conference", selected: true, cites: 5,
    title: "GemBode and PhiBode: Adapting Small Language Models to Brazilian Portuguese",
    authors: ["G. L. Garcia", "P. H. Paiola", "E. Garcia", "J. R. R. Manesco", "J. P. Papa"],
    venue: CIARP + ", pp. 228–243",
    links: { Model: "https://huggingface.co/recogna-nlp/GemBode-2b-it" } },
  { year: 2024, abbr: "PROPOR", type: "conference", cites: 17,
    title: "Text Summarization and Temporal Learning Models Applied to Portuguese Fake News Detection in a Novel Brazilian Corpus Dataset",
    authors: ["G. L. Garcia", "P. H. Paiola", "D. S. Jodas", "L. A. Sugi", "J. P. Papa"],
    venue: PROPOR16 },
  { year: 2024, abbr: "PROPOR", type: "conference", cites: 14,
    title: "RecognaSumm: A Novel Brazilian Summarization Dataset",
    authors: ["P. H. Paiola", "G. L. Garcia", "D. S. Jodas", "J. V. M. Correia", "L. A. Sugi", "J. P. Papa"],
    venue: PROPOR16,
    links: { Dataset: "https://huggingface.co/datasets/recogna-nlp/recognasumm" } },
  { year: 2024, abbr: "arXiv", type: "preprint", cites: 11,
    title: "Adapting LLMs for the Medical Domain in Portuguese: A Study on Fine-Tuning and Model Evaluation",
    authors: ["P. H. Paiola", "G. L. Garcia", "J. R. R. Manesco", "M. Roder", "D. Rodrigues", "J. P. Papa"],
    venue: "arXiv preprint arXiv:2410.00163",
    links: { arXiv: "https://arxiv.org/abs/2410.00163" } },
  { year: 2024, abbr: "CIARP", type: "conference", cites: 2,
    title: "Impact of Quantization on Large Language Models for Portuguese Classification Tasks",
    authors: ["D. S. Jodas", "G. L. Garcia", "P. H. Paiola", "J. R. R. Manesco", "J. P. Papa"],
    venue: CIARP + ", pp. 213–227" },
  { year: 2024, abbr: "CIARP", type: "conference", cites: 2,
    title: "Hate Speech Detection in Portuguese Using BERTimbau",
    authors: ["J. O. R. F. Frediani", "G. L. Garcia", "P. H. Paiola", "L. A. Passos", "J. P. Papa", "A. N. Marana"],
    venue: CIARP + ", pp. 244–255" },
  { year: 2024, abbr: "ENIAC", type: "conference", cites: 1,
    title: "Comparison of Relation Extraction Models for Generating Knowledge Graphs in the Oil Drilling Domain",
    authors: ["G. H. G. Ticianeli", "A. C. Junior", "I. R. Guilherme", "B. E. Penteado", "S. R. Perrout", "et al."],
    venue: "Encontro Nacional de Inteligência Artificial e Computacional (ENIAC), pp. 707–718" },

  // ---------- 2023 ----------
  { year: 2023, abbr: "VISAPP", type: "conference", cites: 2,
    title: "FakeRecogna Anomaly: Fake News Detection in a New Brazilian Corpus",
    authors: ["G. L. Garcia", "L. C. S. Afonso", "L. A. Passos", "D. S. Jodas", "K. A. P. da Costa", "J. P. Papa"],
    venue: "VISIGRAPP (VISAPP), pp. 830–837" },
  { year: 2023, abbr: "MSc", type: "thesis", cites: 1,
    title: "Detecção de Fake News Utilizando Aprendizado de Máquina",
    authors: ["G. L. Garcia"],
    venue: "Master's dissertation, São Paulo State University (UNESP)" },

  // ---------- 2022 ----------
  { year: 2022, abbr: "PROPOR", type: "conference", selected: true, cites: 28,
    title: "FakeRecogna: A New Brazilian Corpus for Fake News Detection",
    authors: ["G. L. Garcia", "L. C. S. Afonso", "J. P. Papa"],
    venue: "International Conference on Computational Processing of the Portuguese Language (PROPOR)",
    links: { Code: "https://github.com/Gabriel-Lino-Garcia/FakeRecogna", Dataset: "https://huggingface.co/datasets/recogna-nlp/FakeRecogna" } },
  { year: 2022, abbr: "ICALEE", type: "conference", cites: 1,
    title: "The Use of Games in the Teaching of Production Engineering: A List Based on Publications in Scopus",
    authors: ["B. A. Machado", "B. Y. Hottaá", "G. L. Garcia", "J. de Souza"],
    venue: "International Conference on Active Learning in Engineering Education" },

  // ---------- Earlier ----------
  { year: 2019, abbr: "Chapter", type: "chapter", cites: 1,
    title: "Estudo sobre a Competência da Modalidade Gamificação em um Ambiente Virtual de Aprendizagem Engajadora",
    authors: ["C. G. Távora", "G. L. Garcia", "C. E. da Trindade Ribeiro", "J. P. Albino"],
    venue: "Games e Gamificação" },
  { year: 2018, abbr: "e-Fatec", type: "journal",
    title: "Avaliação de Superfaturamento em Licitações Públicas",
    authors: ["G. L. Garcia", "J. B. C. Neto"],
    venue: "Revista Eletrônica e-Fatec, 8(1)",
    links: { Code: "https://github.com/Gabriel-Lino-Garcia/Analise-de-superfaturamento-em-licitacoes-publicas" } },
  { year: 2018, abbr: "Congress", type: "conference",
    title: "Só Programação: A Projeção de um Sistema em Distintas Linguagens de Programação",
    authors: ["C. G. Távora", "G. L. Garcia", "C. E. da Trindade Ribeiro", "E. S. Motta"],
    venue: "1º Congresso sobre Ambiente, Tecnologia e Educação" },
  { year: 2017, abbr: "JORNACITEC", type: "conference",
    title: "A “Escola na Nuvem”: A Educação no Ambiente Rural",
    authors: ["C. G. Távora", "G. L. Garcia", "C. E. da Trindade Ribeiro"],
    venue: "VI JORNACITEC – Jornada Científica e Tecnológica" },
];
