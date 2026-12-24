# Kinquiria

> Free, open-source (MIT) desktop software for scientific research. It keeps the literature, notes, notebooks, data, claims and LaTeX manuscript of an investigation in one folder on the person's computer, joined to each other, so that a sentence of a paper leads to its claim, the claim to its evidence, and the evidence to the exact passage.

## Facts

- Platform: Linux. It is started from its source code (Node.js 22.19+, pnpm 11). A download is being prepared. Not tried on Windows or macOS.
- State: an early version. Few people have used it for a real investigation.
- Languages of the application: English and Spanish.
- No account and no Kinquiria server. The AI agent is optional and uses the provider the person connects.
- Source code: https://github.com/efirvida/kinquiria

## What it does

- Searches OpenAlex, Crossref, arXiv, Semantic Scholar and PubMed at once (IEEE Xplore, Scopus and Web of Science with a key), by a question, from papers, or with a boolean query, and keeps how it was done.
- Imports .bib files and folders of PDFs, completes the references and marks retracted papers.
- Reads and annotates PDFs. Takes printed tables out as CSV and equations as LaTeX.
- Reads the data of a published chart (points, lines and bars; linear, logarithmic, date and category axes) with an uncertainty for each value.
- Runs Jupyter notebooks and Python scripts with an environment for each project.
- Keeps claims with the evidence for and against them, and four separate checks. There is no "verified" mark.
- Edits LaTeX manuscripts offline with the PDF beside them, and checks them before submission.
- Has an agent that shows its sources and asks before it changes anything, and a panel of AI reviewers that do not see each other's opinion.

## What it does not do

- It has no plugin for Word, Google Docs or LibreOffice.
- It is not a systematic-review platform with two independent reviewers.
- Two people cannot edit the same file at the same time.
- It does not read histograms, polar or ternary charts yet.
