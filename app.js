const specialties = [
  {
    id: 'medicina-interna',
    name: 'Medicina interna',
    image: 'assets/esp-medint.jpg',
    imageAlt: 'Imagen ilustrativa de demostración: consulta de medicina interna',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`,
    description: 'Se encarga de la prevención, diagnóstico y tratamiento de enfermedades en adultos, considerando al paciente de manera integral.',
    slogan: 'Cuida tu salud hoy, para un mejor mañana.',
    badgeUrl: 'assets/distintivos/medicina-interna.pdf',
  },
  {
    id: 'medicina-general',
    name: 'Medicina general',
    image: 'assets/esp-medgen.jpg',
    imageAlt: 'Imagen ilustrativa de demostración: médico general en consulta',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    description: 'Es la atención médica integral para toda la familia. Previene, diagnostica y trata enfermedades comunes, mejorando tu bienestar y calidad de vida.',
    slogan: 'Tu salud, en manos de expertos.',
    badgeUrl: 'assets/distintivos/medicina-general.pdf',
  },
  {
    id: 'ginecologia',
    name: 'Ginecología',
    image: 'assets/esp-gineco.jpg',
    imageAlt: 'Imagen ilustrativa de demostración: control prenatal y salud femenina',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="M19 12H5"/><path d="M12 5a7 7 0 0 1 7 7"/><path d="M5 12a7 7 0 0 1 7-7"/></svg>`,
    description: 'Se encarga de la salud reproductiva de la mujer, la prevención, diagnóstico y tratamiento de enfermedades del sistema genital femenino, además del cuidado durante el embarazo y la planificación familiar.',
    slogan: 'Tu bienestar femenino, en manos de especialistas.',
    badgeUrl: 'assets/distintivos/ginecologia.pdf',
  },
  {
    id: 'pediatria',
    name: 'Pediatría',
    image: 'assets/esp-pediatria.jpg',
    imageAlt: 'Imagen ilustrativa de demostración: cuidado pediátrico temprano',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M12 12v8"/><path d="M8 18h8"/><path d="M8 22h8"/></svg>`,
    description: 'Se encarga del cuidado integral de los niños y adolescentes, desde su nacimiento hasta la adolescencia, promoviendo su crecimiento, desarrollo y bienestar.',
    slogan: 'Porque su salud también es nuestro compromiso.',
    badgeUrl: 'assets/distintivos/pediatria.pdf',
  },
  {
    id: 'dermatologia',
    name: 'Dermatología',
    image: 'assets/esp-derma.jpg',
    imageAlt: 'Imagen ilustrativa de demostración: cuidado dermatológico de la piel',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2v4"/><path d="M12 18v4"/><path d="M2 12h4"/><path d="M18 12h4"/><circle cx="12" cy="12" r="3"/></svg>`,
    description: 'Se encarga del cuidado de la piel, el cabello y las uñas, previniendo, diagnosticando y tratando enfermedades como acné, dermatitis, manchas, alopecia y otras afecciones dermatológicas.',
    slogan: 'Tu piel también merece atención especializada.',
    badgeUrl: 'assets/distintivos/dermatologia.pdf',
  },
  {
    id: 'psicologia',
    name: 'Psicología',
    image: 'assets/esp-psico.jpg',
    imageAlt: 'Imagen ilustrativa de demostración: bienestar emocional y calma',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 8v8"/><path d="M8 12h8"/><path d="M12 16v-4"/></svg>`,
    description: 'Brindamos acompañamiento profesional para fortalecer tu bienestar emocional, mejorar tus relaciones y afrontar eventos de la vida con herramientas que te ayuden a vivir mejor.',
    slogan: 'Tu salud mental también es nuestra prioridad.',
    badgeUrl: 'assets/distintivos/psicologia.pdf',
  },
  {
    id: 'laboratorio-clinico',
    name: 'Laboratorio clínico',
    image: 'assets/esp-lab.jpg',
    imageAlt: 'Imagen ilustrativa de demostración: equipos de laboratorio clínico',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3v18"/><path d="M15 3v18"/><path d="M4 8h16"/><path d="M4 16h16"/></svg>`,
    description: 'Realizamos exámenes de laboratorio con tecnología avanzada y personal especializado, para brindar resultados confiables que apoyen un diagnóstico oportuno y un mejor cuidado de tu salud.',
    slogan: 'Resultados precisos, confiables y a tiempo.',
  },
  {
    id: 'imagenologia',
    name: 'Imagenología',
    image: 'assets/esp-radio.jpg',
    imageAlt: 'Imagen ilustrativa de demostración: equipo de diagnóstico por imágenes',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="2"/></svg>`,
    description: 'Realizamos ecografías de manera segura y confiable, con equipos de última tecnología, para un diagnóstico oportuno y un mejor cuidado de tu salud.',
    slogan: 'Imágenes claras, resultados confiables.',
    badgeUrl: 'assets/distintivos/imagenologia.pdf',
  },
  {
    id: 'otorrinolaringologia',
    name: 'Otorrinolaringología',
    image: 'assets/esp-orl.jpg',
    imageAlt: 'Imagen ilustrativa de demostración: valoración de oído, nariz y garganta',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 12h6"/><path d="M9 10h6"/></svg>`,
    description: 'Atendemos y tratamos las afecciones del oído, nariz, garganta y vías respiratorias superiores, con un enfoque profesional y humano.',
    slogan: 'Diagnóstico preciso y tratamiento oportuno.',
    badgeUrl: 'assets/distintivos/otorrinolaringologia.pdf',
  },
  {
    id: 'psiquiatria',
    name: 'Psiquiatría',
    image: 'assets/esp-psiquia.jpg',
    imageAlt: 'Imagen ilustrativa de demostración: salud mental y acompañamiento',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/><path d="M12 12h.01"/><path d="M12 16h.01"/></svg>`,
    description: 'Brindamos acompañamiento profesional para el manejo de la salud mental, con un enfoque integral, humano y cercano, orientado a mejorar tu bienestar emocional y calidad de vida.',
    slogan: 'Atención profesional, segura y confidencial.',
    badgeUrl: 'assets/distintivos/psiquiatria.pdf',
  },
  {
    id: 'gastroenterologia',
    name: 'Gastroenterología',
    image: 'assets/esp-gastro.jpg',
    imageAlt: 'Imagen ilustrativa de demostración: tecnología para procedimientos especializados',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 12h6"/></svg>`,
    description: 'Atención especializada para prevenir, evaluar y tratar enfermedades del sistema digestivo, como el estómago, los intestinos, el hígado, la vesícula y el páncreas.',
    slogan: 'Evaluación, diagnóstico y tratamiento oportuno, para tu bienestar.',
    badgeUrl: 'assets/distintivos/gastroenterologia.pdf',
  },
  {
    id: 'gastroenterologia-pediatrica',
    name: 'Gastroenterología pediátrica',
    image: 'assets/esp-gastroped.jpg',
    imageAlt: 'Imagen ilustrativa de demostración: atención digestiva infantil',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M12 12v8"/><path d="M8 18h8"/></svg>`,
    description: 'Atención especializada para prevenir, evaluar y tratar enfermedades del sistema digestivo en niños y adolescentes, como el estómago, intestinos, hígado y vías biliares.',
    slogan: 'Atención profesional, segura y confiable.',
  },
];

