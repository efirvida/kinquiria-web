---
title: Compare your results with data from published papers
description: Take the points of a chart in a paper, put them in the same plot as your own, and cite where they came from, with their uncertainty.
h1: Compare your results with published data
name: Compare with published data
lead: “How does it compare with what others published?” They published a figure and no table. This is the way from their figure to yours.
short: Their figure and your data in the same plot, and cited.
updated: 2026-12-24
order: 23
next: /help/data-from-figures /guides/extract-data-from-graph-image /help/analyse-data
---

## 1. Look for the numbers first

Look at the supplementary material and at repositories such as Zenodo, Figshare or Dryad. Write to the authors too. If there is nothing, go on.

## 2. Read the figure

Mark it in the PDF and choose **Extract data…**. Check the axes with care: most mistakes come from there, above all in logarithmic scales. [Step by step](/help/data-from-figures).

!shot chart-data | A chart of a paper with its points marked and their values | Each value has its own uncertainty.

## 3. Test it before you trust it

Three checks take five minutes:

- Count the points. Are there as many as the paper says?
- Take one value that is written in the text and look for it in your CSV.
- If the paper gives a fit, repeat it with your points. The slope should come out close: [in our test](/guides/extract-data-from-graph-image#does-it-work-a-test) it was 0.211 against the 0.21 of the paper.

## 4. Put both in one plot

**Use in a notebook** makes a notebook that already reads the CSV. Load your data beside it and draw the error bars of both.

!shot notebook | A notebook that draws two groups of data in the same plot | Two groups in one plot, each with its own fit.

If your conclusion depends on a difference that is smaller than the uncertainty of the reading, you do not have that conclusion.

## 5. Say it

Keep the figure and put it in the manuscript. In the caption, say that the data of the other paper were read from its figure, which one, and cite it. If you put the table in from Kinquiria, it already says so.

Values are facts and can normally be used with a citation. To copy *the figure itself* you may need permission from the publisher.
