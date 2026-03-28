/* ============================================================
   MIAMI LUXURY MOTORS — js/home.js
   ============================================================ */
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  // ── PAGE LOADER ────────────────────────────────────────────────────────
  const loader = document.getElementById('page-loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('loaded'), 400);
  });
  // Fallback
  setTimeout(() => loader && loader.classList.add('loaded'), 2500);


  // ── FEATURED CARS GRID ────────────────────────────────────────────────
  function buildCarCard(auto) {
    const badgeHTML = auto.disponible
      ? `<span class="badge badge-gold">${auto.categoria === 'clasico' ? 'CLÁSICO' : 'DISPONIBLE'}</span>`
      : `<span class="badge badge-sold">VENDIDO</span>`;

    return `
<article class="car-card reveal" data-id="${auto.id}">
  <div class="car-card__image">
    <img src="${auto.imagenes[0]}" alt="${auto.marca} ${auto.modelo} ${auto.año}" class="car-card__img" loading="lazy" />
    <div class="car-card__badges">${badgeHTML}</div>
    <div class="car-card__hover-overlay">
      <a href="/auto-detalle.html?id=${auto.id}" class="car-card__view-btn">Ver Detalles</a>
    </div>
  </div>
  <div class="car-card__body">
    <div class="car-card__brand-row">
      <span class="brand-dot"></span>
      <span class="car-card__brand">${auto.marca}</span>
    </div>
    <h3 class="car-card__name">${auto.modelo} ${auto.año}</h3>
    <div class="car-card__specs">
      <div class="spec-pill">
        <span class="spec-pill__icon">⚡</span>
        <span>${auto.hp} HP</span>
      </div>
      <div class="spec-pill">
        <span class="spec-pill__icon">⚙</span>
        <span>${auto.motor}</span>
      </div>
      <div class="spec-pill">
        <span class="spec-pill__icon">◎</span>
        <span>${formatKm(auto.km)}</span>
      </div>
    </div>
    <div class="car-card__footer">
      <span class="car-card__price">${formatPrecio(auto.precio)}</span>
      <a href="/auto-detalle.html?id=${auto.id}" class="car-card__cta-link">Ver más →</a>
    </div>
  </div>
</article>`;
  }

  function renderFeatured() {
    const grid = document.getElementById('featured-grid');
    if (!grid || typeof AUTOS === 'undefined') return;

    const featured = getAutosDestacados().slice(0, 3);
    // If not enough destacados, fill with first available
    const fill = featured.length < 3
      ? AUTOS.filter(a => a.disponible && !a.destacado).slice(0, 3 - featured.length)
      : [];

    const cars = [...featured, ...fill];
    grid.innerHTML = cars.map(buildCarCard).join('');

    // Re-trigger scroll reveal for injected elements
    const newReveal = grid.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    newReveal.forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.1}s`;
      observer.observe(el);
    });
  }

  renderFeatured();


  // ── COUNTER ANIMATION ─────────────────────────────────────────────────
  function animateCounter(el, target, duration = 1800) {
    let start = null;
    const startVal = 0;

    function step(timestamp) {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  // Observe and animate counters
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.dataset.count, 10);
          animateCounter(entry.target, target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(el => counterObserver.observe(el));
  }


  // ── QUOTE PARALLAX ────────────────────────────────────────────────────
  const quoteBg = document.querySelector('.home-quote__bg');
  if (quoteBg) {
    function updateParallax() {
      const rect   = quoteBg.closest('.home-quote').getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      const offset = center * 0.15;
      quoteBg.style.transform = `scale(1.1) translateY(${offset}px)`;
    }
    window.addEventListener('scroll', updateParallax, { passive: true });
    updateParallax();
  }

});
