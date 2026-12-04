# Agent Instructions — `paper-briefs`

Your job: given a research paper (PDF, arXiv link, text, or draft) — plus any
personal notes or focus areas from the user — produce a **`meta.json` +
`summary.md`** pair inside a single paper folder under `papers/`.

Read **both** this file (the repository contract) and
[`summary_construction.md`](./summary_construction.md) (the editorial and
critique rubric) before writing anything. The build runs in GitHub Actions and
fails on schema errors, broken links, or invalid KaTeX.

## What this project is

A public static GitHub Pages archive of structured research paper briefs across
quantitative and technical fields (math, radar/signal processing, finance, AI,
and related areas). On every push to `main`, GitHub Actions runs
`scripts/build.mjs`, which:

1. Scans every folder under `papers/` (skipping folders starting with `_` or
   `.`, such as `papers/_template/`).
2. Validates `meta.json`, checks that any declared `pdf` or `related` slug
   exists, and compiles `summary.md` (with pre-rendered KaTeX math) into
   `dist/papers/<slug>/index.html`.
3. Copies each paper's optional PDF and `media/` assets into `dist/` and
   generates `dist/manifest.json` for the catalog home page.

You are only ever creating or updating **one paper folder** (`papers/<slug>/`)
unless explicitly asked to touch site code. Never commit `dist/` or
`node_modules/`.

## Repository contract (non-negotiable)

- **Folder path:** `papers/<slug>/`, one level under `papers/`.
- **Slug format:** lowercase kebab-case using `firstauthor-year-short-topic`
  (e.g., `kalman-1960-linear-filtering`, `vaswani-2017-attention`,
  `black-1973-option-pricing`).
- **Required files per paper:**
  - `papers/<slug>/meta.json` — structured metadata (single source of truth
    for title, authors, year, venue, tags, links, and rubric tracking).
  - `papers/<slug>/summary.md` — the brief itself, written according to
    `summary_construction.md`.
- **Optional files per paper:**
  - `papers/<slug>/paper.pdf` — local PDF (only for open-access / arXiv /
    redistributable papers, since this repo is public). If the PDF is
    paywalled or external-only, omit `paper.pdf` and set `"pdf": null` with a
    `"source_url"`.
  - `papers/<slug>/media/<filename>` — cropped figures or diagrams referenced
    from `summary.md` using relative paths (`media/<filename>`). Never start
    paths with `/` and never reach into another paper's folder.

## `meta.json` schema

```json
{
  "title": "Exact Paper Title",
  "authors": ["First Author", "Second Author"],
  "year": 2024,
  "venue": "arXiv",
  "tldr": "One or two sentences stating the real takeaway and bottom-line caveat.",
  "tags": ["radar", "estimation", "theoretical"],
  "date_added": "2026-12-03",
  "pdf": "paper.pdf",
  "source_url": "https://arxiv.org/abs/2401.12345",
  "arxiv_id": "2401.12345",
  "doi": null,
  "related": [],
  "summary_meta": {
    "rubric_version": "v1",
    "model": "model-name",
    "updated": "2026-12-03"
  }
}
```

### Field rules

- `title` *(required, string)*: Exact paper title.
- `authors` *(required, string[])*: Full author names in paper order.
- `year` *(required, integer)*: 4-digit publication (or preprint) year.
- `venue` *(optional, string | null)*: Journal, conference, or `"arXiv"`.
- `tldr` *(required, string)*: 1–2 crisp sentences for the catalog card. State
  the actual result/verdict, not vague abstract phrasing.
- `tags` *(required, string[])*: 2–5 lowercase kebab-case tags.
  - **Forbidden umbrella tags (enforced by CI):** never use `paper`, `papers`,
    `research`, `research-paper`, `research-papers`, `article`, `articles`,
    `summary`, or `brief`.
  - Prefer reusable tags across three axes:
    - **Domain:** e.g. `math`, `finance`, `radar`, `ai`, `signal-processing`,
      `statistics`, `optimization`, `control`, `physics`
    - **Method / topic:** e.g. `kalman-filter`, `bayesian`, `phased-arrays`,
      `transformers`, `time-series`, `linear-algebra`, `monte-carlo`,
      `stochastic-calculus`
    - **Paper type:** e.g. `theoretical`, `empirical`, `survey`, `tutorial`,
      `foundational`, `benchmark`
  - Reuse existing tags in `papers/*/meta.json` rather than coining
    near-duplicates.
- `date_added` *(required, `YYYY-MM-DD`)*: Date the brief was added to this
  repo.
