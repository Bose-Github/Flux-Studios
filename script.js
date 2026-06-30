/* ============================================
   FLUX STUDIOS — SCRIPT
   ============================================ */

// ── NAV SCROLL ────────────────────────────
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}, { passive: true });

// ── MOBILE MENU ───────────────────────────
const hamburger = document.querySelector('.nav-hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── SCROLL REVEAL ─────────────────────────
const revealEls = document.querySelectorAll(
  '.service-card, .process-step, .portfolio-card, .testimonial, .stat, .contact-inner, .section-header'
);

revealEls.forEach(el => { el.classList.add('reveal'); el.classList.add('js-ready'); });

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

// Stagger siblings
document.querySelectorAll('.services-grid, .portfolio-grid, .testimonials-grid, .hero-stats').forEach(grid => {
  Array.from(grid.children).forEach((child, i) => {
    child.dataset.delay = i * 80;
  });
});

revealEls.forEach(el => revealObserver.observe(el));

// ── SMOOTH ACTIVE NAV ─────────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.style.color = '#C25E82';
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── FORM SUBMIT ───────────────────────────
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const note = e.target.querySelector('.form-note');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  // Simulate network — swap out for Netlify forms or your backend
  setTimeout(() => {
    btn.textContent = 'Message sent!';
    btn.style.background = 'linear-gradient(135deg, #2A8A5E 0%, #1E6A48 100%)';
    note.textContent = "We'll be in touch within one business day.";
    e.target.reset();
    setTimeout(() => {
      btn.textContent = 'Send message';
      btn.style.background = '';
      btn.disabled = false;
      note.textContent = 'We reply within one business day.';
    }, 4000);
  }, 1200);
}

// ── PARALLAX BLOBS (subtle) ───────────────
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const b1 = document.querySelector('.blob-1');
    const b2 = document.querySelector('.blob-2');
    const b3 = document.querySelector('.blob-3');
    if (b1) b1.style.transform = `translateY(${y * 0.08}px)`;
    if (b2) b2.style.transform = `translateY(${y * -0.06}px)`;
    if (b3) b3.style.transform = `translateY(${y * 0.05}px)`;
  }, { passive: true });
}
