---
title: Get the data out of a published chart
description: Read the points of a chart in a paper and save them as CSV, on linear, logarithmic or date axes, with the uncertainty of every value.
h1: Get the data behind a chart
name: Data from figures
lead: The authors published the plot and not the numbers. Read them from the figure, with an honest uncertainty, and use them in your analysis.
short: From a figure of a paper to a CSV with uncertainties.
updated: 2026-12-24
order: 6
next: /guides/extract-data-from-graph-image /help/analyse-data /use-cases/compare-with-published-data
---

!shot chart-data | A chart of a paper with its points marked, and the values read from it | The points found in the picture, and their values with ± beside it.

## Step by step

1. In the PDF, mark the figure and choose **Extract data…**. A picture file of your project works too.
2. Say what kind of chart it is: points, lines or bars. If the figure has several charts, drag over one of them.
3. *Axes.* Kinquiria tries to read the numbers printed beside them. Check the marks. If it could not, click two places on each axis whose value you know and type the values.
4. *Series.* Click a colour, and **Find the points** looks for its marks. Add, move or delete points by hand wherever it was wrong.
5. *Data.* Look at the values and choose **Save as CSV**.

## Axes it understands

| Axis | What to know |
|---|---|
| Linear | Two known values are enough |
| Logarithmic | In base 10, base 2 or base e. The values must be above zero |
| Dates | Write them as 2019, 2019-03 or 2019-03-21 |
| Categories | For bars with names |
| A second vertical axis | Each series says which one it uses |

Error bars can be read too. A scan that is turned or seen at an angle can be straightened first.

## Where the ± comes from

Every value has an uncertainty that comes from the size of a pixel, how well the axes were placed and the size of the marks. When the chart is drawn in the PDF with lines, and not as a photograph, the marks are taken from the drawing itself and are much more exact.

These are *estimates from a picture, not the authors’ numbers*, and Kinquiria says so wherever the data go: in the file, in the notebook and in the caption of your table.

## Use them

**Use in a notebook** makes a notebook that already reads the CSV, with an axis in logarithm where the chart had one. **Put in the manuscript…** makes a table that says where it came from and cites the paper.

## What it cannot do yet

Histograms, box plots, polar and ternary charts and colour maps are not read yet. When you can, ask the authors for the data first: it is better, and many answer.
