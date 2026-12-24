---
title: How to check AI citations and spot invented references
description: AI tools can invent papers, or cite real ones that do not say it. A five-step check for each reference, and how to avoid the problem from the start.
h1: How to check citations written by an AI
name: Check AI citations
lead: There are two mistakes. The paper does not exist, or it exists and does not say that. The first is easy to find. The second is the one that gets published.
short: Invented papers, and real ones that do not say it.
updated: 2026-12-24
order: 32
next: /help/claims /help/agent /use-cases/literature-review
---

## Why it happens

A language model writes what is likely. A reference has a very regular form, so it can write one that looks perfect: real authors of the field, a journal that exists, a title that should exist. It is not lying, and it is not looking anything up either, unless the tool makes it search.

## Check one reference in five steps

1. *Does the DOI open?* Put it after `https://doi.org/`. If it does not open, or opens another paper, stop here.
2. *Without a DOI,* look for the exact title in quotes in [Crossref](https://search.crossref.org/), [OpenAlex](https://openalex.org/) or Google Scholar.
3. *Do all the data agree?* The authors, the year, the journal and the pages. An invented reference often mixes two real ones.
4. *Was it retracted?* Look at the publisher’s page, or in the [Retraction Watch data](https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/) that Crossref publishes.
5. *Does it say that?* Open the paper and find the sentence. If you cannot point at it with a finger, you do not have a citation.

The first four take a minute. Most people do not do the fifth.

## A paper that does not say it

These are the usual forms:

- *It says it, but of something else:* another material, another age group, another dose.
- *It says it citing another paper.* Then cite that one, after reading it.
- *It says it in the introduction,* as an opinion and not as a result.
- *It says “may” and you write “does”.*
- *It says the opposite* and the model only saw the abstract.

## With a list of a hundred

Check that all of them exist, which can be done quickly by DOI. For what they say, begin with those that carry the most weight: the ones behind your main argument, those with a number, and those you have not read.

## Better: do not let it happen

- Ask the model about *documents you give it*, not about what it remembers.
- Ask for the exact words and the page, not only for the reference.
- Do not accept a citation you have not opened.
- Write the evidence down when you read it, and not when you write the paper.

## How Kinquiria does it

The agent answers from your papers, and each statement leads to the passage. If nothing is found, it says so. When you put a passage under a claim, the application checks by itself that those words are on that page. Whether they *support* your sentence is a different question, and it is shown as pending until somebody answers it.

It cannot tell you that something is true, and we would not believe a tool that does.
