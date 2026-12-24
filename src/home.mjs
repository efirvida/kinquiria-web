/** The two front pages. Everything else of the site is Markdown in content/. */
import { SITE } from "./layout.mjs";

const row = (picture, title, text, link) =>
  `<div class="row"><div class="row-text"><h3>${title}</h3><p>${text}</p>${link ? `<p><a href="${link[0]}">${link[1]}</a></p>` : ""}</div>${picture}</div>`;
const point = ([title, text]) => `<li><strong>${title}</strong>${text}</li>`;
const chevron = '<svg class="icon faq-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const question = ([asked, answer]) => `<details class="faq-item"><summary>${asked}${chevron}</summary><p>${answer}</p></details>`;
const section = (title, lead, body, alt = false) =>
  `<section class="section${alt ? " section-alt" : ""}"><div class="container"><div class="section-head"><h2>${title}</h2>${lead ? `<p class="section-lead">${lead}</p>` : ""}</div>${body}</div></section>`;
const hero = (h1, lead, actions, meta, visual) =>
  `<section class="hero"><div class="container"><div class="hero-inner"><h1>${h1}</h1><p class="lead">${lead}</p><div class="hero-actions">${actions
    .map(([href, name], index) => `<a class="button button-${index === 0 ? "primary" : "secondary"}" href="${href}">${name}</a>`)
    .join("")}</div><ul class="hero-meta">${meta.map((item) => `<li>${item}</li>`).join("")}</ul></div><div class="hero-visual">${visual}</div></div></section>`;

export function home({ shot, byPath, card }) {
  const cards = (...paths) => `<div class="cards">${paths.map((path) => card(byPath.get(path))).join("")}</div>`;
  return {
    path: "",
    lang: "en",
    also: "/es",
    isHome: true,
    title: "Kinquiria: open-source software for scientific research",
    description: "Find papers, read PDFs, take data out of figures, run notebooks and write in LaTeX in one free desktop application. Your files stay on your computer.",
    html: [
      hero(
        "From the first paper you read to the <em>one you write</em>",
        "Kinquiria is free, open-source software for scientific research. Papers, notes, data, notebooks and your manuscript live in one folder and are joined to each other, so you can always go back from a sentence to what supports it.",
        [["/help/get-started", "Get started"], ["/use-cases/worked-example", "See a whole investigation"]],
        ["Linux", "MIT licence", "No account", "Your files stay on your computer"],
        shot("map", "A map of an investigation in Kinquiria: two passages and a figure support a claim, and another paper speaks against it", "A real example: does metabolic rate follow one law? Two papers and our own data against a third.", true),
      ),
      section(
        "What you do with it",
        "Each part works alone. Together they save you from copying things between five programs and forgetting where they came from.",
        [
          row(shot("discover-works", "Works found for a question, with a decision about each one"), "Find the literature", "Ask a question, begin from papers you know, or build the search yourself from concepts and synonyms. It asks OpenAlex, Crossref, arXiv, Semantic Scholar and PubMed at once, and keeps how the search was done.", ["/help/find-literature", "How to search the literature"]),
          row(shot("reader-selection", "A PDF with a passage selected and the actions for it"), "Read, and keep the exact words", "Select a passage and it becomes a note that remembers its page. From a note you return to the paper in one click, today or in two years.", ["/help/read-and-annotate", "How to read and annotate"]),
          row(shot("chart-data", "A chart of a paper with its points marked and their values in a table"), "Get the data behind a figure", "The authors did not share their data, but you have their chart. Mark the axes, and Kinquiria finds the points and gives you a CSV with the uncertainty of each value. Printed tables become CSV too.", ["/guides/extract-data-from-graph-image", "How to extract data from a graph image"]),
          row(shot("notebook", "A notebook that fits two groups and draws the result"), "Analyse", "Jupyter notebooks and Python scripts, with their variables beside them and an environment for each project. A figure you keep remembers which cell made it.", ["/help/analyse-data", "How to analyse data"]),
          row(shot("claims", "Claims with their evidence for and against and their checks"), "Know what supports what you say", "Write what you defend as a claim. Put beside it the passages and results for it, and also those against it. You see what has been checked and what has not.", ["/help/claims", "How claims work"]),
          row(shot("manuscript", "A LaTeX paper with its PDF beside it"), "Write the paper", "A LaTeX editor that works offline, with the PDF beside it. You look for citations by title or author and insert the figures of your notebooks. Before you send it, a check lists what to look at.", ["/help/write-a-paper", "How to write a paper"]),
        ].join(""),
        true,
      ),
      section(
        "Yours from beginning to end",
        "",
        `<ul class="points">${[
          ["Normal files in a normal folder", "Your manuscript is a .tex, your notebooks are .ipynb, your data are .csv and your maps are JSON Canvas. If you stop using Kinquiria, everything still opens."],
          ["The AI is optional", 'There is an <a href="/help/agent">agent</a> that shows the passage behind each statement and asks before it changes anything. It uses the provider you connect. Without it, everything else works.'],
          ["Free and open", `The code is public under the MIT licence. You can read it, change it and <a href="${SITE.repo}/blob/main/CONTRIBUTING.md">take part</a>.`],
          ["Honest about what it does not know", "A value read from a chart shows its uncertainty. A claim with nothing checked says so. No score tells you that your paper is good."],
        ].map(point).join("")}</ul>`,
      ),
      section("For what you have to do now", "", cards("/use-cases/worked-example", "/use-cases/phd-thesis", "/use-cases/literature-review", "/use-cases/compare-with-published-data", "/use-cases/answer-reviewers", "/help/first-hour"), true),
      section(
        "Questions people ask",
        "",
        `<div class="faq-list">${[
          ["Is it ready to use?", "It is an early version and few people have used it for a real investigation. Your files are normal files, so you can try it on a copy of a project and lose nothing."],
          ["Does it work on Windows or macOS?", "It is made and tested on Linux. Nobody has tried it on the other two yet."],
          ["Does it replace Zotero?", "Only if you write in LaTeX. It imports the .bib that Zotero exports, but it has no plugin for Word or Google Docs."],
          ["Is my work sent anywhere?", 'Your folder stays on your computer. Searches go to the literature services, and what you ask the agent goes to the AI provider that you chose. <a href="/help/your-data">What leaves your computer</a> lists it.'],
          ["How much does it cost?", "Nothing. If you connect a paid AI provider, you pay that provider."],
        ].map(question).join("")}</div><p style="margin-top:28px"><a class="button button-primary" href="/help/get-started">Get started</a></p>`,
      ),
    ].join(""),
  };
}

