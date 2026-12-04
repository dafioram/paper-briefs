// Paper Briefs — reader interactivity (Copy BibTeX + sticky TOC scroll-spy).

const copyBtn = document.getElementById('copy-bibtex');
const bibtexEl = document.getElementById('bibtex-data');

if (copyBtn && bibtexEl) {
  copyBtn.addEventListener('click', async () => {
    const text = bibtexEl.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      const original = copyBtn.textContent;
      copyBtn.textContent = 'Copied BibTeX';
      setTimeout(() => {
        copyBtn.textContent = original;
      }, 1800);
    } catch {
      window.prompt('Copy BibTeX:', text);
    }
  });
}

// Highlight active heading in the sticky TOC
const tocLinks = [...document.querySelectorAll('.toc a[href^="#"]')];
if (tocLinks.length > 0 && 'IntersectionObserver' in window) {
  const linkById = new Map(tocLinks.map((a) => [a.getAttribute('href').slice(1), a]));
  const headings = [...linkById.keys()]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let activeId = headings[0]?.id || null;
  const setActive = (id) => {
    if (!id) return;
    activeId = id;
    for (const [key, link] of linkById.entries()) {
      link.classList.toggle('active', key === id);
    }
  };

  if (activeId) setActive(activeId);

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length > 0) {
        setActive(visible[0].target.id);
      }
    },
    { rootMargin: '-12% 0px -75% 0px', threshold: 0 }
  );

  for (const h of headings) observer.observe(h);
}