const differentials = [
  {
    id: 'oportunidad',
    title: 'Oportunidad',
    description: 'Agenda disponible inmediata en consulta especializada y ayudas diagnósticas.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  },
  {
    id: 'calidad',
    title: 'Calidad',
    description: 'Equipo médico experto y atención humanizada.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>`,
  },
  {
    id: 'capacidad',
    title: 'Capacidad',
    description: 'Capacidad para apoyar brigadas y jornadas de salud en Antioquia.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
  },
  {
    id: 'cumplimiento',
    title: 'Cumplimiento',
    description: '100% habilitados, REPS al día y procesos auditables.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  },
];

function getSpecialtyWhatsAppUrl(specialtyName) {
  const message = `Hola, quiero solicitar una cita de ${specialtyName}.`;
  return `https://wa.me/573104330746?text=${encodeURIComponent(message)}`;
}

function renderSpecialties() {
  const grid = document.getElementById('specialtiesGrid');
  if (!grid) return;

  grid.innerHTML = specialties.map((specialty, index) => `
    <article class="specialty-card reveal" role="listitem" data-specialty="${specialty.id}" ${index % 3 === 1 ? 'data-reveal-delay="100"' : index % 3 === 2 ? 'data-reveal-delay="200"' : ''}>
      <figure class="specialty-photo">
        <img src="${specialty.image}" alt="${specialty.imageAlt}" width="640" height="360" loading="lazy" onerror="this.closest('.specialty-photo').style.display='none'">
        <figcaption class="img-note">Imagen ilustrativa</figcaption>
      </figure>
      <button class="specialty-header" aria-expanded="false" aria-controls="${specialty.id}-description" id="${specialty.id}-trigger">
        <div class="specialty-icon">${specialty.icon}</div>
        <div class="specialty-title-wrapper">
          <h3 class="specialty-title">${specialty.name}</h3>
          <span class="specialty-hint">Toca para conocer más</span>
        </div>
        <svg class="specialty-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      <div id="${specialty.id}-description" class="specialty-description" role="region" aria-label="Descripción de ${specialty.name}" hidden>
        <p>${specialty.description}</p>
        <div class="specialty-callout" aria-label="Destacado"><strong>${specialty.slogan}</strong></div>
      </div>
      <div class="specialty-actions">
        <a href="${getSpecialtyWhatsAppUrl(specialty.name)}" class="specialty-cta" target="_blank" rel="noopener noreferrer" aria-label="Agendar cita de ${specialty.name} por WhatsApp">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          Agendar cita
        </a>
        ${specialty.badgeUrl ? `<a href="${specialty.badgeUrl}" class="specialty-badge-link" target="_blank" rel="noopener noreferrer" aria-label="Ver distintivo de habilitación de ${specialty.name}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
          <span>Ver distintivo</span>
        </a>` : '<span class="specialty-badge-soon" aria-hidden="true">Habilitación próximamente</span>'}
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.specialty-header').forEach(btn => {
    btn.addEventListener('click', () => toggleSpecialty(btn));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleSpecialty(btn);
      }
    });
  });
}

function toggleSpecialty(header) {
  const card = header.closest('.specialty-card');
  const isExpanded = card.classList.toggle('expanded');
  header.setAttribute('aria-expanded', isExpanded);
  const description = card.querySelector('.specialty-description');
  description.hidden = !isExpanded;
}

function renderDifferentials() {
  const grid = document.getElementById('differentialsGrid');
  if (!grid) return;

  grid.innerHTML = differentials.map((item, index) => `
    <article class="differential-card reveal" role="listitem" ${index === 1 ? 'data-reveal-delay="100"' : index === 2 ? 'data-reveal-delay="150"' : index === 3 ? 'data-reveal-delay="200"' : ''}>
      <div class="differential-icon-wrapper">${item.icon}</div>
      <h3 class="differential-title">${item.title}</h3>
      <p class="differential-description">${item.description}</p>
    </article>
  `).join('');
}

function initNavbar() {
  const header = document.querySelector('.header');
  const menuButton = document.getElementById('menuButton');
  const navList = document.getElementById('navList');

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });

  const nav = document.getElementById('mainNavigation');

  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  navList.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menú');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menú');
      menuButton.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !navList.contains(e.target) && !menuButton.contains(e.target)) {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menú');
    }
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });
}

function initScrollAnimations() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.getAttribute('data-reveal-delay') || '0', 10);
        if (delay > 0) {
          entry.target.style.transitionDelay = delay + 'ms';
        }
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function init() {
  renderSpecialties();
  renderDifferentials();
  initNavbar();
  initSmoothScroll();
  initScrollAnimations();
  initHighlights();
  initMapEmbed();
  setCurrentYear();
}

function initMapEmbed() {
  const map = document.querySelector('.map-embed');
  const iframe = map?.querySelector('iframe[data-src]');
  if (!map || !iframe) return;

  const loadMap = () => {
    const mapUrl = iframe.dataset.src;
    if (!mapUrl) return;

    iframe.loading = 'eager';
    iframe.src = mapUrl;
    delete iframe.dataset.src;
  };

  if (!('IntersectionObserver' in window)) {
    loadMap();
    return;
  }

  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      loadMap();
      observer.disconnect();
    }
  }, { rootMargin: '1000px 0px' });

  observer.observe(map);
}

function setCurrentYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }
}

function initHighlights() {
  const highlights = document.querySelectorAll('.highlight');
  if (!highlights.length) return;

  highlights.forEach(highlight => {
    const descId = highlight.getAttribute('aria-controls');
    const desc = descId ? document.getElementById(descId) : null;
    if (desc) {
      desc.setAttribute('aria-hidden', 'true');
      desc.addEventListener('click', (e) => e.stopPropagation());
    }

    const toggle = () => {
      const selection = window.getSelection ? window.getSelection().toString() : '';
      if (selection.length > 0) return;

      const expanded = highlight.getAttribute('aria-expanded') === 'true';
      const nextExpanded = String(!expanded);
      highlight.setAttribute('aria-expanded', nextExpanded);
      if (desc) {
        desc.setAttribute('aria-hidden', nextExpanded === 'false' ? 'true' : 'false');
      }
    };

    highlight.addEventListener('click', toggle);
    highlight.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });

  equalizeHighlightHeights();

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(equalizeHighlightHeights, 150);
  });
}

function equalizeHighlightHeights() {
  const highlights = document.querySelectorAll('.highlight');
  if (!highlights.length) return;

  const anyExpanded = Array.from(highlights).some(h => h.getAttribute('aria-expanded') === 'true');
  if (anyExpanded) return;

  highlights.forEach(h => { h.style.minHeight = ''; });

  let maxHeight = 0;
  highlights.forEach(h => {
    maxHeight = Math.max(maxHeight, h.getBoundingClientRect().height);
  });

  if (maxHeight > 0) {
    highlights.forEach(h => { h.style.minHeight = maxHeight + 'px'; });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
