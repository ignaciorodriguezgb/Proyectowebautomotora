/* ============================================================
   MIAMI LUXURY MOTORS — js/nosotros.js
   ============================================================ */
'use strict';
document.addEventListener('DOMContentLoaded', () => {

  // Counter animation (shared pattern)
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el     = entry.target;
          const target = parseInt(el.dataset.count, 10);
          let start = null;
          function step(ts) {
            if (!start) start = ts;
            const progress = Math.min((ts - start) / 1800, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target);
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = target;
          }
          requestAnimationFrame(step);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(el => observer.observe(el));
  }

});
