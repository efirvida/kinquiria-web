---
title: How to extract data from a graph image, step by step
description: Get the numbers out of a graph in a paper or a picture: free tools, how to set linear and log axes, how large the error is and how to cite it.
h1: How to extract data from a graph image
name: Extract data from a graph image
lead: You have a plot and you need its numbers. It takes about ten minutes, and the result is good if you take care of three things: the axes, the overlapping points and the error.
short: Free tools, axes, log scales, error and how to cite it.
updated: 2026-12-24
order: 31
next: /help/data-from-figures /use-cases/compare-with-published-data /guides/organize-research-papers
also: /es/extraer-datos-de-una-grafica
---

## Before you begin

*Look for the data.* Check the supplementary files, the repository named in the paper and the authors’ page. Then write to them. A number they give you is better than any you can read.

*Get the best picture.* In the PDF, enlarge the figure as much as you can before you copy it. If the journal offers the figure in high resolution, use that one. A chart that was drawn with lines in the PDF, and not pasted as a photograph, can be read almost exactly.

## The steps, with any tool

1. *Open the picture.*
2. *Set the axes.* Mark two points on each axis whose value you know, as far from each other as possible. Use the ticks, not the ends of the line.
3. *Say what kind of scale it is.* This is the most common mistake. If the ticks go 10, 100, 1000 at equal distances, it is logarithmic.
4. *Mark the points,* one series at a time. By hand for few points, by colour for many.
5. *Check.* Draw what you got over the original. Look for a value that the text of the paper mentions and compare.
6. *Export* to CSV, with the name and the unit of each column.

## How large is the error?

In a linear axis, being wrong by one pixel is

```
error = (value at the end − value at the start) / pixels between them
```

If an axis goes from 0 to 500 MPa in 340 pixels, each pixel is about 1.5 MPa.

In a logarithmic axis the error is not a number but a *percentage*, the same along the whole axis. With four decades in 528 pixels, one pixel is 10^(4/528) = 1.018, that is, about 1.8 %.

Add how well you can find the centre of the mark, which is usually one or two pixels more. Report it, and do not write more digits than you have.

## Which tool to use

| Tool | Good for | Keep in mind |
|---|---|---|
| [WebPlotDigitizer](https://automeris.io/) | The best known. Many kinds of charts, polar and ternary among them | It works in the browser |
| [Engauge Digitizer](https://akhuettel.github.io/engauge-digitizer/) | A free desktop program that follows curves | Its original page is gone. An unofficial copy keeps it, and some Linux distributions package it |
| Kinquiria | Points, lines and bars from a paper of your library, with a ± for each value and its source | Linux only for now, and it does not read histograms, polar charts or colour maps yet |
| By hand with a ruler | Three points | It is not a joke: for three points it is the fastest |

If you only need one chart, once, open WebPlotDigitizer and you will be done sooner. Kinquiria is worth it when the data will go into an analysis or a paper and you want to know later which figure they came from.

!shot chart-data | The chart of a paper in Kinquiria with its points and the values read | In Kinquiria: the points that were found and the uncertainty of each value.

## Does it work? A test

We took a figure of an open paper on marsupials ([Munn et al. 2013](https://doi.org/10.1371/journal.pone.0057449)), read its points from the picture and fitted a line to them. The authors print their own fit, so the two can be compared:

| | In the paper | From the picture |
|---|---|---|
| Points | 36 | 36 |
| Slope | 0.21 | 0.211 |
| R² | 0.12 | 0.123 |

At first only 34 points were found, because some touched each other. With those the slope was 0.215 and R² was 0.126: close enough to look right. *Count the points* and compare with the number that the paper gives.

## Difficult cases

- *Points on top of each other.* You will count too few. Say how many you could tell apart and how many the paper reports.
- *A scanned page.* Straighten it first. An angle of one degree moves a point by nine pixels in a picture 500 pixels high.
- *Two vertical axes.* Set each one separately, and check which series uses which.
- *Bars that do not begin at zero.* Read the axis, not the height of the bar.
- *A photograph of a screen or a 3D chart.* Better not. The perspective cannot be undone well.

## Can I use those data?

Values are facts, and it is normal practice to use them with a citation. The figure itself is protected: to reproduce it you may need permission. Laws differ from one country to another, so ask in your library if you publish it.

Say how you got them. For example:

> The values for marsupials were digitised from a figure of Munn et al. (2013); the estimated reading error is ±0.005 in log body mass and ±0.011 in log energy use.
