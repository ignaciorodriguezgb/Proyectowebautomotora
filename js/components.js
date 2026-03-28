/* ============================================================
   MIAMI LUXURY MOTORS — js/components.js
   Inyecta navbar y footer compartidos en todas las páginas.
   Incluye: scroll effect, mobile menu, active links, scroll reveal, WA float.
   ============================================================ */

(function() {
  'use strict';

  // ─── LOGO SVG INLINE ───────────────────────────────────────────────────────
  // Represents MIAMI LUXURY MOTORS with a golden car silhouette + text
  const LOGO_SVG = `
<svg class="logo-svg" viewBox="0 0 260 64" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Miami Luxury Motors logo">
  <defs>
    <linearGradient id="mlmGold" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%"   stop-color="#8a7118"/>
      <stop offset="35%"  stop-color="#D4AF37"/>
      <stop offset="65%"  stop-color="#e8c84a"/>
      <stop offset="100%" stop-color="#a88920"/>
    </linearGradient>
  </defs>
  <!-- Car silhouette line art -->
  <g fill="none" stroke="url(#mlmGold)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
    <!-- Main body -->
    <path d="M8,36 L22,36 Q26,36 30,30 L44,18 Q52,10 66,8 L148,7 Q163,7 172,14 L186,26 Q191,31 195,36 L230,36"/>
    <!-- Windshield line -->
    <path d="M44,18 L52,8"/>
    <!-- Rear window -->
    <path d="M172,14 L178,6"/>
    <!-- Roof detail -->
    <path d="M52,8 L178,6"/>
    <!-- Front bumper detail -->
    <path d="M8,36 Q6,36 5,38 L4,42"/>
    <!-- Rear bumper -->
    <path d="M230,36 Q232,36 233,38 L234,42"/>
    <!-- Floor/ground line -->
    <line x1="18" y1="43" x2="230" y2="43"/>
    <!-- Front wheel arch -->
    <path d="M28,36 Q38,43 58,43 Q75,43 82,36" stroke-width="1.1"/>
    <!-- Rear wheel arch -->
    <path d="M164,36 Q174,43 193,43 Q210,43 215,36" stroke-width="1.1"/>
    <!-- Front wheel -->
    <circle cx="55" cy="45" r="7" stroke-width="1.1"/>
    <circle cx="55" cy="45" r="3" stroke-width="0.8"/>
    <!-- Rear wheel -->
    <circle cx="190" cy="45" r="7" stroke-width="1.1"/>
    <circle cx="190" cy="45" r="3" stroke-width="0.8"/>
  </g>
  <!-- Brand text -->
  <text x="130" y="63" text-anchor="middle"
        font-family="'Cormorant Garamond', Georgia, serif"
        font-size="9.5" font-weight="400"
        letter-spacing="5"
        fill="#D4AF37">MIAMI LUXURY MOTORS</text>
</svg>`;

  // ─── NAV ITEMS ────────────────────────────────────────────────────────────
  const NAV_ITEMS = [
    { label: 'Inicio',     href: '/index.html' },
    { label: 'Catálogo',   href: '/catalogo.html' },
    { label: 'Sobre Nosotros', href: '/nosotros.html' },
    { label: 'Contacto',   href: '/contacto.html' }
  ];

  function buildNavLinks(mobile = false) {
    const cls = mobile ? 'navbar__mobile-link' : 'navbar__link';
    const current = window.location.pathname.split('/').pop() || 'index.html';
    return NAV_ITEMS.map(item => {
      const href   = item.href.replace('/', '');
      const target = href || 'index.html';
      const active = current === target || (current === '' && target === 'index.html');
      return `<a href="${item.href}" class="${cls}${active ? ' is-active' : ''}">${item.label}</a>`;
    }).join('');
  }

  // ─── NAVBAR HTML ─────────────────────────────────────────────────────────
  function getNavbarHTML() {
    return `
<nav class="navbar" id="navbar" role="navigation" aria-label="Navegación principal">
  <div class="navbar__inner">
    <a href="/index.html" class="navbar__logo" aria-label="Miami Luxury Motors — Inicio">
      ${LOGO_SVG}
    </a>

    <div class="navbar__nav">
      ${buildNavLinks(false)}
    </div>

    <a href="tel:+13051234567" class="navbar__phone" id="navbar-phone">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.1 1.2 2 2 0 012.08 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.72 6.72l1.28-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
      </svg>
      +1 (305) 123-4567
    </a>

    <button class="navbar__hamburger" id="nav-hamburger" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav-mobile">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>

<div class="navbar__mobile" id="nav-mobile" role="menu" aria-hidden="true">
  ${buildNavLinks(true)}
  <a href="tel:+13051234567" class="navbar__mobile-link" style="color:var(--gold);">+1 (305) 123-4567</a>
</div>`;
  }

  // ─── FOOTER HTML ─────────────────────────────────────────────────────────
  function getFooterHTML() {
    return `
<footer class="footer" role="contentinfo">
  <div class="footer__main">

    <div class="footer__brand">
      <div class="footer__logo">
        <a href="/index.html" aria-label="Miami Luxury Motors — Inicio">
          ${LOGO_SVG}
        </a>
      </div>
      <p class="footer__tagline">
        La selección más exclusiva de autos de lujo y exóticos. Pasión por la excelencia en cada vehículo.
      </p>
      <div class="footer__social">
        <a href="#" class="social-btn" aria-label="Instagram" rel="noopener">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
        </a>
        <a href="#" class="social-btn" aria-label="Facebook" rel="noopener">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
        </a>
        <a href="https://wa.me/13051234567" target="_blank" rel="noopener" class="social-btn" aria-label="WhatsApp">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        </a>
        <a href="#" class="social-btn" aria-label="YouTube" rel="noopener">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22.54 6.42A2.78 2.78 0 0020.77 4.7C19.24 4.27 12 4.27 12 4.27s-7.24 0-8.77.43A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.23 19.3C4.76 19.73 12 19.73 12 19.73s7.24 0 8.77-.43a2.78 2.78 0 001.77-1.72A29 29 0 0023 12a29 29 0 00-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/></svg>
        </a>
      </div>
    </div>

    <div class="footer__col">
      <h4 class="footer__col-title">Navegación</h4>
      <nav class="footer__links" aria-label="Footer navigation">
        <a href="/index.html"     class="footer__link">Inicio</a>
        <a href="/catalogo.html"  class="footer__link">Catálogo</a>
        <a href="/nosotros.html"  class="footer__link">Sobre Nosotros</a>
        <a href="/contacto.html"  class="footer__link">Contacto</a>
      </nav>
    </div>

    <div class="footer__col">
      <h4 class="footer__col-title">Catálogo</h4>
      <nav class="footer__links" aria-label="Car categories">
        <a href="/catalogo.html?cat=supercar" class="footer__link">Superautos</a>
        <a href="/catalogo.html?cat=suv"      class="footer__link">SUV de Lujo</a>
        <a href="/catalogo.html?cat=sedan"    class="footer__link">Sedanes</a>
        <a href="/catalogo.html?cat=clasico"  class="footer__link">Clásicos</a>
        <a href="/catalogo.html?fuel=Híbrido" class="footer__link">Híbridos & Eléctricos</a>
      </nav>
    </div>

    <div class="footer__col">
      <h4 class="footer__col-title">Showroom</h4>
      <ul class="footer__contact-list">
        <li class="footer__contact-item">
          <span class="footer__contact-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
          </span>
          <span class="footer__contact-text">1250 NW 22nd Street<br>Miami, FL 33142</span>
        </li>
        <li class="footer__contact-item">
          <span class="footer__contact-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.1 1.2 2 2 0 012.08 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.72 6.72l1.28-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
          </span>
          <span class="footer__contact-text"><a href="tel:+13051234567">+1 (305) 123-4567</a></span>
        </li>
        <li class="footer__contact-item">
          <span class="footer__contact-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          </span>
          <span class="footer__contact-text"><a href="mailto:info@miamiluxurymotors.com">info@miamiluxurymotors.com</a></span>
        </li>
        <li class="footer__contact-item">
          <span class="footer__contact-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </span>
          <span class="footer__contact-text">Lun–Vie: 9:30–19:00<br>Sáb: 10:00–17:00</span>
        </li>
      </ul>
    </div>

  </div>

  <div class="footer__bottom">
    <div class="footer__bottom-inner">
      <span>© ${new Date().getFullYear()} Miami Luxury Motors. Todos los derechos reservados.</span>
      <div class="footer__bottom-right">
        <a href="#" class="footer__link" style="font-size:0.72rem">Política de Privacidad</a>
        <a href="#" class="footer__link" style="font-size:0.72rem">Términos de Uso</a>
      </div>
    </div>
  </div>
</footer>

<!-- WhatsApp Float -->
<a href="https://wa.me/13051234567?text=Hola!%20Estoy%20interesado%20en%20un%20veh%C3%ADculo%20de%20Miami%20Luxury%20Motors."
   target="_blank" rel="noopener"
   class="wa-float" id="wa-float" aria-label="Contactar por WhatsApp">
  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
</a>

<!-- Toast -->
<div class="toast" id="toast" role="status" aria-live="polite">
  <span class="toast__icon">✦</span>
  <span class="toast__msg" id="toast-msg"></span>
</div>`;
  }

  // ─── INJECT COMPONENTS ────────────────────────────────────────────────────
  function inject() {
    const navContainer    = document.getElementById('navbar-container');
    const footerContainer = document.getElementById('footer-container');
    if (navContainer)    navContainer.innerHTML    = getNavbarHTML();
    if (footerContainer) footerContainer.innerHTML = getFooterHTML();
  }

  // ─── NAVBAR SCROLL BEHAVIOR ───────────────────────────────────────────────
  function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    function update() {
      if (window.scrollY > 50) {
        navbar.classList.add('navbar--scrolled');
      } else {
        navbar.classList.remove('navbar--scrolled');
      }
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  // ─── MOBILE MENU ──────────────────────────────────────────────────────────
  function initMobileMenu() {
    const btn    = document.getElementById('nav-hamburger');
    const mobile = document.getElementById('nav-mobile');
    if (!btn || !mobile) return;

    btn.addEventListener('click', () => {
      const isOpen = mobile.classList.toggle('is-open');
      btn.classList.toggle('is-open', isOpen);
      btn.setAttribute('aria-expanded', isOpen);
      mobile.setAttribute('aria-hidden', !isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    mobile.querySelectorAll('.navbar__mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobile.classList.remove('is-open');
        btn.classList.remove('is-open');
        btn.setAttribute('aria-expanded', false);
        mobile.setAttribute('aria-hidden', true);
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!mobile.contains(e.target) && !btn.contains(e.target)) {
        mobile.classList.remove('is-open');
        btn.classList.remove('is-open');
        btn.setAttribute('aria-expanded', false);
        mobile.setAttribute('aria-hidden', true);
        document.body.style.overflow = '';
      }
    });
  }

  // ─── SCROLL REVEAL ─────────────────────────────────────────────────────────
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(el => observer.observe(el));
  }

  // ─── TOAST ─────────────────────────────────────────────────────────────────
  window.showToast = function(msg, duration = 3500) {
    const toast    = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-msg');
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.classList.add('is-visible', 'toast--success');
    setTimeout(() => toast.classList.remove('is-visible', 'toast--success'), duration);
  };

  // ─── SMOOTH SCROLL ──────────────────────────────────────────────────────────
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  // ─── INIT ───────────────────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    inject();
    // Small delay to let navbar/footer DOM settle
    requestAnimationFrame(() => {
      initNavbarScroll();
      initMobileMenu();
      initScrollReveal();
      initSmoothScroll();
    });
  });

})();
