/** What every page shares: its head, the bar, the help menu, the way it is shown and the foot. */
export const SITE = {
  url: "https://kinquiria.vercel.app",
  repo: "https://github.com/efirvida/kinquiria",
  updated: "2026-12-24",
  /** The address of the application to download. While there is none, the site says how to start it from its source. */
  download: undefined,
};

export const escape = (text) => String(text).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const WORDS = {
  en: {
    home: "Home", help: "Help", cases: "Use cases", guides: "Guides", start: "Get started", skip: "Skip to content", theme: "Change between light and dark", menu: "Menu",
    on: "On this page", next: "Go on with", updated: "Updated", foot: "Free and open-source software for scientific research. The screenshots show <a href=\"/use-cases/worked-example\">one real example</a>, made with open papers and data.",
    ask: "Something wrong or missing here?", tell: "Tell us", other: "Español", source: "Source code", licence: "MIT licence", part: "Take part", links: "Site",
  },
  es: {
    home: "Inicio", help: "Ayuda", cases: "Casos de uso", guides: "Guías", start: "Empezar", skip: "Ir al contenido", theme: "Cambiar entre claro y oscuro", menu: "Menú",
    on: "En esta página", next: "Sigue con", updated: "Actualizada", foot: "Software libre y gratuito para la investigación científica. Las capturas muestran <a href=\"/use-cases/worked-example\">un ejemplo real</a>, hecho con artículos y datos abiertos.",
    ask: "¿Falta algo o está mal?", tell: "Cuéntanoslo", other: "English", source: "Código", licence: "Licencia MIT", part: "Participar", links: "Sitio",
  },
};

const LOGO = (alt = "Kinquiria") =>
  ["light", "dark"].map((theme) => `<img class="logo logo-${theme}" src="/assets/logo-horizontal-${theme}.png" alt="${alt}" width="900" height="371">`).join("");

/** The bar of the site. The pages in Spanish are few, so their links go to those that exist. */
const links = (lang, words) =>
  lang === "es"
    ? [["/es/empezar", words.start], ["/es/extraer-datos-de-una-grafica", words.guides], ["/help", "Ayuda (en inglés)"]]
    : [["/help", words.help], ["/use-cases", words.cases], ["/guides", words.guides]];

/** The pages above this one: `/help/claims` is in `/help`. */
function trail(page, byPath, words) {
  const steps = [{ name: words.home, path: page.lang === "es" ? "/es" : "" }];
  const parts = page.path.split("/").slice(1, -1);
  parts.forEach((_, index) => {
    const path = `/${parts.slice(0, index + 1).join("/")}`;
    const above = byPath.get(path);
    if (above !== undefined) steps.push({ name: above.name ?? above.h1, path });
  });
  return [...steps, { name: page.name ?? page.h1, path: page.path }];
}

function data(page, steps) {
  const at = `${SITE.url}${page.path || "/"}`;
  const maker = { "@type": "Person", name: "Eduardo Firvida", url: "https://github.com/efirvida" };
  const graph = page.isHome
    ? [
        { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: `${SITE.url}/`, name: "Kinquiria", inLanguage: ["en", "es"] },
        {
          "@type": "SoftwareApplication", "@id": `${SITE.url}/#software`, name: "Kinquiria", url: `${SITE.url}/`, description: page.description,
          applicationCategory: "EducationalApplication", applicationSubCategory: "Scientific research software", operatingSystem: "Linux",
          screenshot: `${SITE.url}/shots/claims-light.webp`, softwareHelp: `${SITE.url}/help`, license: "https://opensource.org/license/mit", isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, author: maker, sameAs: SITE.repo,
        },
      ]
    : [
        {
          "@type": page.path.startsWith("/guides/") || page.path.startsWith("/es/") ? "Article" : "WebPage", headline: page.h1, description: page.description, url: at,
          mainEntityOfPage: at, dateModified: page.updated ?? SITE.updated, inLanguage: page.lang, image: `${SITE.url}/assets/og-image.png`, author: maker, isPartOf: { "@id": `${SITE.url}/#website` },
        },
        { "@type": "BreadcrumbList", itemListElement: steps.map((step, index) => ({ "@type": "ListItem", position: index + 1, name: step.name, item: `${SITE.url}${step.path || "/"}` })) },
      ];
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c");
}

