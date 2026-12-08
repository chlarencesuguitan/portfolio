/* ============================================================
   Portfolio interactions
   ============================================================ */
(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- Footer year ---------- */
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Scroll progress bar ---------- */
  const progress = $('#progress');
  const updateProgress = () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    progress.style.width = pct + '%';
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- Typing effect (rotating roles) ---------- */
  const roles = [
    'Full-Stack Developer',
    'Next.js & TypeScript Engineer',
    'Database & Auth Nerd',
    'Problem Solver',
  ];
  const typedEl = $('#typed');
  let roleIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const word = roles[roleIdx];
    typedEl.textContent = word.slice(0, charIdx);

    let delay = deleting ? 35 : 80;
    if (!deleting && charIdx === word.length) { delay = 1600; deleting = true; }
    else if (deleting && charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; delay = 350; }
    else charIdx += deleting ? -1 : 1;

    setTimeout(type, delay);
  }
  if (prefersReduced) typedEl.textContent = roles[0]; else type();

  /* ---------- Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  $$('[data-reveal]').forEach((el) => revealObserver.observe(el));

  /* ---------- Count-up numbers ---------- */
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.count;
      const duration = 1400;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countObserver.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach((el) => countObserver.observe(el));

  /* ---------- Active nav link on scroll ---------- */
  const sections = $$('main section[id]');
  const navLinks = $$('header .nav-link');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
      }
    });
  }, { threshold: 0.45 });
  sections.forEach((s) => sectionObserver.observe(s));

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menu-btn');
  const mobileMenu = $('#mobile-menu');
  const toggleMenu = (open) => {
    mobileMenu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    const [a, b] = $$('span', menuBtn);
    a.style.transform = open ? 'translateY(4px) rotate(45deg)' : '';
    b.style.transform = open ? 'translateY(-4px) rotate(-45deg)' : '';
    a.style.background = b.style.background = open ? '#0a0a0a' : '';
  };
  menuBtn.addEventListener('click', () => toggleMenu(!mobileMenu.classList.contains('open')));
  $$('.mobile-link').forEach((l) => l.addEventListener('click', () => toggleMenu(false)));

  /* ---------- Custom cursor ---------- */
  if (!isTouch && !prefersReduced) {
    const dot = $('#cursor-dot');
    const ring = $('#cursor-ring');
    let mx = 0, my = 0, rx = 0, ry = 0;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    });
    (function follow() {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(follow);
    })();

    $$('a, button, .hoverable').forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
    });
  }

  /* ---------- Magnetic buttons ---------- */
  if (!isTouch && !prefersReduced) {
    $$('[data-magnetic]').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transition = 'transform .4s cubic-bezier(.2,.8,.2,1)';
        el.style.transform = '';
        setTimeout(() => (el.style.transition = ''), 400);
      });
    });
  }

  /* ---------- 3D tilt + spotlight on project cards ---------- */
  if (!isTouch && !prefersReduced) {
    $$('.tilt').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 10}deg) rotateY(${(px - 0.5) * 10}deg) translateY(-6px)`;
        card.style.setProperty('--mx', px * 100 + '%');
        card.style.setProperty('--my', py * 100 + '%');
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ---------- Hero spotlight follows the mouse ---------- */
  const hero = $('#home');
  const glow = $('#hero-glow');
  if (hero && glow && !isTouch && !prefersReduced) {
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      glow.style.left = e.clientX - r.left + 'px';
      glow.style.top = e.clientY - r.top + 'px';
      glow.style.opacity = '1';
    });
    hero.addEventListener('mouseleave', () => (glow.style.opacity = '0'));
  }

  /* ---------- Orange sparkle trail ---------- */
  if (!isTouch && !prefersReduced) {
    let last = 0;
    window.addEventListener('mousemove', (e) => {
      const now = performance.now();
      if (now - last < 45) return;
      last = now;
      const d = document.createElement('div');
      d.className = 'trail-dot';
      d.style.left = e.clientX + 'px';
      d.style.top = e.clientY + 'px';
      document.body.appendChild(d);
      setTimeout(() => d.remove(), 800);
    });
  }

  /* ---------- Safety net: never leave content hidden ---------- */
  setTimeout(() => $$('[data-reveal]:not(.is-visible)').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight) el.classList.add('is-visible');
  }), 2500);

  /* ---------- Hero parallax on blobs ---------- */
  if (!prefersReduced) {
    const blobs = $$('.blob');
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      blobs.forEach((b, i) => (b.style.translate = `0 ${y * (0.15 + i * 0.1)}px`));
    }, { passive: true });
  }
})();
