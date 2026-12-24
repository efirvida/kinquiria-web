---
title: How to write a boolean search string, with examples
description: Turn a research question into a search with AND, OR and NOT: concepts, synonyms, quotes and truncation, and what changes between databases.
h1: How to write a boolean search string
name: Write a boolean search
lead: OR joins the words that mean the same. AND joins the different ideas. Almost everything else is detail.
short: From a question to a search, with AND, OR and NOT.
updated: 2026-12-24
order: 34
next: /help/find-literature /use-cases/literature-review /guides/organize-research-papers
---

## 1. Find the concepts

Take the question and mark its ideas. There are normally two to four.

> Does *humidity* change the *fatigue life* of *adhesive joints*?

Leave out words such as “effect”, “change” or “influence”: many good papers do not use them.

## 2. Look for the synonyms

| Humidity | Fatigue life | Adhesive joints |
|---|---|---|
| moisture | cyclic loading | bonded joints |
| hygrothermal | S-N curve | adhesively bonded |
| water uptake | durability | lap joint |

A good source of synonyms is the keywords of three papers that you already know are relevant.

## 3. Join them

Inside a concept, OR. Between concepts, AND. Always with brackets:

```
(humidity OR moisture OR hygrothermal OR "water uptake")
AND (fatigue OR "cyclic loading" OR "S-N curve")
AND ("adhesive joint" OR "adhesive joints" OR "bonded joint" OR "bonded joints")
```

Without the brackets, each database decides which one goes first, and you will not know what you searched for.

## 4. Adjust it

- *Quotes* keep words together: `"bonded joint"`.
- *An asterisk* takes several endings: `adhesi*` finds adhesive and adhesion. Not every database accepts it, and some do not accept it inside quotes.
- *The field* makes it stricter: title and abstract instead of the whole text.
- *NOT* is dangerous. `NOT review` also leaves out the paper that says “we review the method and then test it”. Use it last, and look at what it takes away.

## 5. Test it

Write down five papers that *must* appear. Run the search. If one is missing, look at which words it uses, add them and try again. This is the only real test of a search.

If there are too many results, add a concept or search only in titles and abstracts. If there are too few, take a concept away before you take words away.

## The same search does not work everywhere

| Database | What to know |
|---|---|
| PubMed | It adds synonyms by itself with MeSH. Look at what it really searched for |
| arXiv | It uses `ti:` and `abs:` for the title and the abstract |
| Crossref | It ranks by similarity. It does not follow AND and OR strictly |
| Google Scholar | It cuts long searches and does not repeat well. Good to find, bad to report |

So write down, for each database, the exact text you used and the date.

## How it is done in Kinquiria

You write each concept with its synonyms in a form, and it makes the search for each source. If one cannot run it, it tells you before you begin. The date, the text and the answer of each source are saved for your methods section.

!shot discover-build | A search made of concepts with their synonyms | One row for each concept. The complete text is below, for those who want to write it.
