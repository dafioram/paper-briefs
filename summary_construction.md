# Summary Construction Rubric

> **Rubric version:** `v1`  
> Set `"summary_meta": { "rubric_version": "v1", ... }` in `meta.json` when
> drafting or revising a brief against this rubric.

This document governs **how** to analyze a paper and write `summary.md`. It is
intentionally separate from [`AGENTS.md`](./AGENTS.md) so the editorial
standard can evolve independently of the repository layout.

---

## Core principles

1. **Inverted pyramid (most important → least important).**  
   Front-load the real takeaway and verdict. A reader who spends 60 seconds at
   the top of the page should know what the paper actually proves, what is
   overstated, and whether it is worth reading in full. Push dense derivations,
   notation tables, and secondary details into collapsible `<details>` blocks
   at the bottom.

2. **Fair, non-isolated critique.**  
   Do not write a PR blurb or paraphrase the abstract. Evaluate each major
   claim on its merits and in the context of the broader field:
   - Distinguish **what the authors claim** from **what their math, data, or
     statistical method actually establishes**.
   - Example of the right tone: *"The authors' headline claim is that X causes
     Y, but their identification relies on method B, which assumes stationarity
     and doesn't rule out confounder C. Their secondary finding—that Z holds
     under regime R—is much better supported by Theorem 2 and Table 4."*
   - Be **fair**, not cynical: acknowledge genuine contributions, clever
     tricks, or clean results just as clearly as weak methodology or narrow
     scope.
   - Do not treat the paper in a vacuum. When a simpler baseline, standard
     textbook method, or well-known follow-up result is relevant context, bring
     it in clearly (marking external context as such so the reader always knows
     what comes from the paper vs. broader literature).

3. **Strict grounding & intellectual honesty.**  
   - Anchor non-trivial claims, equations, proofs, and numerical results to the
     paper with inline pointers like `(Sec. 3.2, Eq. 7)`, `(Theorem 1)`, or
     `(Table 2)`.
   - Never fabricate numbers, assumptions, baselines, or ablation results. If
     an important experimental detail, hyperparameter, or regime test is
     missing, explicitly state *"not reported in the paper"* — missing details
     are often a substantive critique in themselves.

4. **Adapt to the paper's discipline.**  
   This library spans **math, radar/signal processing, finance/quant, and
   AI/ML**. Keep the top-level structure consistent, and tailor the deeper
   sections to what matters in that field:
   - **Theoretical / math / radar / signal processing:** emphasize problem
     formulation, exact assumptions (noise model, linearity, far-field,
     stationarity, convexity), load-bearing equations, notation glossary,
     computational complexity, and where approximations break down.
   - **Empirical / finance / quant:** emphasize identification strategy,
     in-sample vs. out-of-sample discipline, look-ahead/survivorship bias,
     transaction costs/regime sensitivity, statistical significance vs.
     economic significance, and robustness checks.
   - **AI / ML:** emphasize what actually drives the gain (architecture vs.
     data vs. compute vs. tuning), baseline fairness, evaluation leakage or
     metric quirks, scaling behavior, and reproducibility/compute cost.

---

## Required structure of `summary.md`

Start directly at `## Verdict` (the reader template displays the title,
authors, venue, year, tags, PDF/source links, and BibTeX from `meta.json`).

### 1. `## Verdict` *(required — 1 tight paragraph)*
- What problem does the paper tackle, what is its real contribution, and what
  is the honest bottom line on whether its conclusions hold up?
- Optionally follow with a single `> [!IMPORTANT]` or `> [!WARNING]` callout
  if there is one standout caveat or practical takeaway.

### 2. `## Claims vs. Evidence` *(required — compact scannable table)*
Put the paper's 2–5 main claims under a microscope right near the top:

```markdown
| Claim | Basis in Paper | Strength & Caveats |
| --- | --- | --- |
| Main headline claim... | Method/proof/experiment `(Sec. X, Table Y)` | **Weak / Mixed / Strong** — concrete reason why it does or doesn't fully hold. |
```

- Order rows from **most central claim** to **secondary claims**.
- Use explicit ratings (**Strong**, **Moderate**, **Mixed**, **Weak**,
  **Unproven**) followed by a crisp, concrete justification—not vague hedging.
- If a secondary takeaway holds up better than the headline claim, say so
  plainly.

### 3. `## Core Idea & Key Mechanics` *(required)*
- Explain the actual mechanism clearly enough that a technical reader grasps
  *how* it works without opening the PDF.
- Lead with plain intuition before introducing notation.
- Include the **load-bearing equations** (with KaTeX `$...$` / `$$...$$`) and,
  when a pipeline, architecture, or decision flow clarifies things faster than
  prose, a ` ```mermaid ` diagram or inline SVG.
- Cite equation/section numbers from the paper (`(Eq. 4)`, `(Sec. II-B)`).

### 4. `## How It Fits the Field` *(required)*
- How does this compare to the standard or simpler ways people solve this
  problem?
- **When to use it / trust it:** concrete regimes where the method or result
  genuinely shines.
- **When to skip it / be careful:** regimes where simpler alternatives win or
  key assumptions fail.

### 5. `## Digging Deeper` *(collapsible `<details>` blocks)*
Put detailed reference material behind `<details>` so the main brief stays
fast to scan while still supporting deep study. Include whichever blocks fit
the paper (omit irrelevant ones rather than padding):

- `<details><summary>Notation & Symbol Glossary</summary>` — table of key
  symbols, dimensions/units, and definitions (especially valuable for math,
  radar, and quant finance papers).
- `<details><summary>Assumptions, Edge Cases & Failure Modes</summary>` —
  explicit and *implicit* assumptions, boundary conditions, numerical stability
  issues, or statistical pitfalls.
- `<details><summary>Key Results, Experiments, or Proof Sketch</summary>` —
  concrete numbers with baselines/datasets/conditions, or the high-level
  structure of the main proof and where the critical step lives.
- `<details><summary>Open Questions & Broader Context</summary>` — unresolved
  gaps, follow-up work, or notes connecting to related briefs in this archive.

---

## Style & quality bar

- **Concrete over generic:** Prefer *"assumes i.i.d. Gaussian clutter and known
  covariance $R$, which degrades rapidly under non-stationary sea clutter"*
  over *"makes simplifying assumptions that may not hold in practice."*
- **Concise prose, high information density:** Short paragraphs, scannable
  bullets, and tables where structured comparison is clearer than prose.
- **Escape currency in finance papers:** Write `\$10M` (not `$10M`) so KaTeX
  never mistakes prose dollar signs for inline math.
- **Keep `<details>` valid Markdown:** Always leave a blank line after
  `</summary>` and before `</details>`.
- **Preserve user notes on iteration:** When revising a brief with user notes,
  weave those observations into the relevant sections (especially Verdict,
  Claims vs. Evidence, and Assumptions) rather than bolting them on awkwardly.
