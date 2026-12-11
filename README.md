# gabriel-lino-garcia.github.io

Personal academic website of **Gabriel Lino Garcia**: PhD student at UNESP (RECOGNA Lab), working on LLMs for Brazilian Portuguese and medical NLP.

Live at **https://gabriel-lino-garcia.github.io/**

## Updating

Everything that changes often lives in [`assets/js/data.js`](assets/js/data.js):

- `NEWS`: news items, newest first (`html` = English, `pt` = Portuguese)
- `RESOURCES`: models and datasets in the Open Source section (`desc`/`desc_pt`, `stat`/`stat_pt`)
- `PUBS`: publications (`selected: true` puts a paper in the "Selected" tab, which is sorted by `cites`;
  "All" is sorted by year, newest first)

The bio, research areas and education are in [`index.html`](index.html) (English). Their Portuguese versions are in
[`assets/js/i18n.js`](assets/js/i18n.js), keyed by each element's `data-i18n` attribute. When you change a text in
`index.html`, update the same key in `i18n.js`.

The EN / PT-BR switch remembers the visitor's choice; first-time visitors get Portuguese if their browser is in
Portuguese. You can also link straight to one language with `?lang=pt` or `?lang=en`.

Styling is in [`assets/css/style.css`](assets/css/style.css).
Push to `main` and GitHub Pages redeploys automatically.
