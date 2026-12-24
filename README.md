# kinquiria-web

The website of [Kinquiria](https://github.com/efirvida/kinquiria), free software for scientific research: the front page in English and Spanish, the help, the use cases and the guides. Live at <https://kinquiria.vercel.app>.

## Work on it

```sh
npm install
npm run build    # makes dist/ and stops at a broken link, a missing picture or a title that is too long
npm run check    # the same, and every **label** has to exist in the application (needs its repository beside this one)
npm run serve    # http://localhost:4173
```

| Where | What |
| --- | --- |
| `content/` | The pages, in Markdown. The address of a page is its path. |
| `src/home.mjs` | The two front pages. |
| `src/layout.mjs` | What every page shares: head, bar, foot and structured data. |
| `src/llms.md` | The facts that assistants read; the build adds the list of pages. |
| `static/` | Style, script, letters, logos and pictures, served as they are. |

The build writes `sitemap.xml` and `llms.txt`.

## Write a page

- The head has `title` (60 letters at most), `description` (158 at most), `h1`, `lead`, `short` for its card, `order`, `next` and `updated`.
- `!shot name | what it shows | caption` puts a picture, light and dark. `!cards /a /b` puts links to pages.
- Bold is only for the words of a button or a menu of the application, so that `npm run check` can tell when one changes.
- Say what the application does today. What it cannot do is said too.

## Pictures

They are taken in the real application, begun from an empty home, with the investigation told in `content/use-cases/worked-example.md`. Its papers and data are open (CC BY) and that page credits them. No picture may show a path, a name or a document of a real person's computer.

## Licence

MIT, as Kinquiria. The letters are IBM Plex (OFL).
