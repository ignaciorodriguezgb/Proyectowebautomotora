/* ============================================================
   MIAMI LUXURY MOTORS — js/detalle.js
   Logic for displaying vehicle details dynamically from URL ID
   ============================================================ */
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  const state = {
    auto: null,
    imgIndex: 0
  };

  // ── ELEMENTS ──
  const loading   = document.getElementById('detail-loading');
  const content   = document.getElementById('detail-content');
  const notFound  = document.getElementById('detail-not-found');

  // URL ID extraction
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  if (!id || typeof AUTOS === 'undefined') {
    return showError();
  }

  // Find car
  const car = AUTOS.find(a => a.id === id);
  if (!car) {
    return showError();
  }

  state.auto = car;
  populateData(car);

  // ── SHOW ERROR ──
  function showError() {
    if (loading)  loading.hidden = true;
    if (content)  content.hidden = true;
    if (notFound) notFound.hidden = false;
  }

  // ── POPULATE DATA ──
  function populateData(car) {
    // Basic texts
    document.title = `${car.marca} ${car.modelo} ${car.año} — Miami Luxury Motors`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', `${car.marca} ${car.modelo} ${car.año} — ${car.hp} HP, ${car.motor}. ${car.descripcion.slice(0, 120)}...`);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', `${car.marca} ${car.modelo} ${car.año} — Miami Luxury Motors`);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', `${car.hp} HP · ${formatKm(car.km)} · ${formatPrecio(car.precio)}`);
    const ogImg = document.querySelector('meta[property="og:image"]');
    if (ogImg) ogImg.setAttribute('content', car.imagenes[0]);
    document.getElementById('breadcrumb-name').textContent = `${car.marca} ${car.modelo}`;
    document.getElementById('detail-brand').textContent = car.marca;
    document.getElementById('detail-title').textContent = `${car.modelo} ${car.año}`;
    document.getElementById('detail-desc').textContent = car.descripcion;
    document.getElementById('sidebar-price').textContent = formatPrecio(car.precio);

    if (!car.disponible) {
      document.getElementById('sidebar-price').style.color = 'var(--white-50)';
      document.getElementById('sidebar-sub').textContent = 'Vehículo Vendido';
      document.getElementById('sidebar-wa') && document.getElementById('sidebar-wa').setAttribute('disabled', 'true');
      document.getElementById('sidebar-wa') && (document.getElementById('sidebar-wa').style.pointerEvents = 'none');
    }

    // Badges
    const badgeHTML = car.disponible
      ? `<span class="badge badge-gold">${car.categoria === 'clasico' ? 'CLÁSICO' : 'DISPONIBLE'}</span>`
      : `<span class="badge badge-sold">VENDIDO</span>`;
    const carfaxBadge = car.carfax ? `<span class="badge badge-muted">CARFAX CERTIFIED</span>` : '';
    document.getElementById('detail-badges').innerHTML = badgeHTML + carfaxBadge;

    // Key specs
    document.getElementById('key-specs').innerHTML = `
      <div class="ks-item">
        <div class="ks-icon">⚡</div>
        <div class="ks-data">
          <span class="ks-label">Potencia</span>
          <span class="ks-val">${car.hp} HP</span>
        </div>
      </div>
      <div class="ks-item">
        <div class="ks-icon">⚙</div>
        <div class="ks-data">
          <span class="ks-label">Transmisión</span>
          <span class="ks-val">${car.transmision}</span>
        </div>
      </div>
      <div class="ks-item">
        <div class="ks-icon">◎</div>
        <div class="ks-data">
          <span class="ks-label">Kilometraje</span>
          <span class="ks-val">${formatKm(car.km)}</span>
        </div>
      </div>
      <div class="ks-item">
        <div class="ks-icon">💧</div>
        <div class="ks-data">
          <span class="ks-label">Combustible</span>
          <span class="ks-val">${car.combustible}</span>
        </div>
      </div>
    `;

    // Full specs table
    const specsHTML = `
      <div class="specs-grid">
        <div class="spec-row"><span class="spec-key">Marca</span><span class="spec-val">${car.marca}</span></div>
        <div class="spec-row"><span class="spec-key">Modelo</span><span class="spec-val">${car.modelo}</span></div>
        <div class="spec-row"><span class="spec-key">Año</span><span class="spec-val">${car.año}</span></div>
        <div class="spec-row"><span class="spec-key">Kilometraje</span><span class="spec-val">${formatKm(car.km)}</span></div>
        <div class="spec-row"><span class="spec-key">Motor</span><span class="spec-val">${car.motor}</span></div>
        <div class="spec-row"><span class="spec-key">Potencia</span><span class="spec-val">${car.hp} HP</span></div>
        <div class="spec-row"><span class="spec-key">Combustible</span><span class="spec-val">${car.combustible}</span></div>
        <div class="spec-row"><span class="spec-key">Transmisión</span><span class="spec-val">${car.transmision}</span></div>
        <div class="spec-row"><span class="spec-key">Color Exterior</span><span class="spec-val">${car.color}</span></div>
        <div class="spec-row"><span class="spec-key">VIN / Historial</span><span class="spec-val">${car.carfax ? 'CARFAX Limpio Verificado' : 'Consultar'}</span></div>
      </div>
    `;
    document.getElementById('specs-table').innerHTML = specsHTML;

    // Build Gallery
    initGallery(car.imagenes);

    // Build Related
    buildRelated(car);

    // Form Subject
    setupSidebarForm(car);

    // Show content
    setTimeout(() => {
      loading.hidden = true;
      content.hidden = false;
    }, 400);

    // Setup Share
    setupShare(car);
  }

  // ── GALLERY LOGIC ──
  function initGallery(images) {
    const mainImg = document.getElementById('gallery-main-img');
    const thumbsCont = document.getElementById('gallery-thumbs');
    const prevBtn = document.getElementById('gallery-prev');
    const nextBtn = document.getElementById('gallery-next');
    const counter = document.getElementById('gallery-counter');

    // Fill main
    mainImg.src = images[0];
    mainImg.alt = `${state.auto.marca} ${state.auto.modelo} ${state.auto.año}`;

    // Fill thumbs
    thumbsCont.innerHTML = images.map((src, i) => `
      <div class="gallery__thumb ${i===0?'is-active':''}" data-idx="${i}">
        <img src="${src}" alt="Thumb ${i+1}"/>
      </div>
    `).join('');

    const thumbs = thumbsCont.querySelectorAll('.gallery__thumb');

    function updateView() {
      // fade out/in effect
      mainImg.style.opacity = '0';
      setTimeout(() => {
        mainImg.src = images[state.imgIndex];
        mainImg.style.opacity = '1';
      }, 150);

      counter.textContent = `${state.imgIndex + 1} / ${images.length}`;

      thumbs.forEach((t, i) => t.classList.toggle('is-active', i === state.imgIndex));
      prevBtn.disabled = state.imgIndex === 0;
      nextBtn.disabled = state.imgIndex === images.length - 1;
    }

    thumbs.forEach(t => {
      t.addEventListener('click', () => {
        state.imgIndex = parseInt(t.dataset.idx, 10);
        updateView();
      });
    });

    prevBtn.addEventListener('click', () => {
      if (state.imgIndex > 0) { state.imgIndex--; updateView(); }
    });

    nextBtn.addEventListener('click', () => {
      if (state.imgIndex < images.length - 1) { state.imgIndex++; updateView(); }
    });

    updateView();
  }

  // ── BUILD RELATED ──
  function buildRelated(car) {
    const grid = document.getElementById('related-grid');
    if (!grid || typeof AUTOS === 'undefined') return;

    // Find cars in same category or brand, excluding current
    let related = AUTOS.filter(a => a.id !== car.id && (a.categoria === car.categoria || a.marca === car.marca));
    // Fallback if not enough
    if (related.length < 3) {
      related = [...related, ...AUTOS.filter(a => a.id !== car.id && !related.find(r => r.id === a.id))];
    }

    const html = related.slice(0, 3).map(a => buildSmallCard(a)).join('');
    grid.innerHTML = html;
  }

  function buildSmallCard(auto) {
    const badge = auto.disponible
      ? `<span class="badge badge-gold" style="font-size:0.6rem;padding:3px 8px">${auto.categoria === 'clasico' ? 'CLÁSICO' : 'DISPONIBLE'}</span>`
      : `<span class="badge badge-sold" style="font-size:0.6rem;padding:3px 8px">VENDIDO</span>`;

    return `
<article class="car-card">
  <div class="car-card__image" style="aspect-ratio:3/2">
    <img src="${auto.imagenes[0]}" alt="${auto.modelo}" class="car-card__img" loading="lazy"/>
    <div class="car-card__badges">${badge}</div>
    <div class="car-card__hover-overlay">
      <a href="/auto-detalle.html?id=${auto.id}" class="car-card__view-btn">Ver</a>
    </div>
  </div>
  <div class="car-card__body" style="padding:16px">
    <div class="car-card__brand-row" style="margin-bottom:4px">
      <span class="detail-brand" style="font-size:0.65rem">${auto.marca}</span>
    </div>
    <h3 class="car-card__name" style="font-size:1.1rem;margin-bottom:8px">${auto.modelo} ${auto.año}</h3>
    <div class="car-card__footer" style="padding-top:12px;margin-top:0">
      <span class="car-card__price" style="font-size:1rem">${formatPrecio(auto.precio)}</span>
    </div>
  </div>
</article>
    `;
  }

  // ── SIDEBAR FORM ──
  function setupSidebarForm(car) {
    const form = document.getElementById('sidebar-form');
    const msg = document.getElementById('sf-msg');
    const success = document.getElementById('sf-success');

    if (!form) return;

    if (msg) {
      msg.value = `Hola, me interesa el ${car.marca} ${car.modelo} ${car.año}. Me gustaría recibir más información.`;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button');
      btn.innerHTML = 'Enviando...';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = 'Enviar →';
        btn.disabled = false;
        form.reset();
        success.hidden = false;
        if (window.showToast) showToast('Consulta enviada');
        setTimeout(() => success.hidden = true, 4000);
      }, 1500);
    });

    // Test drive button scroll
    const testBtn = document.getElementById('sidebar-test-drive');
    if (testBtn) {
      testBtn.addEventListener('click', () => {
        if (msg) msg.value = `Hola, quisiera agendar un test drive para el ${car.marca} ${car.modelo} ${car.año}.`;
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
        document.getElementById('sf-name').focus();
      });
    }

    // WA button update
    const waBtn = document.getElementById('sidebar-wa');
    if (waBtn && car.disponible) {
      const text = encodeURIComponent(`Hola, estoy interesado en el ${car.marca} ${car.modelo} ${car.año} (ID:${car.id}) que vi en la web.`);
      waBtn.href = `https://wa.me/13051234567?text=${text}`;
    }
  }

  // ── SHARE ──
  function setupShare(car) {
    const url = window.location.href;
    const text = `Mirá este ${car.marca} ${car.modelo} ${car.año} en Miami Luxury Motors`;

    document.getElementById('share-wa')?.addEventListener('click', () => {
      window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
    });

    document.getElementById('share-copy')?.addEventListener('click', () => {
      navigator.clipboard.writeText(url).then(() => {
        if (window.showToast) showToast('Enlace copiado al portapapeles');
      });
    });
  }

});