- `pdf` *(optional, string | null)*: Relative filename inside `papers/<slug>/`
  (usually `"paper.pdf"`), or `null` if no PDF is stored locally. Must exist on
  disk if non-null.
- `source_url` *(optional, string | null)*: Canonical external URL (`https://...`).
  If omitted and `arxiv_id` or `doi` is set, the builder derives the link
  automatically.
- `arxiv_id` *(optional, string | null)*: Bare ID like `"2401.12345"` (no URL
  prefix).
- `doi` *(optional, string | null)*: Bare DOI like `"10.1109/..."` (no URL
  prefix).
- `related` *(optional, string[])*: Slugs of other papers already in `papers/`.
  Every listed slug is validated by CI.
- `summary_meta` *(optional object)*:
  - `rubric_version`: Matches the version at the top of
    `summary_construction.md` (e.g. `"v1"`).
  - `model`: Model used to draft/revise the brief.
  - `updated`: `YYYY-MM-DD` of the latest revision.

## Writing & formatting rules for `summary.md`

Follow [`summary_construction.md`](./summary_construction.md) for content,
structure, ordering, and critical analysis. Technically, keep these Markdown
rules in mind so `scripts/build.mjs` compiles cleanly:

- **Do not repeat the title, authors, tags, or PDF links as a header** at the
  top of `summary.md` — `paper-template.html` renders all of those from
  `meta.json`. Start directly with `## Verdict`.
- **Use `##` for major sections and `###` for subsections** (never `#`, since
  `<h1>` is the paper title). Top-level `##`/`###` headings outside
  `<details>` populate the sticky Table of Contents automatically.
- **Math (KaTeX, pre-rendered at build time):**
  - Inline math: `$x_i = A \theta + \varepsilon$` (no space immediately inside
    the `$` delimiters).
  - Display math: `$$ ... $$` on its own lines.
  - **Escape literal currency dollar signs in prose** as `\$` (e.g. `\$100M`),
    especially in finance papers, so two dollar signs on one line are not
    parsed as math.
  - Stick to standard KaTeX-supported LaTeX (`\begin{aligned}`, `\mathbf`,
    `\mathbb`, `\mathcal`, `\text`, etc.). Invalid LaTeX fails the CI build.
- **Diagrams:**
  - Use fenced ` ```mermaid ` blocks for pipelines, system diagrams, causal
    graphs, and decision flows. Quote node labels containing parentheses or
    brackets (`A["Step (1)"]`).
  - Inline `<svg>` or local images (`![Caption](media/fig1.png)`) are also
    supported.
- **Callouts:** Use GitHub-style callouts when helpful:
  `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`, `> [!CAUTION]`
  (optionally followed by a custom title on the same line).
- **Collapsible `<details>` blocks:** Always leave a **blank line** after
  `</summary>` and before `</details>` so Markdown (tables, lists, equations)
  inside the block parses properly:
  ```markdown
  <details>
  <summary>Notation & Symbol Glossary</summary>

  | Symbol | Meaning |
  | --- | --- |
  | $\mathbf{x}_k$ | State vector at time $k$ |

  </details>
  ```
- **Incorporating user notes:** When the user supplies their own notes either
  before a first draft or while iterating on an existing brief, integrate their
  insights, questions, or skepticism directly into the relevant sections (and
  update `summary_meta.updated`).

## Self-check before finishing

- [ ] Folder is `papers/<firstauthor-year-short-topic>/` (lowercase kebab-case)
- [ ] `meta.json` is valid JSON with all required fields (`title`, `authors`,
      `year`, `tldr`, `tags`, `date_added`)
- [ ] `tags` are lowercase kebab-case and contain **no** forbidden umbrella
      tags (`paper`, `research`, `summary`, etc.)
- [ ] If `pdf` is set, that file actually exists in `papers/<slug>/`; otherwise
      `"pdf": null` and `source_url` / `arxiv_id` / `doi` is provided
- [ ] Every slug in `related` exists in `papers/`
- [ ] `summary.md` starts at `## Verdict` (no duplicate H1/metadata header),
      follows `summary_construction.md`, and includes the **Claims vs.
      Evidence** table near the top
- [ ] All non-trivial claims/metrics cite section, equation, theorem, or table
      pointers from the paper
- [ ] Literal `$` currency signs in prose are escaped as `\$`
- [ ] Every `<details>` block has blank lines after `</summary>` and before
      `</details>`
- [ ] No paths start with `/`, and no files outside `papers/<slug>/` were
      modified
