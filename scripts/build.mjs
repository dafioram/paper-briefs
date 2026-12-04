// Static site builder for paper-briefs.
//
// Reads papers/<slug>/{meta.json, summary.md} (skipping folders starting with _ or .),
// validates schemas & links, pre-renders Markdown + KaTeX math into dist/papers/<slug>/index.html,
// copies any paper PDFs and media/ assets, writes dist/manifest.json, and copies the catalog UI.

import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import katex from 'katex';

const ROOT = process.cwd();
const PAPERS_DIR = path.join(ROOT, 'papers');
const SRC_DIR = path.join(ROOT, 'src');
const DIST_DIR = path.join(ROOT, 'dist');
const CHECK_ONLY = process.argv.includes('--check-only');

const FORBIDDEN_TAGS = new Set([
  'paper',
  'papers',
  'research',
  'research-paper',
  'research-papers',
  'article',
  'articles',
  'summary',
  'brief',
]);

const TAG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function unescapeHtml(str) {
  return String(str ?? '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

function slugifyHeading(text) {
  const base = text
    .toLowerCase()
    .replace(/&[a-z0-9#]+;/gi, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  return base || 'section';
}

function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function formatAuthorsShort(authors) {
  if (!Array.isArray(authors) || authors.length === 0) return '';
  if (authors.length <= 3) return authors.join(', ');
  return `${authors[0]} et al.`;
}

function buildBibtex(slug, meta) {
  const firstAuthor = (meta.authors?.[0] || 'unknown')
    .split(/[\s,]+/)
    .filter(Boolean)
    .pop()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  const key = `${firstAuthor || 'paper'}${meta.year || ''}_${slug.split('-').pop() || 'ref'}`;
  const isArxiv = Boolean(meta.arxiv_id) && (!meta.venue || /^arxiv$/i.test(meta.venue.trim()));
  const entryType = isArxiv ? 'misc' : 'article';

  const fields = [
    ['title', `{${meta.title}}`],
    ['author', meta.authors.join(' and ')],
    ['year', String(meta.year)],
  ];

  if (meta.venue && !isArxiv) {
    fields.push(['journal', meta.venue]);
  }
  if (meta.arxiv_id) {
    fields.push(['eprint', meta.arxiv_id]);
    fields.push(['archivePrefix', 'arXiv']);
  }
  if (meta.doi) {
    fields.push(['doi', meta.doi]);
  }
  const url = resolveSourceUrl(meta);
  if (url) {
    fields.push(['url', url]);
  }

  const body = fields.map(([k, v]) => `  ${k} = {${v}}`).join(',\n');
  return `@${entryType}{${key},\n${body}\n}`;
}

function resolveSourceUrl(meta) {
  if (meta.source_url) return meta.source_url;
  if (meta.arxiv_id) return `https://arxiv.org/abs/${meta.arxiv_id}`;
  if (meta.doi) return `https://doi.org/${meta.doi}`;
  return null;
}

function sourceLabel(meta, url) {
  if (!url) return null;
  if (meta.arxiv_id || /arxiv\.org/i.test(url)) return 'arXiv';
  if (meta.doi || /doi\.org/i.test(url)) return 'DOI';
  return 'Source';
}

// Protect fenced code blocks, inline code, display math ($$...$$), and inline math ($...$)
// before Markdown parsing so underscores/backslashes inside LaTeX are never mangled.
function renderMarkdownWithMath(markdown, slug) {
  const codeFences = [];
  const codeInlines = [];
  const mathBlocks = [];
  const mathInlines = [];

  let src = markdown.replace(/\r\n/g, '\n');

  // 1. Protect fenced code blocks (``` or ~~~)
  src = src.replace(/(^|\n)(`{3,}|~{3,})[^\n]*\n(?:[\s\S]*?\n)?\2[ \t]*(?=\n|$)/g, (match) => {
    const idx = codeFences.push(match) - 1;
    return `\nPBCODEFENCE${idx}END\n`;
  });

  // 2. Protect inline code spans (`...`)
  src = src.replace(/(`+)([^\n`]*?)\1/g, (match) => {
    const idx = codeInlines.push(match) - 1;
    return `PBCODEINLINE${idx}END`;
  });

  // 3. Protect display math $$...$$ (unescaped)
  src = src.replace(/(^|[^\\])\$\$([\s\S]+?)\$\$/g, (match, prefix, tex) => {
    const idx = mathBlocks.push(tex.trim()) - 1;
    return `${prefix}PBMATHBLOCK${idx}END`;
  });

  // 4. Protect inline math $...$ (single line, no leading/trailing space, not followed by digit)
  src = src.replace(/(^|[^\\$])\$(?!\s)([^\n$]+?)(?<!\s)\$(?![0-9])/g, (match, prefix, tex) => {
    const idx = mathInlines.push(tex.trim()) - 1;
    return `${prefix}PBMATHINLINE${idx}END`;
  });

  // 5. Restore code before marked parses it
  src = src.replace(/PBCODEINLINE(\d+)END/g, (_, i) => codeInlines[Number(i)]);
  src = src.replace(/\nPBCODEFENCE(\d+)END\n/g, (_, i) => codeFences[Number(i)]);

  // 6. Parse Markdown (GFM tables, task lists, raw HTML like <details> and <svg>)
  let html = marked.parse(src, { gfm: true, breaks: false });

  // 7. Convert GitHub-style callout blockquotes: > [!NOTE], [!IMPORTANT], [!WARNING], [!TIP], [!CAUTION]
  html = html.replace(
    /<blockquote>\s*<p>\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]([^\n<]*)(?:(?:\n|<br\s*\/?>)([\s\S]*?))?<\/p>([\s\S]*?)<\/blockquote>/gi,
    (_, rawKind, customTitle, firstRest, tail) => {
      const kind = rawKind.toLowerCase();
      const defaultTitle = kind.charAt(0).toUpperCase() + kind.slice(1);
      const title = (customTitle || '').trim() || defaultTitle;
      const firstPara = firstRest && firstRest.trim() ? `<p>${firstRest.trim()}</p>` : '';
      const rest = (tail || '').trim();
      return `<aside class="callout callout-${kind}"><div class="callout-title">${escapeHtml(title)}</div><div class="callout-body">${firstPara}${rest}</div></aside>`;
    }
  );

  // 8. Convert ```mermaid fenced blocks into Mermaid containers
  let hasMermaid = false;
  html = html.replace(
    /<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g,
    (_, code) => {
      hasMermaid = true;
      return `<figure class="diagram-block"><div class="mermaid">${unescapeHtml(code).trim()}</div></figure>`;
    }
  );

  // 9. Wrap tables for clean mobile horizontal scroll
  html = html.replace(/<table>([\s\S]*?)<\/table>/g, '<div class="table-wrap"><table>$1</table></div>');

  // 10. Restore math placeholders via KaTeX (always use function replacer to avoid $ expansion)
  const renderTex = (tex, displayMode) => {
    try {
      return katex.renderToString(tex, {
        displayMode,
        throwOnError: true,
        strict: 'ignore',
      });
    } catch (err) {
      throw new Error(`KaTeX error in papers/${slug}/summary.md for "${tex.slice(0, 80)}": ${err.message}`);
    }
  };

  html = html.replace(/<p>\s*PBMATHBLOCK(\d+)END\s*<\/p>/g, (_, i) => {
    const rendered = renderTex(mathBlocks[Number(i)], true);
    return `<div class="math-block">${rendered}</div>`;
  });
  html = html.replace(/PBMATHBLOCK(\d+)END/g, (_, i) => {
    const rendered = renderTex(mathBlocks[Number(i)], true);
    return `<div class="math-block">${rendered}</div>`;
  });
  html = html.replace(/PBMATHINLINE(\d+)END/g, (_, i) => {
    const rendered = renderTex(mathInlines[Number(i)], false);
    return `<span class="math-inline">${rendered}</span>`;
  });

  // 11. Inject stable IDs into <h2> and <h3> outside <details> and build TOC
  const toc = [];
  const usedIds = new Map();
  let detailsDepth = 0;

  html = html.replace(
    /<(\/?)details\b[^>]*>|<(h[23])\b([^>]*)>([\s\S]*?)<\/\2>/gi,
    (match, detailsClosing, hTag, attrs, inner) => {
      if (!hTag) {
        detailsDepth += detailsClosing ? -1 : 1;
        if (detailsDepth < 0) detailsDepth = 0;
        return match;
      }
      const lower = hTag.toLowerCase();
      const text = stripTags(inner);
      let id = slugifyHeading(text);
      const count = usedIds.get(id) || 0;
      usedIds.set(id, count + 1);
      if (count > 0) id = `${id}-${count + 1}`;

      if (detailsDepth === 0) {
        toc.push({ level: lower === 'h2' ? 2 : 3, id, text });
      }
      const cleanAttrs = attrs.replace(/\s+id=["'][^"']*["']/i, '');
      return `<${lower}${cleanAttrs} id="${id}">${inner}</${lower}>`;
    }
  );

  // 12. Extract lightweight search terms (headings + plain text preview) for catalog search
  const headingsText = toc.map((h) => h.text).join(' ');
  const plainSnippet = stripTags(html).slice(0, 1200);
  const searchText = `${headingsText} ${plainSnippet}`.replace(/\s+/g, ' ').trim();

  return { html, toc, hasMermaid, searchText };
}

function validateMeta(slug, meta, folder, allSlugs, errors, warnings) {
  const prefix = `papers/${slug}/meta.json`;

  if (!SLUG_RE.test(slug)) {
    errors.push(`papers/${slug}: folder name must be lowercase kebab-case (got "${slug}").`);
  }
  if (!meta || typeof meta !== 'object' || Array.isArray(meta)) {
    errors.push(`${prefix}: root must be a JSON object.`);
    return;
  }
  if (typeof meta.title !== 'string' || !meta.title.trim()) {
    errors.push(`${prefix}: "title" must be a non-empty string.`);
  }
  if (!Array.isArray(meta.authors) || meta.authors.length === 0 || !meta.authors.every((a) => typeof a === 'string' && a.trim())) {
    errors.push(`${prefix}: "authors" must be a non-empty array of strings.`);
  }
  if (!Number.isInteger(meta.year) || meta.year < 1800 || meta.year > 2100) {
    errors.push(`${prefix}: "year" must be a 4-digit integer.`);
  }
  if (typeof meta.tldr !== 'string' || !meta.tldr.trim()) {
    errors.push(`${prefix}: "tldr" must be a non-empty string.`);
  }
  if (!Array.isArray(meta.tags) || meta.tags.length === 0) {
    errors.push(`${prefix}: "tags" must be a non-empty array of strings.`);
  } else {
    for (const tag of meta.tags) {
      if (typeof tag !== 'string' || !TAG_RE.test(tag)) {
        errors.push(`${prefix}: tag "${tag}" must be lowercase kebab-case.`);
      } else if (FORBIDDEN_TAGS.has(tag)) {
        errors.push(`${prefix}: tag "${tag}" is a forbidden umbrella tag — use domain/method/paper-type tags instead.`);
      }
    }
  }
  if (typeof meta.date_added !== 'string' || !DATE_RE.test(meta.date_added)) {
    errors.push(`${prefix}: "date_added" must be YYYY-MM-DD.`);
  }
  if (meta.pdf != null) {
    if (typeof meta.pdf !== 'string' || !meta.pdf.trim() || meta.pdf.includes('..') || meta.pdf.startsWith('/')) {
      errors.push(`${prefix}: "pdf" must be a relative filename inside the paper folder (e.g. "paper.pdf").`);
    } else if (!existsSync(path.join(folder, meta.pdf))) {
      errors.push(`${prefix}: declared pdf "${meta.pdf}" does not exist in papers/${slug}/.`);
    }
  }
  if (meta.source_url != null) {
    if (typeof meta.source_url !== 'string' || !/^https?:\/\//i.test(meta.source_url)) {
      errors.push(`${prefix}: "source_url" must start with http:// or https://.`);
    }
  }
  if (!meta.pdf && !resolveSourceUrl(meta)) {
    warnings.push(`${prefix}: neither "pdf" nor "source_url"/"arxiv_id"/"doi" is set.`);
  }
  if (meta.related != null) {
    if (!Array.isArray(meta.related)) {
      errors.push(`${prefix}: "related" must be an array of paper slugs.`);
    } else {
      for (const rel of meta.related) {
        if (!allSlugs.has(rel)) {
          errors.push(`${prefix}: related slug "${rel}" does not exist under papers/.`);
        }
      }
    }
  }
}

function renderPaperPage(template, paper, papersBySlug) {
  const { slug, meta, rendered } = paper;
  const sourceUrl = resolveSourceUrl(meta);
  const srcLabel = sourceLabel(meta, sourceUrl);
  const bibtex = buildBibtex(slug, meta);

  const eyebrowParts = [meta.venue, meta.year].filter(Boolean);
  const eyebrowHtml = eyebrowParts.map(escapeHtml).join(' &middot; ');

  const authorsHtml = meta.authors.map(escapeHtml).join(', ');

  const tagsHtml = meta.tags
    .map(
      (tag) =>
        `<a class="tag-pill" href="../../index.html?tag=${encodeURIComponent(tag)}">${escapeHtml(tag)}</a>`
    )
    .join('');

  const actions = [];
  if (meta.pdf) {
    const encodedPdf = encodeURI(meta.pdf);
    actions.push(
      `<a class="btn btn-primary" href="./${encodedPdf}" target="_blank" rel="noopener">Read PDF <span aria-hidden="true">&#8599;</span></a>`
    );
    actions.push(
      `<a class="btn" href="./${encodedPdf}" download>Download PDF</a>`
    );
  }
  if (sourceUrl) {
    actions.push(
      `<a class="btn${meta.pdf ? '' : ' btn-primary'}" href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener">${escapeHtml(srcLabel)} <span aria-hidden="true">&#8599;</span></a>`
    );
  }
  actions.push(
    `<button class="btn btn-ghost" type="button" id="copy-bibtex">Copy BibTeX</button>`
  );

  const tocHtml = rendered.toc.length
    ? `<nav class="toc" aria-label="Table of contents">
        <p class="toc-label">On this brief</p>
        <ul>
          ${rendered.toc
            .map(
              (item) =>
                `<li class="toc-l${item.level}"><a href="#${item.id}">${escapeHtml(item.text)}</a></li>`
            )
            .join('\n          ')}
        </ul>
      </nav>`
    : '';

  const relatedItems = (meta.related || [])
    .map((relSlug) => papersBySlug.get(relSlug))
    .filter(Boolean);

  const relatedHtml = relatedItems.length
    ? `<section class="related" aria-labelledby="related-heading">
        <h2 id="related-heading">Related briefs</h2>
        <div class="related-grid">
          ${relatedItems
            .map(
              (rel) => `<a class="related-card" href="../${rel.slug}/">
                <span class="related-meta">${escapeHtml(rel.meta.venue ? `${rel.meta.venue} · ` : '')}${rel.meta.year}</span>
                <strong>${escapeHtml(rel.meta.title)}</strong>
                <span class="related-authors">${escapeHtml(formatAuthorsShort(rel.meta.authors))}</span>
              </a>`
            )
            .join('\n          ')}
        </div>
      </section>`
    : '';

  const footerBits = [];
  if (meta.date_added) footerBits.push(`Added ${formatDate(meta.date_added)}`);
  if (meta.summary_meta?.rubric_version) footerBits.push(`Rubric ${meta.summary_meta.rubric_version}`);
  if (meta.summary_meta?.model) footerBits.push(`Drafted with ${meta.summary_meta.model}`);
  if (meta.summary_meta?.updated && meta.summary_meta.updated !== meta.date_added) {
    footerBits.push(`Updated ${formatDate(meta.summary_meta.updated)}`);
  }
  const footerMetaHtml = footerBits.map(escapeHtml).join(' &middot; ');

  const mermaidScript = rendered.hasMermaid
    ? `<script type="module">
  import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
  const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  mermaid.initialize({ startOnLoad: true, theme: dark ? 'dark' : 'neutral', securityLevel: 'loose' });
</script>`
    : '';

  const replacements = {
    '{{PAGE_TITLE}}': `${escapeHtml(meta.title)} — Paper Briefs`,
    '{{META_DESCRIPTION}}': escapeHtml(meta.tldr),
    '{{EYEBROW}}': eyebrowHtml,
    '{{TITLE}}': escapeHtml(meta.title),
    '{{AUTHORS}}': authorsHtml,
    '{{TAGS}}': tagsHtml,
    '{{ACTIONS}}': actions.join('\n        '),
    '{{TOC}}': tocHtml,
    '{{CONTENT}}': rendered.html,
    '{{RELATED}}': relatedHtml,
    '{{FOOTER_META}}': footerMetaHtml,
    '{{BIBTEX}}': bibtex.replace(/<\/script/gi, '<\\/script'),
    '{{MERMAID_SCRIPT}}': mermaidScript,
  };

  let out = template;
  for (const [token, value] of Object.entries(replacements)) {
    out = out.replaceAll(token, () => value);
  }
  return out;
}

function main() {
  const errors = [];
  const warnings = [];

  // Discover paper folders
  let slugs = [];
  if (existsSync(PAPERS_DIR)) {
    slugs = readdirSync(PAPERS_DIR)
      .filter((name) => !name.startsWith('_') && !name.startsWith('.'))
      .filter((name) => statSync(path.join(PAPERS_DIR, name)).isDirectory())
      .sort();
  }
  const slugSet = new Set(slugs);

  const papers = [];

  for (const slug of slugs) {
    const folder = path.join(PAPERS_DIR, slug);
    const metaPath = path.join(folder, 'meta.json');
    const summaryPath = path.join(folder, 'summary.md');

    if (!existsSync(metaPath)) {
      errors.push(`papers/${slug}: missing meta.json.`);
      continue;
    }
    if (!existsSync(summaryPath)) {
      errors.push(`papers/${slug}: missing summary.md.`);
      continue;
    }

    let meta;
    try {
      meta = JSON.parse(readFileSync(metaPath, 'utf8'));
    } catch (err) {
      errors.push(`papers/${slug}/meta.json: invalid JSON (${err.message}).`);
      continue;
    }

    validateMeta(slug, meta, folder, slugSet, errors, warnings);

    const summaryMd = readFileSync(summaryPath, 'utf8');
    if (!summaryMd.trim()) {
      errors.push(`papers/${slug}/summary.md: file is empty.`);
      continue;
    }

    let rendered;
    try {
      rendered = renderMarkdownWithMath(summaryMd, slug);
    } catch (err) {
      errors.push(err.message);
      continue;
    }

    papers.push({ slug, folder, meta, rendered });
  }

  for (const w of warnings) {
    console.warn(`WARN: ${w}`);
  }
  if (errors.length > 0) {
    console.error(`\nBuild validation failed with ${errors.length} error(s):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }

  if (CHECK_ONLY) {
    console.log(`Validated ${papers.length} paper brief(s) with 0 errors.`);
    return;
  }

  // Clean & recreate dist/
  rmSync(DIST_DIR, { recursive: true, force: true });
  mkdirSync(DIST_DIR, { recursive: true });

  // Copy catalog HTML and static assets
  cpSync(path.join(SRC_DIR, 'index.html'), path.join(DIST_DIR, 'index.html'));
  cpSync(path.join(SRC_DIR, 'assets'), path.join(DIST_DIR, 'assets'), { recursive: true });

  // Bundle KaTeX CSS & fonts locally (zero CDN dependency for math)
  const katexDist = path.join(ROOT, 'node_modules', 'katex', 'dist');
  const katexOut = path.join(DIST_DIR, 'assets', 'katex');
  mkdirSync(katexOut, { recursive: true });
  cpSync(path.join(katexDist, 'katex.min.css'), path.join(katexOut, 'katex.min.css'));
  cpSync(path.join(katexDist, 'fonts'), path.join(katexOut, 'fonts'), { recursive: true });

  // Add .nojekyll so GitHub Pages serves everything verbatim
  writeFileSync(path.join(DIST_DIR, '.nojekyll'), '');

  // Render each paper brief
  const template = readFileSync(path.join(SRC_DIR, 'paper-template.html'), 'utf8');
  const papersBySlug = new Map(papers.map((p) => [p.slug, p]));
  const manifest = [];

  for (const paper of papers) {
    const outDir = path.join(DIST_DIR, 'papers', paper.slug);
    mkdirSync(outDir, { recursive: true });

    const html = renderPaperPage(template, paper, papersBySlug);
    writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');

    // Copy PDF if present
    if (paper.meta.pdf) {
      cpSync(path.join(paper.folder, paper.meta.pdf), path.join(outDir, paper.meta.pdf));
    }

    // Copy optional media/ folder
    const mediaDir = path.join(paper.folder, 'media');
    if (existsSync(mediaDir) && statSync(mediaDir).isDirectory()) {
      cpSync(mediaDir, path.join(outDir, 'media'), { recursive: true });
    }

    const sourceUrl = resolveSourceUrl(paper.meta);
    manifest.push({
      slug: paper.slug,
      title: paper.meta.title,
      authors: paper.meta.authors,
      year: paper.meta.year,
      venue: paper.meta.venue || '',
      tldr: paper.meta.tldr,
      tags: paper.meta.tags,
      date_added: paper.meta.date_added,
      has_pdf: Boolean(paper.meta.pdf),
      pdf_url: paper.meta.pdf ? `papers/${paper.slug}/${encodeURI(paper.meta.pdf)}` : null,
      source_url: sourceUrl,
      source_label: sourceLabel(paper.meta, sourceUrl),
      url: `papers/${paper.slug}/`,
      search_text: paper.rendered.searchText,
    });
  }

  // Sort default manifest by date_added descending, then pub year descending
  manifest.sort(
    (a, b) =>
      (b.date_added || '').localeCompare(a.date_added || '') ||
      (b.year || 0) - (a.year || 0) ||
      a.title.localeCompare(b.title)
  );

  writeFileSync(path.join(DIST_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Built ${papers.length} paper brief(s) into dist/.`);
}

main();
