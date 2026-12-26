(() => {
  'use strict';

  // Mobile nav toggle
  const menuBtn = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // ES / EN switcher synced across pages
  const langBtns = document.querySelectorAll('.lang-btn');
  const applyLang = (lang) => {
    const safe = lang === 'en' ? 'en' : 'es';
    document.documentElement.lang = safe === 'en' ? 'en' : 'es-DO';
    document.querySelectorAll('[data-es][data-en]').forEach((el) => {
      const next = el.getAttribute(`data-${safe}`);
      if (next !== null) el.textContent = next;
    });
    document.querySelectorAll('[data-ph-es][data-ph-en]').forEach((el) => {
      const next = el.getAttribute(`data-ph-${safe}`);
      if (next !== null) el.setAttribute('placeholder', next);
    });
    langBtns.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.lang === safe)));
    try { localStorage.setItem('lampstand_lang', safe); } catch (_) {}
    document.dispatchEvent(new CustomEvent('lampstand:lang', { detail: { lang: safe } }));
  };
  if (langBtns.length) {
    let saved = 'es';
    try { saved = localStorage.getItem('lampstand_lang') || 'es'; } catch (_) {}
    applyLang(saved);
    langBtns.forEach((btn) => btn.addEventListener('click', () => applyLang(btn.dataset.lang)));
  }

  // Native WhatsApp launcher form
  const waForm = document.getElementById('wa-contact-form');
  if (waForm) {
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (waForm.querySelector('#f-name')?.value || '').trim();
      const service = (waForm.querySelector('#f-service')?.value || '').trim();
      const note = (waForm.querySelector('#f-note')?.value || '').trim();
      const isEn = document.documentElement.lang === 'en';
      const isRemote = waForm.dataset.audience === 'remote';
      const msg = isEn
        ? [
            `Hi Alejandro, I am contacting you from ${name || (isRemote ? 'a remote opportunity' : 'my business')}.`,
            service ? `I am interested in: ${service}.` : '',
            note ? `Details: ${note}` : ''
          ].filter(Boolean).join(' ')
        : [
            `Hola Alejandro, soy ${name || (isRemote ? 'contacto por una oportunidad remota' : 'dueño de un negocio en Santo Domingo')}.`,
            service ? `Me interesa: ${service}.` : '',
            note ? `Detalle: ${note}` : ''
          ].filter(Boolean).join(' ');
      window.open(`https://wa.me/18295517567?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });
  }

  // Copy-to-clipboard button on /contacto/
  document.querySelectorAll('.cx-copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
      } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = val;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      btn.textContent = 'Copiado';
      btn.classList.add('is-copied');
      window.setTimeout(() => {
        btn.textContent = 'Copiar';
        btn.classList.remove('is-copied');
      }, 1800);
    });
  });

  // Audience pill switcher on /contacto/
  const segBtns = document.querySelectorAll('.cx-seg-btn');
  if (segBtns.length) {
    const presets = {
      local: {
        prompt: 'Compártame su negocio y qué necesita mejorar. Abro WhatsApp con su mensaje listo.',
        nameLabel: 'Nombre o negocio',
        namePh: 'Ej. Clínica Dental Norte',
        serviceLabel: '¿En qué le puedo ayudar?',
        options: [
          'Una página web para mi negocio',
          'Mejorar mi perfil de Google Maps',
          'SEO y posicionamiento en Google',
          'Página web + Google Maps'
        ],
        noteLabel: 'Enlace o detalle breve (opcional)',
        notePh: 'Ciudad, enlace actual (web, Google Maps o Instagram) y su objetivo principal.',
        showLinks: false
      },
      remote: {
        prompt: 'Compártame el proyecto, vacante o auditoría técnica que tiene en mente.',
        nameLabel: 'Su nombre y empresa',
        namePh: 'Ej. Laura Pérez, Agencia Norte',
        serviceLabel: '¿Qué tipo de colaboración busca?',
        options: [
          'Posición remota en SEO / AEO / GEO',
          'Desarrollo web (WordPress / HTML / CSS / JS / Node)',
          'Auditoría técnica SEO o proyecto puntual',
          'Colaboración con agencia o equipo'
        ],
        noteLabel: 'Enlace o contexto breve (opcional)',
        notePh: 'Enlace a la vacante, sitio web o stack. Trabajo en español e inglés.',
        showLinks: true
      }
    };

    const form = document.getElementById('wa-contact-form');
    const promptEl = document.getElementById('cx-form-prompt');
    const lblName = document.getElementById('lbl-name');
    const inpName = document.getElementById('f-name');
    const lblService = document.getElementById('lbl-service');
    const selService = document.getElementById('f-service');
    const lblNote = document.getElementById('lbl-note');
    const inpNote = document.getElementById('f-note');
    const ctxLinks = document.getElementById('cx-context-links');

    segBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.audience === 'remote' ? 'remote' : 'local';
        const p = presets[mode];
        segBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        if (form) form.dataset.audience = mode;
        if (promptEl) promptEl.textContent = p.prompt;
        if (lblName) lblName.textContent = p.nameLabel;
        if (inpName) inpName.placeholder = p.namePh;
        if (lblService) lblService.textContent = p.serviceLabel;
        if (selService) {
          selService.innerHTML = p.options.map((o) => `<option value="${o}">${o}</option>`).join('');
        }
        if (lblNote) lblNote.textContent = p.noteLabel;
        if (inpNote) inpNote.placeholder = p.notePh;
        if (ctxLinks) ctxLinks.hidden = !p.showLinks;
      });
    });
  }
})();
