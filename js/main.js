(() => {
  'use strict';
  const EN = document.documentElement.lang === 'en';

  // Mobile nav toggle
  const menuBtn = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      if (open) mainNav.querySelector('a').focus();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !mainNav.classList.contains('open')) return;
      mainNav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.focus();
    });
    mainNav.addEventListener('click', (e) => {
      if (!e.target.closest('a')) return;
      mainNav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  }

  // Native WhatsApp launcher form
  const waForm = document.getElementById('wa-contact-form');
  if (waForm) {
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (waForm.querySelector('#f-name')?.value || '').trim();
      const service = (waForm.querySelector('#f-service')?.value || '').trim();
      const note = (waForm.querySelector('#f-note')?.value || '').trim();
      const isRemote = waForm.dataset.audience === 'remote';
      const msg = EN ? [
            `Hi Alejandro, I'm ${name || (isRemote ? 'writing from a company' : 'a business owner in Santo Domingo')}.`,
            service ? `I'm interested in: ${service}.` : '',
            note ? `Details: ${note}` : ''
          ].filter(Boolean).join(' ') : [
            `Hola Alejandro, soy ${name || (isRemote ? 'contacto de una empresa' : 'dueño de un negocio en Santo Domingo')}.`,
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
      btn.textContent = EN ? 'Copied' : 'Copiado';
      btn.classList.add('is-copied');
      window.setTimeout(() => {
        btn.textContent = EN ? 'Copy' : 'Copiar';
        btn.classList.remove('is-copied');
      }, 1800);
    });
  });

  // Audience pill switcher on /contacto/
  const segBtns = document.querySelectorAll('.cx-seg-btn');
  if (segBtns.length) {
    const presets = EN ? {
      local: {
        prompt: 'Tell me about your business and what you need to improve. WhatsApp opens with your message ready.',
        nameLabel: 'Name or business',
        namePh: 'E.g. North Dental Clinic',
        serviceLabel: 'How can I help?',
        options: ['A website for my business', 'Improve my Google Maps profile', 'SEO service', 'Website + Google Maps'],
        noteLabel: 'Link or short note (optional)',
        notePh: 'Your city, a link (website, Google Maps or Instagram) and your main goal.',
        showLinks: false
      },
      remote: {
        prompt: 'Tell me about the project or technical review you need.',
        nameLabel: 'Your name and company',
        namePh: 'E.g. Laura Perez, North Agency',
        serviceLabel: 'What does your company need?',
        options: ['Website in WordPress or custom code', 'Technical SEO audit', 'Project together with an agency'],
        noteLabel: 'Link or short note (optional)',
        notePh: 'A link to your website and what you want to improve.',
        showLinks: true
      }
    } : {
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
        prompt: 'Compártame el proyecto o la revisión técnica que necesita.',
        nameLabel: 'Su nombre y empresa',
        namePh: 'Ej. Laura Pérez, Agencia Norte',
        serviceLabel: '¿Qué necesita su empresa?',
        options: [
          'Página web en WordPress o código a medida',
          'Auditoría técnica de SEO',
          'Proyecto junto a una agencia'
        ],
        noteLabel: 'Enlace o contexto breve (opcional)',
        notePh: 'Enlace a su sitio web y qué quiere mejorar. Atiendo en español e inglés.',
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

  // Entrances for charts and the proposal sheet
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
      const el = e.target;
      const lamps = el.querySelector('.rs-lamps');
      if (!e.isIntersecting) {
        if (el.dataset.in) return;
        el.dataset.in = 'waiting';
        el.classList.add('wait');
        if (lamps) setLamps('start');
        return;
      }
      if (lamps && el.dataset.in) setTimeout(() => setLamps('end'), 700);
      el.classList.remove('wait');
      seen.unobserve(el);
    }), { threshold: 0.2 });
    document.querySelectorAll('[data-in]').forEach((el) => seen.observe(el));

    // Google Maps page: the reason being read drives the map
    const map = document.querySelector('.mp');
    if (map) {
      const reasons = [...document.querySelectorAll('.mp-list li')];
      const reading = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        map.dataset.step = e.target.dataset.s;
        reasons.forEach((li) => li.classList.toggle('on', li === e.target));
      }), { rootMargin: window.innerWidth > 960 ? '-45% 0px -54% 0px' : '-66% 0px -33% 0px' });
      reasons.forEach((li) => reading.observe(li));
    }
  }

  // SEO page: 100 pages, before and after
  function setLamps(state) {
    document.querySelector('.rs-lamps').dataset.state = state;
    document.querySelectorAll('[data-lamps]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lamps === state)));
  }
  document.querySelectorAll('[data-lamps]').forEach((b) => b.addEventListener('click', () => setLamps(b.dataset.lamps)));

  // Before and after slider
  document.querySelectorAll('.ba input').forEach((r) => {
    const cut = () => r.parentElement.style.setProperty('--cut', `${r.value}%`);
    r.addEventListener('input', cut);
    addEventListener('pageshow', cut);
  });

  // Quote builder: the answers travel in the WhatsApp message
  const quote = document.querySelector('.cf');
  if (quote) {
    const link = quote.querySelector('.btn');
    const base = link.href;
    const update = () => { link.href = base + encodeURIComponent(' ' + [...quote.querySelectorAll('input:checked')].map((i) => i.value).join(' ')); };
    quote.addEventListener('change', update);
    // Also after Back, when the browser restores the answers by itself
    addEventListener('pageshow', update);
  }
})();