export function homeEs({ shot, byPath, card }) {
  return {
    path: "/es",
    lang: "es",
    also: "/",
    isHome: true,
    title: "Kinquiria: software libre para la investigación científica",
    description: "Busca artículos, lee PDF, saca datos de gráficas, analiza en cuadernos y escribe en LaTeX en una sola aplicación libre. Tus archivos se quedan contigo.",
    html: [
      hero(
        "Del primer artículo que lees al <em>que escribes</em>",
        "Kinquiria es software libre y gratuito para la investigación científica. Artículos, notas, datos, cuadernos y manuscrito viven en una carpeta y están unidos entre sí: desde una frase siempre puedes volver a lo que la sostiene.",
        [["/es/empezar", "Empezar"], [SITE.repo, "Ver el código"]],
        ["Linux", "Licencia MIT", "Sin cuenta", "En español y en inglés"],
        shot("map", "Un mapa de una investigación: dos pasajes y una figura apoyan una afirmación, y otro artículo la contradice", "Un ejemplo real: ¿sigue el metabolismo una sola ley? La aplicación también está en español.", true),
      ),
      section(
        "Lo que haces con ella",
        "",
        [
          row(shot("discover-works", "Trabajos encontrados para una pregunta, con una decisión sobre cada uno"), "Encuentra la bibliografía", "Haz una pregunta, parte de artículos que conoces o construye la búsqueda con conceptos y sinónimos. Pregunta a la vez a OpenAlex, Crossref, arXiv, Semantic Scholar y PubMed, y guarda cómo se hizo."),
          row(shot("chart-data", "Una gráfica de un artículo con sus puntos marcados y sus valores"), "Recupera los datos de una gráfica", "No tienes los datos de los autores, pero sí su figura. Marca los ejes y obtén un CSV con la incertidumbre de cada valor.", ["/es/extraer-datos-de-una-grafica", "Cómo extraer datos de una gráfica"]),
          row(shot("notebook", "Un cuaderno que ajusta dos grupos y dibuja el resultado"), "Analiza", "Cuadernos de Jupyter y programas de Python, con sus variables al lado y un entorno para cada proyecto."),
          row(shot("claims", "Afirmaciones con su evidencia a favor y en contra"), "Sabe qué sostiene lo que dices", "Cada afirmación lleva al lado la evidencia a favor y también la que está en contra, y dice qué se ha comprobado y qué no."),
          row(shot("manuscript", "Un artículo en LaTeX con su PDF al lado"), "Escribe el artículo", "Un editor de LaTeX que funciona sin conexión, con el PDF al lado, citas que se buscan por título o autor y las figuras de tus cuadernos."),
        ].join(""),
        true,
      ),
      section("Sigue por aquí", "La ayuda completa está por ahora en inglés.", `<div class="cards">${["/es/empezar", "/es/extraer-datos-de-una-grafica", "/help"].map((path) => card(byPath.get(path))).join("")}</div>`),
    ].join(""),
  };
}
