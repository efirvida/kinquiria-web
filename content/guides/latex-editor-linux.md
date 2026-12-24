---
title: Offline LaTeX editors for Linux, compared for papers
description: TeXstudio, VS Code with LaTeX Workshop, Overleaf and Kinquiria compared for writing scientific papers: what each one does best, and what it lacks.
h1: Offline LaTeX editors for Linux
name: Offline LaTeX editors for Linux
lead: You want to write without a connection, or without your draft on somebody else’s server. These are the options we would consider, and when each one is the best.
short: TeXstudio, VS Code, Overleaf and Kinquiria, compared.
updated: 2026-12-24
order: 35
next: /help/write-a-paper /help/get-started /use-cases/answer-reviewers
---

## The short answer

- You only want a good LaTeX editor: *TeXstudio.*
- You already program in VS Code: *LaTeX Workshop.*
- Several people write at the same time: *Overleaf.* Its community edition can be installed on a server of your own.
- The paper is one part of an investigation with papers, notebooks and data: *Kinquiria.*

## Compared

| | TeXstudio | VS Code + LaTeX Workshop | Overleaf | Kinquiria |
|---|---|---|---|---|
| Works offline | Yes | Yes | Only on your own server | Yes |
| PDF beside the text | Yes | Yes | Yes | Yes |
| Several people at once | No | With an extension | Yes, its best feature | No |
| Citations | From a .bib file | From a .bib file | From a .bib file, Zotero or Mendeley | From your library, with a preview |
| Figures that know what made them | No | No | No | Yes, from your notebooks |
| Check before submitting | Spelling | With extensions | Spelling | Citations, numbers, figures, retractions and limits of the journal |
| Maturity | Many years | Many years | Many years | An early version |
| Licence | Open source | Open source extension | Open source community edition, paid service | Open source (MIT) |

Each project changes, so look at the official pages: [TeXstudio](https://github.com/texstudio-org/texstudio), [LaTeX Workshop](https://github.com/James-Yu/LaTeX-Workshop) and [Overleaf](https://www.overleaf.com/).

## First you need LaTeX

An editor does not make the PDF: LaTeX does. On Linux you have two ways:

- *TeX Live,* from your distribution. It is complete and large, several gigabytes if you install all of it.
- *A small one,* such as TinyTeX or Tectonic, which downloads each package when you need it.

Kinquiria uses the one you have, and offers a small one if it finds none.

## Coming from Overleaf

1. In Overleaf, open the menu of the project and download the source as a ZIP file.
2. Unpack it in a folder.
3. Open the main `.tex` file. If something is missing, the message says which package.

The file is the same in all of them. That is the good thing about LaTeX: you can try one editor today and go back tomorrow.

!shot manuscript | A paper in the editor of Kinquiria with its PDF and its comments | In Kinquiria: the text, the PDF and the comments.
