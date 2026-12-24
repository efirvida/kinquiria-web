---
title: Jupyter notebooks and Python scripts for your research
description: Run notebooks and scripts with an environment for each project, see your variables and plots, and keep figures that remember how they were made.
h1: Analyse your data
name: Analyse data
lead: Real Jupyter notebooks and plain scripts, in the same place as the papers and the text they belong to.
short: Notebooks, scripts, environments and figures with memory.
updated: 2026-12-24
order: 7
next: /help/data-from-figures /help/write-a-paper /use-cases/compare-with-published-data
---

!shot notebook | A notebook that fits a line to two groups of species, with its variables beside it | A notebook with its variables. The file is a normal .ipynb.

## Make an environment

The first time, choose **New environment…**. Kinquiria shows which packages will be installed before it downloads anything, and it writes down the exact version of each one. On another computer, or in two years, you can have the same ones.

To add one later, choose **Add a package**.

## A notebook or a script

- **New notebook** works as in Jupyter: the same keys, the same file.
- **New script** is a Python file with a console, its plots and its variables beside it, for those who come from Spyder or MATLAB. You can run the whole file, a block or a line.

!shot script | A Python script with its console, plots and variables | A script, with what it printed, what it drew and what it left in memory.

A script can be copied as a notebook when you want to explain it.

## Keep a figure

When a figure or a table is worth something, choose **Keep**. It is saved in the project with the notebook, the cell and the environment that made it. From then on you can put it in the manuscript, on a map or in a note.

If you run the cell again and the result is different, the manuscript tells you that the figure in it is no longer the last one. You decide which stays.

## Trust, but restart

A notebook can lie: cells run in another order leave values that the text no longer explains. **Restart and run all** before you believe a result. For a script, **Run the file from a clean start…** does the same.