export function layout(page, { html, contents }, { pages, byPath, card }) {
  const words = WORDS[page.lang];
  const at = `${SITE.url}${page.path || "/"}`;
  const steps = page.noindex || page.isHome ? [] : trail(page, byPath, words);
  const other = page.also; // The same page in the other language.
  const languages = other === undefined ? "" : [[page.lang, page.path], [page.lang === "en" ? "es" : "en", other === "/" ? "" : other]]
    .flatMap(([lang, path]) => [[lang, path], ...(lang === "en" ? [["x-default", path]] : [])])
    .map(([lang, path]) => `<link rel="alternate" hreflang="${lang}" href="${SITE.url}${path || "/"}">`).join("\n");
  const inHelp = page.path === "/help" || page.path.startsWith("/help/");
  const here = (path) => (path === page.path ? ' aria-current="page"' : "");
  const menu = inHelp
    ? `<nav class="side" aria-label="${words.help}"><details open><summary>${words.help}</summary><ul>${pages.filter(({ path }) => path === "/help" || path.startsWith("/help/")).map(({ path, name, h1 }) => `<li><a href="${path}"${here(path)}>${escape(name ?? h1)}</a></li>`).join("")}</ul></details></nav>`
    : "";
  const next = (page.next ?? "").split(/\s+/).filter(Boolean).map((path) => {
    const to = byPath.get(path);
    if (to === undefined) throw new Error(`${page.path}: next is ${path}, and there is no such page`);
    return card(to);
  }).join("");
  const text = page.isHome
    ? html
    : `<div class="container page${inHelp ? " has-side" : ""}">${menu}<article class="prose">
${steps.length > 0 ? `<nav class="trail" aria-label="Breadcrumb"><ol>${steps.map((step, index) => `<li>${index === steps.length - 1 ? `<span aria-current="page">${escape(step.name)}</span>` : `<a href="${step.path || "/"}">${escape(step.name)}</a>`}</li>`).join("")}</ol></nav>` : ""}
<h1>${escape(page.h1)}</h1>
${page.lead ? `<p class="lead">${escape(page.lead)}</p>` : ""}
${contents.length > 3 ? `<nav class="toc" aria-label="${words.on}"><strong>${words.on}</strong><ul>${contents.map(({ id, text: name }) => `<li><a href="#${id}">${name}</a></li>`).join("")}</ul></nav>` : ""}
${html}
${next ? `<section class="next" aria-label="${words.next}"><h2 id="go-on">${words.next}</h2><div class="cards">${next}</div></section>` : ""}
${page.noindex ? "" : `<p class="page-foot">${words.updated}: <time datetime="${page.updated ?? SITE.updated}">${page.updated ?? SITE.updated}</time>. ${words.ask} <a href="${SITE.repo}/issues/new/choose">${words.tell}</a>.</p>`}
</article></div>`;
  const start = page.lang === "es" ? "/es/empezar" : "/help/get-started";
  return `<!doctype html>
<html lang="${page.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(page.title)}</title>
<meta name="description" content="${escape(page.description)}">
<meta name="robots" content="${page.noindex ? "noindex" : "index, follow, max-image-preview:large"}">
<meta name="theme-color" content="#f6f5f1" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#141719" media="(prefers-color-scheme: dark)">
${page.noindex ? "" : `<link rel="canonical" href="${at}">`}
${languages}
<meta property="og:type" content="${page.isHome ? "website" : "article"}">
<meta property="og:site_name" content="Kinquiria">
<meta property="og:locale" content="${page.lang === "es" ? "es_ES" : "en_US"}">
<meta property="og:title" content="${escape(page.title)}">
<meta property="og:description" content="${escape(page.description)}">
<meta property="og:url" content="${at}">
<meta property="og:image" content="${SITE.url}/assets/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="64x64" href="/assets/favicon-64.png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/fonts/sans-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/serif-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<script>try{var t=localStorage.getItem("kinquiria-theme")}catch(e){}document.documentElement.dataset.theme=t==="dark"||t==="light"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"</script>
${page.noindex ? "" : `<script type="application/ld+json">${data(page, steps)}</script>`}
</head>
<body>
<a class="skip-link" href="#main">${words.skip}</a>
<header class="site-header"><div class="container header-inner">
<a class="brand" href="${page.lang === "es" ? "/es" : "/"}">${LOGO()}</a>
<nav id="primary-nav" class="site-nav" aria-label="${words.links}">${links(page.lang, words).map(([path, name]) => `<a href="${path}"${here(path)}>${name}</a>`).join("")}${`<a href="${other === undefined ? (page.lang === "es" ? "/" : "/es") : other}" lang="${page.lang === "es" ? "en" : "es"}">${words.other}</a>`}</nav>
<div class="header-actions">
<button class="icon-button theme-toggle" type="button" aria-label="${words.theme}" title="${words.theme}"><svg class="icon icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500Z"/></svg><svg class="icon icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M5.600 18.400 7 17M17 7l1.400-1.400"/></svg></button>
<a class="button button-secondary button-small header-github" href="${SITE.repo}">GitHub</a>
<a class="button button-primary button-small header-start" href="${start}">${words.start}</a>
<button class="icon-button nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="${words.menu}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
</div></div></header>
<main id="main">${text}</main>
<footer class="site-footer"><div class="container footer-inner">
<div class="footer-brand">${LOGO("")}<p>${words.foot}</p></div>
<nav class="footer-links" aria-label="${words.links} 2">
${(page.lang === "es" ? [["/es/empezar", words.start], ["/es/extraer-datos-de-una-grafica", "Extraer datos de una gráfica"], ["/", "English"]] : [["/help", words.help], ["/use-cases", words.cases], ["/guides", words.guides], ["/es", "Español"]]).map(([path, name]) => `<a href="${path}">${name}</a>`).join("")}
<a href="${SITE.repo}">${words.source}</a><a href="${SITE.repo}/blob/main/CONTRIBUTING.md">${words.part}</a><a href="${SITE.repo}/blob/main/LICENSE">${words.licence}</a>
</nav></div></footer>
<script src="/main.js" defer></script>
</body>
</html>
`;
}
