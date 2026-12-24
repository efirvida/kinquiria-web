/**
 * Makes the site in dist/ from content/ (Markdown) and static/ (served as it is). Run `npm run build`.
 * It stops when a page breaks a rule: a title or a description that a search engine would cut, a link or a picture that does
 * not exist, or, with --labels <en.po of the application>, a **label** that the application does not have.
 */
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { marked } from "marked";
import { home, homeEs } from "./src/home.mjs";
import { SITE, escape, layout } from "./src/layout.mjs";

const OUT = "dist";
const problems = [];
const read = (path) => readFileSync(path, "utf8");

/** Every page: its address, what its head says, and its text. */
const pages = readdirSync("content", { recursive: true })
  .filter((file) => file.endsWith(".md"))
  .map((file) => {
    const [, head, body] = read(join("content", file)).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
    if (head === undefined) throw new Error(`${file}: it has no head`);
    const meta = Object.fromEntries(
      head.split("\n").map((line) => [line.slice(0, line.indexOf(":")), line.slice(line.indexOf(":") + 1).trim()]),
    );
    const path = `/${file.replace(/\.md$/, "").replace(/(^|\/)index$/, "")}`.replace(/\/$/, "");
    return { ...meta, file, path, body, lang: path.startsWith("/es") ? "es" : "en", order: Number(meta.order ?? 99) };
  })
  .sort((a, b) => a.order - b.order || a.path.localeCompare(b.path));
const byPath = new Map(pages.map((page) => [page.path, page]));

const slug = (text) => text.toLowerCase().normalize("NFD").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
const sizes = new Map();
/** The size of a WebP picture, from its first bytes: a page that knows it does not jump when it loads. */
function sizeOf(path) {
  if (!sizes.has(path)) {
    const bytes = readFileSync(path);
    const kind = bytes.toString("latin1", 12, 16);
    sizes.set(
      path,
      kind === "VP8X"
        ? [bytes.readUIntLE(24, 3) + 1, bytes.readUIntLE(27, 3) + 1]
        : kind === "VP8 "
          ? [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff]
          : [(bytes.readUInt32LE(21) & 0x3fff) + 1, ((bytes.readUInt32LE(21) >> 14) & 0x3fff) + 1],
    );
  }
  return sizes.get(path);
}
/** A screenshot in both themes. `first`: it is on the first screen, so it does not wait. */
export function shot(name, alt, caption, first = false) {
  const picture = (theme) => {
    const file = `static/shots/${name}-${theme}.webp`;
    if (!existsSync(file)) {
      problems.push(`no picture ${file}`);
      return "";
    }
    const [width, height] = sizeOf(file);
    const how = first ? (theme === "light" ? 'fetchpriority="high"' : 'loading="lazy"') : 'loading="lazy" decoding="async"';
    return `<img class="shot shot-${theme}" src="/shots/${name}-${theme}.webp" alt="${escape(alt)}" width="${width}" height="${height}" ${how}>`;
  };
  return `<figure class="app-frame">${picture("light")}${picture("dark")}${caption ? `<figcaption>${escape(caption)}</figcaption>` : ""}</figure>`;
}
const card = (page) =>
  `<a class="card" href="${page.path}"><strong>${escape(page.name ?? page.h1)}</strong><span>${escape(page.short ?? page.description)}</span></a>`;
/** `!cards help` lists the pages under an address; `!cards /a /b` lists those pages. */
function cards(words) {
  const list = words.startsWith("/")
    ? words.split(/\s+/).map((path) => byPath.get(path) ?? problems.push(`no page ${path}`))
    : pages.filter(({ path }) => path.startsWith(`/${words}/`));
  return `<div class="cards">${list.filter((page) => page?.path).map(card).join("")}</div>`;
}

