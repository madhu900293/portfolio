/**
 * Portfolio Script – Akansha Misra
 * Features:
 *  1. Fade-in on scroll (IntersectionObserver)
 *  2. 3D Tilt effect on book tiles
 *  3. Copy ISBN button
 *  4. Animated stat counters
 *  5. Active nav link on scroll
 */

'use strict';

/* ─────────────────────────────────────────
   1. FADE-IN ON SCROLL
───────────────────────────────────────── */
const fadeEls = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target); // fire once
      }
    });
  },
  { threshold: 0.12 }
);

fadeEls.forEach((el) => fadeObserver.observe(el));

/* ─────────────────────────────────────────
   2. 3D TILT EFFECT (book tiles)
───────────────────────────────────────── */
const tiltCards = document.querySelectorAll('.tilt-card');

tiltCards.forEach((card) => {
  const inner = card.querySelector('.tilt-card-inner');

  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const cx     = rect.left + rect.width  / 2;
    const cy     = rect.top  + rect.height / 2;
    const dx     = e.clientX - cx;
    const dy     = e.clientY - cy;
    const rotateY = (dx / (rect.width  / 2)) * 10;  // ± 10 deg
    const rotateX = -(dy / (rect.height / 2)) * 8;  // ± 8 deg

    inner.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
  });

  card.addEventListener('mouseleave', () => {
    inner.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)';
    inner.style.transition = 'transform 0.55s cubic-bezier(0.34,1.56,0.64,1)';
  });

  card.addEventListener('mouseenter', () => {
    inner.style.transition = 'transform 0.12s ease';
  });
});

/* ─────────────────────────────────────────
   3. COPY ISBN BUTTON
───────────────────────────────────────── */
const copyBtn       = document.getElementById('copy-isbn');
const copyFeedback  = document.getElementById('copy-feedback');

if (copyBtn && copyFeedback) {
  copyBtn.addEventListener('click', async () => {
    const isbn = copyBtn.dataset.isbn;

    try {
      await navigator.clipboard.writeText(isbn);
      showCopyFeedback('✓ Copied!');
    } catch {
      // Fallback for browsers without clipboard API
      const ta = document.createElement('textarea');
      ta.value = isbn;
      ta.style.position = 'fixed';
      ta.style.opacity  = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showCopyFeedback('✓ Copied!');
    }
  });

  function showCopyFeedback(msg) {
    copyFeedback.textContent = msg;
    copyFeedback.style.opacity = '1';
    clearTimeout(copyBtn._timer);
    copyBtn._timer = setTimeout(() => {
      copyFeedback.style.opacity = '0';
      setTimeout(() => { copyFeedback.textContent = ''; }, 300);
    }, 2200);
  }
}

/* ─────────────────────────────────────────
   4. ANIMATED STAT COUNTERS
───────────────────────────────────────── */
const statNumbers = document.querySelectorAll('.stat-number[data-target]');

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const dur    = 1400; // ms
      const step   = Math.ceil(dur / (target || 1));
      let current  = 0;

      const tick = setInterval(() => {
        current++;
        el.textContent = current;
        if (current >= target) {
          el.textContent = target;
          clearInterval(tick);
        }
      }, step);

      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);

statNumbers.forEach((el) => counterObserver.observe(el));

/* ─────────────────────────────────────────
   5. ACTIVE NAV LINK ON SCROLL
───────────────────────────────────────── */
const sections  = document.querySelectorAll('main[id], section[id]');
const navLinks  = document.querySelectorAll('.nav-link[href^="#"]');
const heroTile  = document.getElementById('hero-tile');

// Map link href → element
const sectionMap = new Map();
sectionMap.set('#about',      heroTile);
sectionMap.set('#experience', document.getElementById('experience'));
sectionMap.set('#books',      document.getElementById('books'));
sectionMap.set('#research',   document.getElementById('research'));
sectionMap.set('#contact',    document.getElementById('contact'));

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const id  = entry.target.id;
      navLinks.forEach((link) => {
        const linkId = link.getAttribute('href').slice(1);
        link.classList.toggle('active', linkId === id);
      });
    });
  },
  { rootMargin: '-30% 0px -60% 0px' }
);

sectionMap.forEach((el) => {
  if (el) navObserver.observe(el);
});

/* Active nav styling injected via JS to keep CSS clean */
const styleTag = document.createElement('style');
styleTag.textContent = `
  .nav-link.active { color: var(--clr-forest); }
  .nav-link.active::after { width: 100%; }
`;
document.head.appendChild(styleTag);

/* ─────────────────────────────────────────
   6. SMOOTH HOVER GLOW on skill pills
───────────────────────────────────────── */
document.querySelectorAll('.skill-pill').forEach((pill) => {
  pill.addEventListener('mouseenter', () => {
    pill.style.boxShadow = '0 4px 16px rgba(45,74,62,.18)';
  });
  pill.addEventListener('mouseleave', () => {
    pill.style.boxShadow = 'none';
  });
});
