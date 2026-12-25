---
title: Write a scientific paper in LaTeX, offline
description: A LaTeX editor on your computer with the PDF beside it, citations from your library, figures that say when they are old, and a check before you submit.
h1: Write the paper
name: Write a paper
lead: A LaTeX editor that knows your library, your claims and your figures.
short: LaTeX with your citations, figures and claims at hand.
updated: 2026-12-24
order: 10
next: /guides/latex-editor-linux /help/claims /use-cases/answer-reviewers
---

!shot manuscript | A manuscript in the editor with its PDF beside it | The text, and beside it the PDF, which is made again when you pause.

## Begin

In **Files**, open a `.tex` file you have, or make a new file whose name ends in `.tex`. Your folder can come from Overleaf: download the project there and open the folder here. The PDF is made on your computer. If you have no LaTeX, **Settings** offers a small one.

## Put things in without remembering commands

The bar above the text looks in your project and shows each thing before you insert it:

- **Citation…** looks in your library by title, author or year, and puts first what you have already cited.
- **Figure…** and **Table…** list what you kept from your notebooks.
- **Value…** writes a number that comes from an accepted result, so that nobody types it by hand.

!shot manuscript-figure | The window that inserts a figure kept from a notebook | Each figure says which notebook and cell made it.

You can also type `\cite{` or `\ref{` and choose from the list.

## Leave comments on the text

Select some text and choose **Comment…**, to remember what is left to do or to doubt. The agent can suggest a change of wording. It is shown as a change in the text, you accept it or not, and before that Kinquiria checks that it did not touch a citation, a number or a formula.

!shot manuscript-review | A manuscript with a comment beside its line | Each comment stays beside the words it is about.

## Before you submit

**Check before submitting…** goes through the whole text and lists what a reviewer, or the journal, would find:

- citations that are not in the library, and references that nobody cites;
- numbers and claims in the text without anything behind them;
- figures that changed since you put them in;
- retracted papers in the bibliography;
- the limits of the journal: words, abstract, figures and the statements it asks for.

!shot check | The check of a manuscript, with what was found in each part | Each finding leads to its line. You can correct it or say why it is fine.

It says what it could not check. It does not say that the paper is good.

## What it does not do

It does not write in Word. It does not send the manuscript to a co-author, nor bring their comments back: for now, send them the PDF. It does not keep the earlier versions of the text either, so save a copy before a big change.
