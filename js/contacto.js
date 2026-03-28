/* ============================================================
   MIAMI LUXURY MOTORS — js/contacto.js
   ============================================================ */
'use strict';
document.addEventListener('DOMContentLoaded', () => {

  // Populate vehicle select from data
  const vehiculoSelect = document.getElementById('cf-vehiculo-select');
  if (vehiculoSelect && typeof AUTOS !== 'undefined') {
    AUTOS.filter(a => a.disponible).forEach(a => {
      const opt = document.createElement('option');
      opt.value = a.id;
      opt.textContent = `${a.marca} ${a.modelo} ${a.año}`;
      vehiculoSelect.appendChild(opt);
    });
  }

  // Form validation & submission
  const form     = document.getElementById('contact-form');
  const success  = document.getElementById('form-success');
  const submitBtn= document.getElementById('contact-submit-btn');
  const submitLbl= document.getElementById('submit-label');

  if (!form) return;

  function validateField(input, errId, condition) {
    const errEl = document.getElementById(errId);
    const valid = condition(input.value.trim());
    errEl && (errEl.hidden = valid);
    input.classList.toggle('is-error', !valid);
    return valid;
  }

  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameEl   = document.getElementById('cf-name');
    const apellido = document.getElementById('cf-apellido');
    const emailEl  = document.getElementById('cf-email');
    const msgEl    = document.getElementById('cf-mensaje');

    const v1 = validateField(nameEl,   'err-name',    v => v.length >= 2);
    const v2 = validateField(apellido, 'err-apellido', v => v.length >= 2);
    const v3 = validateField(emailEl,  'err-email',    isEmail);
    const v4 = validateField(msgEl,    'err-mensaje',  v => v.length >= 10);

    if (!v1 || !v2 || !v3 || !v4) {
      // Scroll to first error
      const firstErr = form.querySelector('.is-error');
      if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Simulate sending
    submitBtn.classList.add('is-loading');
    submitLbl.textContent = 'Enviando...';

    await new Promise(res => setTimeout(res, 1800));

    form.hidden = true;
    success.hidden = false;

    if (window.showToast) showToast('✦ Consulta enviada correctamente');
  });

  // Live validation on blur
  document.getElementById('cf-name')?.addEventListener('blur',    e => validateField(e.target, 'err-name',    v => v.length >= 2));
  document.getElementById('cf-apellido')?.addEventListener('blur', e => validateField(e.target, 'err-apellido',v => v.length >= 2));
  document.getElementById('cf-email')?.addEventListener('blur',   e => validateField(e.target, 'err-email',   isEmail));
  document.getElementById('cf-mensaje')?.addEventListener('blur',  e => validateField(e.target, 'err-mensaje', v => v.length >= 10));

});
