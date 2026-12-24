---
title: Install Kinquiria on Linux and get started
description: Install Kinquiria on Linux, make your first project, and set up only what you need: literature, Python environments, LaTeX and the agent.
h1: Get started with Kinquiria
name: Get started
lead: You type a few commands once. After that it is an application like any other.
short: Install it, make a project and set up only what you need.
updated: 2026-12-24
order: 1
next: /help/first-hour /help/find-literature /help/your-data
---

> Kinquiria is an early version. It works on Linux, it is started from its source code, and few people have used it for a real investigation. Keep a copy of your work.

## 1. Install it

You need [Git](https://git-scm.com/), [Node.js](https://nodejs.org/) 22.19 or newer and [pnpm](https://pnpm.io/installation) 11. Then, in a terminal:

```
git clone https://github.com/efirvida/kinquiria.git
cd kinquiria
pnpm install
pnpm ui
```

The first start takes longer, because it builds the application and downloads what it needs. After that, `pnpm ui` opens it.

## 2. Make a project

Choose **New project…** and a folder. That folder is your investigation: your papers, data, notebooks and manuscript stay in it, as normal files. Kinquiria keeps its own records in a hidden folder inside, `.kinquiria`.

You can also open a folder you already work in. Your files are not moved.

## 3. Bring your literature

In **Library** choose **Import a .bib file…**, which Zotero, Mendeley, JabRef and most reference managers can export, or **Import a folder of PDFs…**. If you have no references yet, [search for them](/help/find-literature).

## 4. Set up the rest when you need it

Nothing here is needed to begin.

| For this | You need | Where |
|---|---|---|
| Run notebooks and scripts | An environment. Kinquiria makes one with [pixi](https://pixi.sh/) | **New environment…** in **Analysis** |
| Make the PDF of a paper | LaTeX. If you have none, the application offers a small one | **Settings**, in the part about LaTeX |
| Ask the agent | An account or a key of a model provider | **Connect a provider…** in **Settings** |
| Search in Scopus | A key from Elsevier | **Add a key…** in **Settings** |

## Which computers it works on

It is used and tested on Linux. An application you download, without the commands above, is being prepared. It has not been tried on Windows or macOS, so we do not say that it works there.

## If something goes wrong

### Commands cannot run isolated

The agent runs commands only inside an isolated space, made with bubblewrap. Ubuntu 24.04 and later forbid what it needs. This allows it until the computer restarts:

```
sudo sysctl -w kernel.apparmor_restrict_unprivileged_userns=0
```

It relaxes a protection of your system for every program, so it is your choice. Without it Kinquiria works, and the agent does not run those commands.

### Something else

[Tell us](https://github.com/efirvida/kinquiria/issues/new/choose) what you did, what you expected and what happened. Anybody can read what you write there, so leave out unpublished data and text.
