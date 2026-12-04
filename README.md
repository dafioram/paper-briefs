# Paper Briefs

A static GitHub Pages archive of structured research paper briefs—pairing
machine-readable metadata (`meta.json`), fair critical analysis (`summary.md`),
and direct links or local PDFs for papers across math, radar, finance, and AI.

## Features

- **Inverted-pyramid briefs:** Bottom-line verdict and a **Claims vs. Evidence**
  table right at the top, with collapsible `<details>` blocks for notation
  glossaries, assumptions, proof sketches, and deep experimental details.
- **Build-time Markdown + KaTeX:** `summary.md` compiles to static HTML in
  GitHub Actions with self-hosted KaTeX math (no CDN dependency or render
  flash), styled callouts, responsive tables, sticky Table of Contents, and
  optional Mermaid diagrams.
- **Rich catalog search:** Filter across titles, authors, venues, years, tags
  (multi-tag AND), and extracted summary terms; sort by date added,
  publication year, or title.
- **Flexible paper links:** Store open-access/arXiv PDFs locally in the paper's
  folder (`paper.pdf`) or link out via `source_url` / `arxiv_id` / `doi`, with
  one-click BibTeX copy.

## One-time GitHub Pages setup

1. Open **Settings → Pages** in this repository.
2. Set **Build and deployment → Source** to **GitHub Actions** (not "Deploy
   from a branch").
3. Push to `main` (or trigger **Actions → Deploy paper-briefs → Run workflow**).

## Adding a paper

1. Copy `papers/_template/` to `papers/<firstauthor-year-short-topic>/`.
2. Fill in `meta.json` (see [`AGENTS.md`](./AGENTS.md) for schema and tag
   rules) and write `summary.md` (following
   [`summary_construction.md`](./summary_construction.md)).
3. Optionally add `paper.pdf` (for open-access/arXiv papers) and any figures in
   `media/`.
4. Commit and push to `main`. GitHub Actions validates all metadata and LaTeX,
   builds `dist/`, and deploys automatically.

## Structure

```text
.github/workflows/deploy.yml   builds & deploys dist/ to GitHub Pages
package.json                   build deps (marked, katex)
scripts/build.mjs              validates meta.json, compiles Markdown + KaTeX, writes manifest.json
src/
  index.html                   catalog home page
  paper-template.html          paper brief reader shell
  assets/                      shared CSS + catalog/reader JS
papers/
  _template/                   copy this folder for each new paper
AGENTS.md                      repo contract, meta.json schema, tag rules
summary_construction.md        editorial & critique rubric (iterated independently)
```
