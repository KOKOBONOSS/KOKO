// ── Navbar scroll state ──
const nav = document.getElementById('navbar');
addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 40);
}, { passive: true });

// ── Mobile menu ──
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => mobileMenu.classList.remove('open')));

// ── Reveal on scroll ──
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ── Animated counters ──
const counterIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = parseFloat(el.dataset.count);
    const isDecimal = String(el.dataset.count).includes('.');
    const dur = 1400, t0 = performance.now();
    const step = now => {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = isDecimal ? (target * eased).toFixed(1) : Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    counterIO.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

// ── Hardware survey bars ──
const barIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.bar i').forEach((b, i) =>
        setTimeout(() => b.classList.add('go'), i * 150));
      barIO.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.hw-bar').forEach(() => {});
document.querySelectorAll('.tech-block').forEach(el => barIO.observe(el));

// ── Active nav link highlight ──
const sections = [...document.querySelectorAll('section[id]')];
const navLinks = [...document.querySelectorAll('.nav-links a')];
const spyIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a =>
        a.style.color = a.getAttribute('href') === '#' + e.target.id ? 'var(--amber)' : '');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => spyIO.observe(s));
// -- Son du hero (toggle) --
const soundBtn = document.getElementById('soundToggle');
const heroVideo = document.querySelector('.hero-video');
if (soundBtn && heroVideo) {
  soundBtn.addEventListener('click', () => {
    heroVideo.muted = !heroVideo.muted;
    if (!heroVideo.muted) heroVideo.play();
    soundBtn.textContent = heroVideo.muted ? '\u{1F507}' : '\u{1F50A}';
    soundBtn.classList.toggle('on', !heroVideo.muted);
    soundBtn.setAttribute('aria-label', heroVideo.muted ? 'Activer le son' : 'Couper le son');
    soundBtn.title = heroVideo.muted ? 'Activer le son' : 'Couper le son';
  });
  // Pause quand le hero quitte l'�cran, reprise quand il revient
  const heroIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { if (!heroVideo.muted) heroVideo.play(); }
      else heroVideo.pause();
    });
  }, { threshold: 0.05 });
  heroIO.observe(document.getElementById('hero'));
}
