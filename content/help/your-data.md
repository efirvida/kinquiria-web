---
title: Your research data stays on your computer
description: Where Kinquiria keeps your work, what goes out to the internet and when, how to make copies and how to leave with everything you did.
h1: Your data, privacy and copies
name: Your data and privacy
lead: No account, no Kinquiria server, and files you can open without Kinquiria.
short: Where your work is, what goes out and how to copy it.
updated: 2026-12-24
order: 12
next: /help/get-started /help/agent /help/library
---

## Where your work is

In the folder you chose. Papers are PDF files, notebooks are `.ipynb`, manuscripts are `.tex`, notes are Markdown, tables are CSV, and the rest of the records are text in JSON or YAML inside `.kinquiria`. If you stop using Kinquiria tomorrow, you keep everything.

## What goes out to the internet

| When | What is sent | To whom |
|---|---|---|
| You search for literature | The words of the search | The databases you chose, such as OpenAlex or PubMed |
| You complete a reference | Its DOI or its title | Crossref, OpenAlex and similar |
| You look for an open PDF | The DOI | Unpaywall, arXiv, Europe PMC |
| You add a package | The name of the package | conda-forge |
| You use the agent | What it works with | The model provider you connected |

Reading, taking notes, running notebooks, making claims, drawing maps, getting data from a chart by hand and making the PDF need no connection.

## Make a copy

Copy the whole folder, with the hidden `.kinquiria` inside. That is all. It also works well in a Git repository. Libraries that are in another place are other folders: copy them too.

## Confidential data

Kinquiria sends nothing by itself, but your computer, your backups and your model provider have their own rules. If your data are about patients or under an agreement, ask at your institution before you connect the agent.
