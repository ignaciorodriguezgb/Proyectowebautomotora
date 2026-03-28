/* ============================================================
   MIAMI LUXURY MOTORS — js/catalogo.js
   Filtros avanzados, búsqueda, ordenamiento, paginación, vista grid/lista
   ============================================================ */
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  // ── STATE ──────────────────────────────────────────────────────────────
  const state = {
    search:     '',
    category:   'all',
    marcas:     [],    // array of checked brands
    priceMin:   0,
    priceMax:   900000,
    yearMin:    1970,
    yearMax:    new Date().getFullYear(),
    kmMax:      100000,
    fuel:       [],    // array of checked fuels
    trans:      [],    // array of checked transmissions
    sort:       'default',
    view:       'grid',
    page:       1,
    perPage:    6
  };

  // ── ELEMENTS ───────────────────────────────────────────────────────────
  const searchInput   = document.getElementById('search-input');
  const catChips      = document.querySelectorAll('.filter-chip');
  const priceMinEl    = document.getElementById('price-min');
  const priceMaxEl    = document.getElementById('price-max');
  const priceFill     = document.getElementById('price-fill');
  const priceDisplay  = document.getElementById('price-display');
  const yearMinEl     = document.getElementById('year-min');
  const yearMaxEl     = document.getElementById('year-max');
  const yearFill      = document.getElementById('year-fill');
  const yearDisplay   = document.getElementById('year-display');
  const kmMaxEl       = document.getElementById('km-max');
  const kmFill        = document.getElementById('km-fill');
  const kmDisplay     = document.getElementById('km-display');
  const sortSelect    = document.getElementById('sort-select');
  const viewGrid      = document.getElementById('view-grid');
  const viewList      = document.getElementById('view-list');
  const resultsGrid   = document.getElementById('results-grid');
  const resultsNum    = document.getElementById('results-num');
  const emptyState    = document.getElementById('empty-state');
  const pagination    = document.getElementById('pagination');
  const activeFilters = document.getElementById('active-filters');
  const clearAllBtn   = document.getElementById('clear-filters-btn');
  const emptyClearBtn = document.getElementById('empty-clear-btn');
  const toggleSidebar = document.getElementById('toggle-sidebar');
  const sidebar       = document.getElementById('catalog-sidebar');
  const applyMobile   = document.getElementById('apply-filters-mobile');
  const marcaContainer= document.getElementById('filter-marca');

  // ── INIT URL PARAMS ────────────────────────────────────────────────────
  function readURLParams() {
    const params = new URLSearchParams(window.location.search);
    if (params.has('cat'))  state.category = params.get('cat');
    if (params.has('fuel')) {
      const f = params.get('fuel');
      state.fuel = [f];
      const cb = document.querySelector(`.filter-check[data-group="fuel"][value="${f}"]`);
      if (cb) cb.checked = true;
    }
    if (params.has('q')) state.search = params.get('q');

    // Update category chips
    catChips.forEach(chip => {
      chip.classList.toggle('filter-chip--active', chip.dataset.cat === state.category);
    });
    if (searchInput && state.search) searchInput.value = state.search;
  }

  // ── BUILD BRAND CHECKBOXES ─────────────────────────────────────────────
  function buildBrandCheckboxes() {
    if (!marcaContainer || typeof AUTOS === 'undefined') return;
    const brands = getMarcas();
    marcaContainer.innerHTML = brands.map(marca => `
<label class="checkbox-label">
  <input type="checkbox" value="${marca}" class="filter-check" data-group="marca"/>
  ${marca}
</label>`).join('');

    marcaContainer.querySelectorAll('.filter-check').forEach(cb => {
      cb.addEventListener('change', () => {
        const checked = [...marcaContainer.querySelectorAll('.filter-check:checked')].map(c => c.value);
        state.marcas = checked;
        state.page = 1;
        render();
      });
    });
  }

  // ── RANGE SLIDER LOGIC ─────────────────────────────────────────────────
  function updateRangeFill(minEl, maxEl, fillEl, sliderMin, sliderMax) {
    if (!fillEl) return;
    const totalRange = sliderMax - sliderMin;
    const left  = ((+minEl.value - sliderMin) / totalRange) * 100;
    const right = ((sliderMax - +maxEl.value) / totalRange) * 100;
    fillEl.style.left  = `${left}%`;
    fillEl.style.right = `${right}%`;
  }

  function updateSingleFill(el, fillEl, sliderMin, sliderMax) {
    if (!fillEl) return;
    const pct = ((+el.value - sliderMin) / (sliderMax - sliderMin)) * 100;
    fillEl.style.left  = '0%';
    fillEl.style.right = `${100 - pct}%`;
  }

  function formatUSD(v) {
    if (v >= 1000000) return `USD ${(v/1000000).toFixed(1)}M`;
    if (v >= 1000)    return `USD ${(v/1000).toFixed(0)}K`;
    return `USD ${v}`;
  }

  // Price range
  if (priceMinEl && priceMaxEl) {
    function syncPrice() {
      let min = +priceMinEl.value;
      let max = +priceMaxEl.value;
      if (min > max - 5000) { min = max - 5000; priceMinEl.value = min; }
      state.priceMin = min;
      state.priceMax = max;
      updateRangeFill(priceMinEl, priceMaxEl, priceFill, 0, 900000);
      priceDisplay.textContent = min === 0 && max === 900000
        ? 'Cualquier precio'
        : `${formatUSD(min)} — ${formatUSD(max)}`;
      state.page = 1;
      render();
    }
    priceMinEl.addEventListener('input', syncPrice);
    priceMaxEl.addEventListener('input', syncPrice);
    updateRangeFill(priceMinEl, priceMaxEl, priceFill, 0, 900000);
  }

  // Year range
  if (yearMinEl && yearMaxEl) {
    function syncYear() {
      let min = +yearMinEl.value;
      let max = +yearMaxEl.value;
      if (min > max - 1) { min = max - 1; yearMinEl.value = min; }
      state.yearMin = min;
      state.yearMax = max;
      const currentYear = new Date().getFullYear();
      updateRangeFill(yearMinEl, yearMaxEl, yearFill, 1970, currentYear);
      yearDisplay.textContent = min === 1970 && max === currentYear
        ? 'Cualquier año'
        : `${min} — ${max}`;
      state.page = 1;
      render();
    }
    yearMinEl.addEventListener('input', syncYear);
    yearMaxEl.addEventListener('input', syncYear);
    updateRangeFill(yearMinEl, yearMaxEl, yearFill, 1970, new Date().getFullYear());
  }

  // KM max
  if (kmMaxEl) {
    function syncKm() {
      state.kmMax = +kmMaxEl.value;
      updateSingleFill(kmMaxEl, kmFill, 0, 100000);
      kmDisplay.textContent = state.kmMax >= 100000
        ? 'Sin límite'
        : `Hasta ${state.kmMax.toLocaleString('en-US')} km`;
      state.page = 1;
      render();
    }
    kmMaxEl.addEventListener('input', syncKm);
    updateSingleFill(kmMaxEl, kmFill, 0, 100000);
  }

  // ── FILTER ────────────────────────────────────────────────────────────
  function applyFilters(cars) {
    return cars.filter(a => {
      // Search
      if (state.search) {
        const q = state.search.toLowerCase();
        const hay = `${a.marca} ${a.modelo} ${a.año} ${a.color}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      // Category
      if (state.category !== 'all' && a.categoria !== state.category) return false;
      // Brand
      if (state.marcas.length && !state.marcas.includes(a.marca)) return false;
      // Price
      if (a.precio < state.priceMin || a.precio > state.priceMax) return false;
      // Year
      if (a.año < state.yearMin || a.año > state.yearMax) return false;
      // KM
      if (state.kmMax < 100000 && a.km > state.kmMax) return false;
      // Fuel
      if (state.fuel.length && !state.fuel.includes(a.combustible)) return false;
      // Transmission
      if (state.trans.length && !state.trans.includes(a.transmision)) return false;
      return true;
    });
  }

  // ── SORT ──────────────────────────────────────────────────────────────
  function applySort(cars) {
    const sorted = [...cars];
    switch (state.sort) {
      case 'price-asc':  sorted.sort((a, b) => a.precio - b.precio); break;
      case 'price-desc': sorted.sort((a, b) => b.precio - a.precio); break;
      case 'year-desc':  sorted.sort((a, b) => b.año - a.año);       break;
      case 'year-asc':   sorted.sort((a, b) => a.año - b.año);       break;
      case 'km-asc':     sorted.sort((a, b) => a.km - b.km);         break;
    }
    return sorted;
  }

  // ── BUILD CARD ─────────────────────────────────────────────────────────
  function buildCard(auto, delay = 0) {
    const badge = auto.disponible
      ? `<span class="badge badge-gold">${auto.categoria === 'clasico' ? 'CLÁSICO' : 'DISPONIBLE'}</span>`
      : `<span class="badge badge-sold">VENDIDO</span>`;

    const isList = state.view === 'list';
    const cardClass = `car-card${isList ? ' car-card--list' : ''}`;

    return `
<article class="${cardClass}" style="animation-delay:${delay}s" data-id="${auto.id}" tabindex="0" role="article">
  <div class="car-card__image">
    <img src="${auto.imagenes[0]}" alt="${auto.marca} ${auto.modelo} ${auto.año}" class="car-card__img" loading="lazy"/>
    <div class="car-card__badges">${badge}</div>
    <div class="car-card__hover-overlay">
      <a href="/auto-detalle.html?id=${auto.id}" class="car-card__view-btn">Ver Detalles</a>
    </div>
  </div>
  <div class="car-card__body">
    <div class="car-card__brand-row">
      <span class="brand-dot"></span>
      <span class="car-card__brand">${auto.marca}</span>
      ${auto.carfax ? '<span class="badge badge-muted" style="font-size:0.55rem;padding:2px 7px;margin-left:auto">CARFAX</span>' : ''}
    </div>
    <h3 class="car-card__name">${auto.modelo} ${auto.año}</h3>
    <div class="car-card__specs">
      <div class="spec-pill">
        <span class="spec-pill__icon">⚡</span><span>${auto.hp} HP</span>
      </div>
      <div class="spec-pill">
        <span class="spec-pill__icon">⚙</span><span>${auto.transmision}</span>
      </div>
      <div class="spec-pill">
        <span class="spec-pill__icon">◎</span><span>${formatKm(auto.km)}</span>
      </div>
    </div>
    <div class="car-card__footer">
      <span class="car-card__price">${formatPrecio(auto.precio)}</span>
      <a href="/auto-detalle.html?id=${auto.id}" class="car-card__cta-link">Ver más →</a>
    </div>
  </div>
</article>`;
  }

  // ── PAGINATION ─────────────────────────────────────────────────────────
  function buildPagination(total) {
    if (!pagination) return;
    const totalPages = Math.ceil(total / state.perPage);
    if (totalPages <= 1) { pagination.innerHTML = ''; return; }

    let html = '';
    const cur = state.page;

    html += `<button class="page-btn" ${cur===1?'disabled':''} data-page="${cur-1}" aria-label="Página anterior">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
    </button>`;

    for (let i = 1; i <= totalPages; i++) {
      if (totalPages > 7 && (i > 2 && i < cur - 1)) { html += `<span class="page-btn" style="pointer-events:none;border:none">…</span>`; i = cur - 1; continue; }
      if (totalPages > 7 && (i > cur + 1 && i < totalPages - 1)) { html += `<span class="page-btn" style="pointer-events:none;border:none">…</span>`; i = totalPages - 1; continue; }
      html += `<button class="page-btn ${i === cur ? 'page-btn--active' : ''}" data-page="${i}" aria-label="Ir a página ${i}" aria-current="${i===cur?'page':'false'}">${i}</button>`;
    }

    html += `<button class="page-btn" ${cur===totalPages?'disabled':''} data-page="${cur+1}" aria-label="Página siguiente">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
    </button>`;

    pagination.innerHTML = html;
    pagination.querySelectorAll('.page-btn[data-page]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        state.page = +btn.dataset.page;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  // ── ACTIVE FILTER CHIPS ────────────────────────────────────────────────
  function updateActiveFilters() {
    if (!activeFilters) return;
    const chips = [];

    if (state.category !== 'all') {
      const labels = { supercar: 'Superautos', suv: 'SUVs', sedan: 'Sedanes', clasico: 'Clásicos' };
      chips.push({ label: labels[state.category] || state.category, action: () => { state.category = 'all'; catChips.forEach(c => c.classList.toggle('filter-chip--active', c.dataset.cat === 'all')); } });
    }
    state.marcas.forEach(m => {
      chips.push({ label: m, action: () => {
        state.marcas = state.marcas.filter(x => x !== m);
        const cb = marcaContainer && marcaContainer.querySelector(`.filter-check[value="${m}"]`);
        if (cb) cb.checked = false;
      }});
    });
    if (state.priceMin > 0 || state.priceMax < 900000) {
      chips.push({ label: `${formatUSD(state.priceMin)}–${formatUSD(state.priceMax)}`, action: () => {
        state.priceMin = 0; state.priceMax = 900000;
        if (priceMinEl) priceMinEl.value = 0;
        if (priceMaxEl) priceMaxEl.value = 900000;
        updateRangeFill(priceMinEl, priceMaxEl, priceFill, 0, 900000);
        if (priceDisplay) priceDisplay.textContent = 'Cualquier precio';
      }});
    }
    const currentYear = new Date().getFullYear();
    if (state.yearMin > 1970 || state.yearMax < currentYear) {
      chips.push({ label: `${state.yearMin}–${state.yearMax}`, action: () => {
        state.yearMin = 1970; state.yearMax = currentYear;
        if (yearMinEl) yearMinEl.value = 1970;
        if (yearMaxEl) yearMaxEl.value = currentYear;
        updateRangeFill(yearMinEl, yearMaxEl, yearFill, 1970, currentYear);
        if (yearDisplay) yearDisplay.textContent = 'Cualquier año';
      }});
    }
    if (state.kmMax < 100000) {
      chips.push({ label: `Hasta ${(state.kmMax/1000).toFixed(0)}K km`, action: () => {
        state.kmMax = 100000;
        if (kmMaxEl) kmMaxEl.value = 100000;
        updateSingleFill(kmMaxEl, kmFill, 0, 100000);
        if (kmDisplay) kmDisplay.textContent = 'Sin límite';
      }});
    }
    state.fuel.forEach(f => {
      chips.push({ label: f, action: () => {
        state.fuel = state.fuel.filter(x => x !== f);
        const cb = document.querySelector(`.filter-check[data-group="fuel"][value="${f}"]`);
        if (cb) cb.checked = false;
      }});
    });
    state.trans.forEach(t => {
      chips.push({ label: t, action: () => {
        state.trans = state.trans.filter(x => x !== t);
        const cb = document.querySelector(`.filter-check[data-group="trans"][value="${t}"]`);
        if (cb) cb.checked = false;
      }});
    });

    activeFilters.innerHTML = chips.map((chip, i) =>
      `<button class="active-filter-chip" data-idx="${i}">
        ${chip.label}
        <span class="active-filter-chip__remove" aria-label="Quitar filtro ${chip.label}">×</span>
      </button>`
    ).join('');

    activeFilters.querySelectorAll('.active-filter-chip').forEach((btn, i) => {
      btn.addEventListener('click', () => {
        chips[i].action();
        state.page = 1;
        render();
      });
    });
  }

  // ── MAIN RENDER ────────────────────────────────────────────────────────
  function render() {
    if (!resultsGrid || typeof AUTOS === 'undefined') return;

    const filtered = applyFilters(AUTOS);
    const sorted   = applySort(filtered);
    const total    = sorted.length;
    const start    = (state.page - 1) * state.perPage;
    const paginated= sorted.slice(start, start + state.perPage);

    // Update count
    if (resultsNum) resultsNum.textContent = total;

    // Grid vs list class
    resultsGrid.classList.toggle('results-grid--list', state.view === 'list');

    // Show/hide empty state
    if (emptyState) emptyState.hidden = total > 0;

    // Render cards
    if (total === 0) {
      resultsGrid.innerHTML = '';
    } else {
      resultsGrid.innerHTML = paginated.map((a, i) => buildCard(a, i * 0.05)).join('');
    }

    buildPagination(total);
    updateActiveFilters();

    // Update URL (no reload)
    const params = new URLSearchParams();
    if (state.category !== 'all') params.set('cat', state.category);
    if (state.search)             params.set('q', state.search);
    const qs = params.toString();
    window.history.replaceState({}, '', qs ? `?${qs}` : window.location.pathname);
  }

  // ── EVENT BINDINGS ─────────────────────────────────────────────────────

  // Search
  if (searchInput) {
    let debounce;
    searchInput.addEventListener('input', () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        state.search = searchInput.value.trim();
        state.page = 1;
        render();
      }, 280);
    });
  }

  // Category chips
  catChips.forEach(chip => {
    chip.addEventListener('click', () => {
      catChips.forEach(c => c.classList.remove('filter-chip--active'));
      chip.classList.add('filter-chip--active');
      state.category = chip.dataset.cat;
      state.page = 1;
      render();
    });
  });

  // Fuel & Transmission checkboxes
  document.querySelectorAll('.filter-check[data-group="fuel"]').forEach(cb => {
    cb.addEventListener('change', () => {
      state.fuel = [...document.querySelectorAll('.filter-check[data-group="fuel"]:checked')].map(c => c.value);
      state.page = 1;
      render();
    });
  });

  document.querySelectorAll('.filter-check[data-group="trans"]').forEach(cb => {
    cb.addEventListener('change', () => {
      state.trans = [...document.querySelectorAll('.filter-check[data-group="trans"]:checked')].map(c => c.value);
      state.page = 1;
      render();
    });
  });

  // Sort
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      state.sort = sortSelect.value;
      state.page = 1;
      render();
    });
  }

  // View toggle
  if (viewGrid) viewGrid.addEventListener('click', () => {
    state.view = 'grid';
    viewGrid.classList.add('view-btn--active');  viewGrid.setAttribute('aria-pressed', 'true');
    viewList.classList.remove('view-btn--active'); viewList.setAttribute('aria-pressed', 'false');
    render();
  });
  if (viewList) viewList.addEventListener('click', () => {
    state.view = 'list';
    viewList.classList.add('view-btn--active');  viewList.setAttribute('aria-pressed', 'true');
    viewGrid.classList.remove('view-btn--active'); viewGrid.setAttribute('aria-pressed', 'false');
    render();
  });

  // Clear all
  function clearAll() {
    state.search = ''; state.category = 'all'; state.marcas = [];
    state.priceMin = 0; state.priceMax = 900000;
    const cy = new Date().getFullYear();
    state.yearMin = 1970; state.yearMax = cy;
    state.kmMax = 100000; state.fuel = []; state.trans = [];
    state.page = 1;

    if (searchInput) searchInput.value = '';
    catChips.forEach(c => c.classList.toggle('filter-chip--active', c.dataset.cat === 'all'));
    document.querySelectorAll('.filter-check').forEach(c => c.checked = false);
    if (marcaContainer) marcaContainer.querySelectorAll('.filter-check').forEach(c => c.checked = false);
    if (priceMinEl) priceMinEl.value = 0;
    if (priceMaxEl) priceMaxEl.value = 900000;
    if (yearMinEl)  yearMinEl.value  = 1970;
    if (yearMaxEl)  yearMaxEl.value  = cy;
    if (kmMaxEl)    kmMaxEl.value    = 100000;
    if (priceFill)  updateRangeFill(priceMinEl, priceMaxEl, priceFill, 0, 900000);
    if (yearFill)   updateRangeFill(yearMinEl,  yearMaxEl,  yearFill,  1970, cy);
    if (kmFill)     updateSingleFill(kmMaxEl, kmFill, 0, 100000);
    if (priceDisplay) priceDisplay.textContent = 'Cualquier precio';
    if (yearDisplay)  yearDisplay.textContent  = 'Cualquier año';
    if (kmDisplay)    kmDisplay.textContent    = 'Sin límite';
    render();
  }

  if (clearAllBtn)   clearAllBtn.addEventListener('click', clearAll);
  if (emptyClearBtn) emptyClearBtn.addEventListener('click', clearAll);

  // Mobile sidebar
  if (toggleSidebar && sidebar) {
    toggleSidebar.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('is-open');
      toggleSidebar.setAttribute('aria-expanded', isOpen);
    });
  }
  if (applyMobile && sidebar) {
    applyMobile.addEventListener('click', () => sidebar.classList.remove('is-open'));
  }

  // ── INIT ───────────────────────────────────────────────────────────────
  buildBrandCheckboxes();
  readURLParams();
  render();

});
