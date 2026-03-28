/* ============================================================
   PRESTIGE MOTORS — main.js
   ============================================================ */

'use strict';

// ── NAVBAR: scroll effect + active link tracking ──
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav__link');
const sections = document.querySelectorAll('section[id]');

function updateNavbar() {
  if (window.scrollY > 60) {
    navbar.classList.add('navbar--scrolled');
  } else {
    navbar.classList.remove('navbar--scrolled');
  }
}

function updateActiveLink() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', () => {
  updateNavbar();
  updateActiveLink();
}, { passive: true });

updateNavbar();


// ── MOBILE MENU ──
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu   = document.getElementById('mobile-menu');

hamburgerBtn.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburgerBtn.classList.toggle('open', isOpen);
  hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-menu__link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburgerBtn.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  });
});


// ── INVENTORY FILTERS ──
const filterBtns = document.querySelectorAll('.filter-btn');
const carCards   = document.querySelectorAll('.car-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    carCards.forEach((card, index) => {
      const category = card.dataset.category;
      const show = filter === 'all' || category === filter;

      if (show) {
        card.classList.remove('hidden');
        // Stagger re-entrance animation
        card.style.animation = 'none';
        card.offsetHeight; // force reflow
        card.style.animation = `cardFadeIn 0.4s ${index * 0.06}s both`;
      } else {
        card.classList.add('hidden');
      }
    });
  });
});


// ── SCROLL REVEAL (Intersection Observer) ──
const revealElements = document.querySelectorAll(
  '.process__step, .car-card, .contact__detail-item, .section-header, .quote-content'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealElements.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = `opacity 0.65s ease ${i * 0.05}s, transform 0.65s ease ${i * 0.05}s`;
  revealObserver.observe(el);
});


// ── CONTACT FORM ──
const contactForm   = document.getElementById('contact-form');
const formSuccess   = document.getElementById('form-success');
const formSubmitBtn = document.getElementById('form-submit-btn');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name  = document.getElementById('form-name').value.trim();
  const email = document.getElementById('form-email').value.trim();

  // Basic validation
  if (!name || !email) {
    shakeForm(contactForm);
    return;
  }

  if (!isValidEmail(email)) {
    shakeForm(document.getElementById('form-email'));
    return;
  }

  // Simulate async submission
  formSubmitBtn.disabled = true;
  formSubmitBtn.querySelector('span').textContent = 'Enviando...';

  await delay(1400);

  contactForm.reset();
  formSuccess.removeAttribute('hidden');
  formSubmitBtn.disabled = false;
  formSubmitBtn.querySelector('span').textContent = 'Enviar Consulta';

  // Hide success after 6s
  setTimeout(() => formSuccess.setAttribute('hidden', ''), 6000);
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeForm(el) {
  el.style.animation = 'none';
  el.offsetHeight;
  el.style.animation = 'shake 0.4s ease';
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Inject shake keyframe dynamically
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%       { transform: translateX(-8px); }
    40%       { transform: translateX(8px); }
    60%       { transform: translateX(-5px); }
    80%       { transform: translateX(5px); }
  }
`;
document.head.appendChild(shakeStyle);


// ── SMOOTH SCROLL for internal anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80; // navbar height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


// ── CAR CARD: WhatsApp quick-consult on mobile ──
// On mobile, clicking the card body opens WhatsApp with the car name pre-filled
if (window.matchMedia('(max-width: 768px)').matches) {
  carCards.forEach(card => {
    const carName     = card.querySelector('.car-card__name')?.textContent ?? 'vuestro vehículo';
    const ctaLinks    = card.querySelectorAll('.car-card__cta, .car-card__overlay-btn');
    const waBaseUrl   = 'https://wa.me/541112345678?text=';
    const message     = encodeURIComponent(`Hola! Me interesa el ${carName}. ¿Pueden darme más información?`);

    ctaLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        window.open(`${waBaseUrl}${message}`, '_blank', 'noopener');
      });
    });
  });
}


// ── INIT ──
console.log('%c⬡ Prestige Motors', 'color: #D4AF37; font-size: 16px; font-weight: bold;');
console.log('%cSitio inicializado correctamente.', 'color: #888; font-size: 12px;');
