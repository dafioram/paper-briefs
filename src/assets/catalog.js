// Paper Briefs — catalog search, multi-tag AND filter, and sort.

const grid = document.getElementById('grid');
const searchInput = document.getElementById('search');
const sortSelect = document.getElementById('sort');
const tagsBar = document.getElementById('tags-bar');
const tagsEl = document.getElementById('tags');
const clearBtn = document.getElementById('clear-filters');
const countEl = document.getElementById('count');

let entries = [];
const activeTags = new Set();

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function formatAuthors(authors) {
  if (!Array.isArray(authors) || authors.length === 0) return '';
  if (authors.length <= 3) return authors.join(', ');
  return `${authors[0]} et al.`;
}

function syncUrlParams() {
  const url = new URL(window.location.href);
  if (activeTags.size > 0) {
    url.searchParams.set('tag', [...activeTags].join(','));
  } else {
    url.searchParams.delete('tag');
  }
  window.history.replaceState({}, '', url);
}

function renderTags() {
  const counts = new Map();
  for (const e of entries) {
    for (const t of e.tags || []) {
      counts.set(t, (counts.get(t) || 0) + 1);
    }
  }
  const unique = [...counts.keys()].sort();
  tagsEl.innerHTML = '';

  if (unique.length === 0) {
    tagsBar.hidden = true;
    return;
  }

  tagsBar.hidden = false;
  for (const tag of unique) {
    const btn = document.createElement('button');
    btn.className = 'tag-chip';
    btn.type = 'button';
    btn.textContent = `${tag} (${counts.get(tag)})`;
    btn.dataset.tag = tag;
    btn.setAttribute('aria-pressed', String(activeTags.has(tag)));
    if (activeTags.has(tag)) btn.classList.add('active');

    btn.addEventListener('click', () => {
      if (activeTags.has(tag)) {
        activeTags.delete(tag);
      } else {
        activeTags.add(tag);
      }
      btn.classList.toggle('active', activeTags.has(tag));
      btn.setAttribute('aria-pressed', String(activeTags.has(tag)));
      syncUrlParams();
      renderGrid();
    });
    tagsEl.appendChild(btn);
  }
}

function sortEntries(list) {
  const mode = sortSelect.value;
  const copy = [...list];
  if (mode === 'year-desc') {
    copy.sort((a, b) => (b.year || 0) - (a.year || 0) || (b.date_added || '').localeCompare(a.date_added || ''));
  } else if (mode === 'year-asc') {
    copy.sort((a, b) => (a.year || 0) - (b.year || 0) || a.title.localeCompare(b.title));
  } else if (mode === 'title-asc') {
    copy.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    copy.sort((a, b) => (b.date_added || '').localeCompare(a.date_added || '') || (b.year || 0) - (a.year || 0));
  }
  return copy;
}

function renderGrid() {
  const q = searchInput.value.trim().toLowerCase();
  const hasFilters = Boolean(q) || activeTags.size > 0;
  clearBtn.hidden = !hasFilters;

  if (entries.length === 0) {
    countEl.textContent = '0 paper briefs archived';
    grid.innerHTML = `
      <div class="status-msg">
        <strong>No paper briefs published yet.</strong><br />
        Copy <code>papers/_template/</code> to <code>papers/&lt;firstauthor-year-topic&gt;/</code>,
        fill in <code>meta.json</code> and <code>summary.md</code> (see <code>AGENTS.md</code> and
        <code>summary_construction.md</code>), and push to <code>main</code>.
      </div>`;
    return;
  }

  const filtered = entries.filter((e) => {
    for (const tag of activeTags) {
      if (!(e.tags || []).includes(tag)) return false;
    }
    if (!q) return true;
    const haystack = [
      e.title,
      ...(e.authors || []),
      e.venue,
      String(e.year || ''),
      e.tldr,
      ...(e.tags || []),
      e.search_text || '',
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  const sorted = sortEntries(filtered);
  countEl.textContent = hasFilters
    ? `Showing ${sorted.length} of ${entries.length} ${entries.length === 1 ? 'brief' : 'briefs'}`
    : `${entries.length} ${entries.length === 1 ? 'paper brief' : 'paper briefs'} archived`;

  grid.innerHTML = '';

  if (sorted.length === 0) {
    grid.innerHTML = `
      <div class="status-msg">
        No matching briefs. Try fewer tags or a different search term.
      </div>`;
    return;
  }

  for (const entry of sorted) {
    const a = document.createElement('a');
    a.className = 'paper-card';
    a.href = entry.url;

    const metaTop = [entry.year, entry.venue].filter(Boolean).map(escapeHtml).join(' &middot; ');
    const badges = [];
    if (entry.has_pdf) badges.push('<span class="badge badge-pdf">PDF</span>');
    if (entry.source_label) badges.push(`<span class="badge">${escapeHtml(entry.source_label)}</span>`);

    a.innerHTML = `
      <div class="card-top">
        <span>${metaTop}</span>
        <span class="card-badges">${badges.join('')}</span>
      </div>
      <h2>${escapeHtml(entry.title)}</h2>
      <p class="card-authors">${escapeHtml(formatAuthors(entry.authors))}</p>
      <p class="card-tldr">${escapeHtml(entry.tldr || '')}</p>
      <div class="card-footer">
        <span class="card-tags">${(entry.tags || []).map((t) => `<span>${escapeHtml(t)}</span>`).join('')}</span>
        <span class="card-date">${escapeHtml(formatDate(entry.date_added))}</span>
      </div>
    `;
    grid.appendChild(a);
  }
}

async function init() {
  const params = new URLSearchParams(window.location.search);
  const initialTags = params.get('tag');
  if (initialTags) {
    for (const t of initialTags.split(',').map((s) => s.trim()).filter(Boolean)) {
      activeTags.add(t);
    }
  }

  try {
    const res = await fetch('./manifest.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    entries = await res.json();
  } catch (err) {
    countEl.textContent = '';
    grid.innerHTML = `
      <div class="status-msg">
        Couldn't load <code>manifest.json</code> (${escapeHtml(err.message)}).<br />
        On GitHub Pages, make sure <strong>Settings &rarr; Pages &rarr; Source</strong> is set to
        <strong>GitHub Actions</strong> and the <strong>Deploy paper-briefs</strong> workflow has succeeded.
      </div>`;
    return;
  }

  // Drop any query tags that don't exist in the archive
  const allTags = new Set(entries.flatMap((e) => e.tags || []));
  for (const t of [...activeTags]) {
    if (!allTags.has(t)) activeTags.delete(t);
  }

  renderTags();
  renderGrid();
}

clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  activeTags.clear();
  for (const btn of tagsEl.querySelectorAll('.tag-chip')) {
    btn.classList.remove('active');
    btn.setAttribute('aria-pressed', 'false');
  }
  syncUrlParams();
  renderGrid();
});

searchInput.addEventListener('input', renderGrid);
sortSelect.addEventListener('change', renderGrid);
init();