function render(page) {
  const contents = [];
  const renderer = new marked.Renderer();
  renderer.heading = function ({ tokens, depth }) {
    const text = this.parser.parseInline(tokens);
    const id = slug(text.replace(/<[^>]+>/g, ""));
    if (depth === 2) contents.push({ id, text });
    return `<h${depth} id="${id}">${text}</h${depth}>\n`;
  };
  renderer.table = ((plain) => function (token) {
    // A corner with no words is not a header, and what scrolls is reached with the keyboard.
    return `<div class="scroll" tabindex="0">${plain.call(this, token).replace(/<th><\/th>/, "<td></td>")}</div>`;
  })(renderer.table);
  renderer.code = ({ text }) => `<pre tabindex="0"><code>${escape(text)}</code></pre>\n`;
  const ready = page.body
    .replace(/^!shot (.+)$/gm, (_, words) => shot(...words.split("|").map((word) => word.trim())))
    .replace(/^!cards (.+)$/gm, (_, words) => cards(words.trim()));
  return { html: marked.parse(ready, { renderer }), contents };
}

function write(path, html) {
  const file = join(OUT, path === "" ? "index.html" : `${path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

rmSync(OUT, { recursive: true, force: true });
cpSync("static", OUT, { recursive: true });
const made = new Map();
const put = (page, html) => {
  if (page.title.length > 60) problems.push(`${page.path}: the title has ${page.title.length} letters, 60 at most`);
  if (page.description.length > 158) problems.push(`${page.path}: the description has ${page.description.length} letters, 158 at most`);
  if ((html.match(/<h1[ >]/g) ?? []).length !== 1) problems.push(`${page.path}: it does not have one h1`);
  made.set(page.path, html);
  write(page.path, html);
};
for (const page of pages) put(page, layout(page, render(page), { pages, byPath, card }));
for (const make of [home, homeEs]) {
  const page = make({ shot, byPath, card });
  put(page, layout(page, { html: page.html, contents: [] }, { pages, byPath, card }));
}
const missing = {
  path: "/404", lang: "en", title: "Page not found | Kinquiria", description: "This page does not exist.", h1: "This page does not exist", noindex: true,
};
put(missing, layout(missing, { html: `<p>It may have moved. These are good places to go on from.</p>${cards("/help /guides /use-cases")}`, contents: [] }, { pages, byPath, card }));

// What search engines and assistants read.
const listed = [...made.keys()].filter((path) => path !== "/404");
const dateOf = (path) => byPath.get(path)?.updated ?? SITE.updated;
writeFileSync(
  join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((path) => `  <url><loc>${SITE.url}${path || "/"}</loc><lastmod>${dateOf(path)}</lastmod></url>`).join("\n")}\n</urlset>\n`,
);
const section = (title, under) =>
  `## ${title}\n\n${pages.filter(({ path }) => path === `/${under}` || path.startsWith(`/${under}/`)).map((page) => `- [${page.h1}](${SITE.url}${page.path}): ${page.description}`).join("\n")}\n`;
writeFileSync(
  join(OUT, "llms.txt"),
  `${read("src/llms.md")}\n${section("Help", "help")}\n${section("Use cases", "use-cases")}\n${section("Guides", "guides")}\n${section("En español", "es")}`,
);

// What a reader could follow has to be there.
for (const [path, html] of made)
  for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const [to, part] = link.split("#");
    const clean = to === "/" ? "" : to.replace(/\/$/, "");
    if (made.has(clean)) {
      if (part && !made.get(clean).includes(`id="${part}"`)) problems.push(`${path}: ${link} names no part of that page`);
    } else if (!existsSync(join(OUT, to))) problems.push(`${path || "/"}: ${link} does not exist`);
  }
const po = process.argv.indexOf("--labels");
if (po > 0) {
  const words = new Set([...read(process.argv[po + 1]).matchAll(/^msgid "(.*)"$/gm)].map(([, word]) => word.replaceAll('\\"', '"').replace(/…$/, "")));
  const other = process.argv[po + 1].replace("en.po", "es.po");
  const spanish = new Set([...read(other).matchAll(/^msgstr "(.*)"$/gm)].map(([, word]) => word.replaceAll('\\"', '"').replace(/…$/, "")));
  for (const page of pages)
    for (const [, label] of page.body.matchAll(/\*\*(.+?)\*\*/g))
      for (const part of label.split(" › "))
        if (!(page.lang === "es" ? spanish : words).has(part.replace(/…$/, ""))) problems.push(`${page.path}: the application has no “${part}”`);
}
if (problems.length > 0) {
  console.error([...new Set(problems)].join("\n"));
  process.exit(1);
}
console.log(`${made.size} pages`);
