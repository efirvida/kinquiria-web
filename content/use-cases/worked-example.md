---
title: A research workflow example, from question to paper
description: One small investigation from beginning to end with real papers and open data: search, reading, data from a figure, analysis, claims and LaTeX paper.
h1: A whole investigation, from the question to the paper
name: A whole investigation
short: One question followed from the search to the paper, with real papers and data.
lead: The screenshots of this site are not made up. They come from one small investigation that we did in Kinquiria, starting with nothing. This is how it went.
order: 0
next: /help/get-started /help/first-hour /guides/extract-data-from-graph-image
updated: 2026-12-24
---

The question is old: large animals use less energy for each gram than small ones, but by how much? Some say that metabolic rate rises with body mass to the power 3/4, others 2/3, and others that no single number will do.

## 1. Look for what is known

We wrote the question as concepts with their synonyms. The same search runs in all the sources that can answer it.

!shot discover-build | A search made of concepts with their synonyms, and the sources that can run it | One row for each concept.

The search brought back a list of works. For each one we said whether it belonged, and why. The ones we kept went to the library: 68 references, 9 of them with a PDF that is free to share.

!shot discover-works | Works found for the question, with a decision about each one | The decision and its reason stay with the work.

## 2. Read, and keep the exact words

We marked the sentences that answer the question, whatever they said. Seven passages came out of it, each with its page.

!shot reader-selection | A paper with a passage selected and what can be done with it | From here it becomes a note, evidence or a citation.

## 3. Recover data that nobody shared

One of the papers, about Australian marsupials, draws its measurements in a chart. We marked the axes and the points were found. Some touched each other, and we added those by hand.

!shot chart-data | The chart of the paper with its points marked and their values in a table | Each value has its uncertainty.

Was it any good? The paper gives the line that it fitted, so we could fit ours to the recovered points and compare:

| | In the paper | From the picture |
| --- | --- | --- |
| Points | 36 | 36 |
| Slope | 0.21 | 0.211 |
| R² | 0.12 | 0.123 |

## 4. Do our own analysis

The open data base AnAge has body mass and metabolic rate for hundreds of species. A notebook fits one line to the mammals and another to the birds.

!shot notebook | The notebook that fits mammals and birds and draws both lines | The figure is kept with the cell that made it.

| Group | Species | Exponent | 95 % interval |
| --- | --- | --- | --- |
| Mammals | 422 | 0.709 | 0.694 to 0.725 |
| Birds | 171 | 0.655 | 0.636 to 0.674 |

The intervals do not meet. Then a script did the same for each order of mammals.

!shot script | A Python script with its results, plot and variables | The same project has notebooks and scripts.

## 5. Say what we defend, and what speaks against it

"There is no single exponent" is now a claim. Two papers and our result support it. A third paper found that one common slope describes the data well when each group keeps its own level. That one is there too, as evidence against.

!shot claims | Three claims with their evidence and the checks done | One of them is still a draft, because its passage has not been checked well enough.

!shot map | The map of the investigation, with what supports the claim and what speaks against it | The same on one page, with the question that remains open.

## 6. Write it

The paper is a normal LaTeX file. We looked for each citation by its title and saw it before inserting it. The figure came from the notebook with its caption.

!shot manuscript-figure | The window that inserts a figure kept from the notebook | It says which notebook and which cell made it.

!shot manuscript | The paper with its PDF beside it | The bibliography is written from the library.

## 7. Check it before sending it

We wrote the rules of an invented journal and asked for the check. The abstract was too long, and two statements were missing.

!shot check | The check of the paper, with three things to look at | It gives no score. What is ready is for you to decide.

## What this example is not

It is a demonstration, not a contribution to the debate. The fit is a plain one, by least squares, and does not take into account that related species resemble each other, which a real study of this question has to do. The author and the journal are invented.

## The papers and data you see

All of them are open, under Creative Commons Attribution licences. Thank you to those who share their work.

- Gavrilov et al. (2022). Metabolic scaling in birds and mammals. *Biology* 11, 1067. [doi:10.3390/biology11071067](https://doi.org/10.3390/biology11071067)
- Hulbert (2014). A sceptics view: "Kleiber's law" or the "3/4 rule" is neither a law nor a rule but rather an empirical approximation. *Systems* 2, 186–202. [doi:10.3390/systems2020186](https://doi.org/10.3390/systems2020186)
- Munn et al. (2013). Energy in-equivalence in Australian marsupials. *PLoS ONE* 8, e57449. The chart in the screenshots is a figure of this paper, with our marks over it. [doi:10.1371/journal.pone.0057449](https://doi.org/10.1371/journal.pone.0057449)
- Savage et al. (2008). Sizing up allometric scaling theory. *PLoS Computational Biology* 4, e1000171. [doi:10.1371/journal.pcbi.1000171](https://doi.org/10.1371/journal.pcbi.1000171)
- AnAge, of the [Human Ageing Genomic Resources](https://genomics.senescence.info/legal.html). We took from it the species that have both body mass and metabolic rate.
