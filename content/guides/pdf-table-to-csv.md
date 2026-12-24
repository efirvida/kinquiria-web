---
title: How to extract a PDF table to CSV without losing signs
description: Turn a table of a PDF into a CSV you can trust: free tools for Linux and Python, how to tell a scan, and the minus signs that change on the way.
h1: How to extract a table from a PDF to CSV
name: PDF table to CSV
lead: Copying the table takes a minute. Finding out a month later that a −0.37 became 20.37 takes much longer. This is how to get it right the first time.
short: Free tools, scans, and the signs that change on the way.
updated: 2026-12-24
order: 32
next: /guides/extract-data-from-graph-image /help/data-from-figures /help/analyse-data
---

## First, is it text or a picture?

Try to select one number of the table with the mouse.

- *It can be selected:* the PDF holds the text, and any of the tools below can work.
- *It cannot:* it is a scan or a pasted picture. You need text recognition (OCR), and then every number has to be checked.

Before either, look at the page of the paper. Many journals have the same table in HTML, which you can copy straight into a spreadsheet, or in the supplementary files.

## Which tool to use

| Tool | Good for | Keep in mind |
|---|---|---|
| [Tabula](https://tabula.technology/) | Marking the table with the mouse, with no programming | Needs Java. It does not read scans |
| [Camelot](https://camelot-py.readthedocs.io/) | Python, many tables at once. One mode for tables with ruled lines and another for those without | You choose the mode and check |
| [pdfplumber](https://github.com/jsvine/pdfplumber) | Python, when the table is odd and you want control of each line and letter | More work to adjust |
| Kinquiria | A table of a paper you are reading, with the page beside what was read and its source kept | Linux only for now. It does not read scans |

For a hundred PDFs of the same form, write a script with Camelot or pdfplumber. For one table in a paper, the mouse is faster.

## The signs that change

A PDF keeps the shape of each letter and, apart from it, which letter it is. In some papers the second is wrong. You see “−0.37” and what you copy is something else.

We found it with a table of an [open paper of 2013](https://doi.org/10.1371/journal.pone.0057449):

| On the page | What the PDF says |
|---|---|
| −0.37 | 20.37 |
| 3.19 ± 0.20 | 3.1960.20 |
| < 0.0001 | ,0.0001 |

The minus is a “2”, the plus-minus is a “6” and the less-than is a comma. *No error appears.* You simply get other numbers, and all of them look possible.

Kinquiria looks at the shape that is drawn and not only at the letter that the PDF names, so that table comes out as it is printed:

!shot reader-table | A table of a paper beside what was read from it, with its minus signs | On the left the page, on the right what was read. You can correct a cell before saving.

!shot table-csv | The same table as a CSV file | The CSV, in a normal folder of your project.

## Five checks that take two minutes

1. Count the rows and the columns.
2. Look for negative numbers. If the table has some on the page, your CSV must have them too.
3. Look for numbers much larger than their neighbours: an exponent of 20.37 among others of 0.7 gives itself away. The limits of its interval do not, because they change in the same way (“20.50 to 20.25”).
4. Take one value that the text of the paper mentions, and compare.
5. Look at merged cells. The heading of a group usually ends up alone in its row.

## Say where it came from

Write the paper, the number of the table and the page beside the file. When somebody asks where a number came from, and somebody will, you will not have to remember.
