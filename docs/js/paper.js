// ── Scroll-reveal sections ──
const sections = document.querySelectorAll('.section');
const observer = new IntersectionObserver(
  (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.08 }
);
sections.forEach(s => observer.observe(s));

// ── Animate importance bars on scroll ──
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.imp-bar').forEach(bar => {
        const w = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => { bar.style.width = w; }, 100);
      });
      barObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.importance-chart').forEach(c => barObserver.observe(c));

// ── Active TOC highlighting ──
const tocLinks = document.querySelectorAll('.toc-inline a');
const allSections = document.querySelectorAll('section[id]');
const tocObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      tocLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.toc-inline a[href="#${e.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });
allSections.forEach(s => tocObserver.observe(s));

// ── Add active style ──
const style = document.createElement('style');
style.textContent = `.toc-inline a.active { color: #22d3ee; border-color: rgba(34,211,238,0.4); background: rgba(34,211,238,0.08); }`;
document.head.appendChild(style);
