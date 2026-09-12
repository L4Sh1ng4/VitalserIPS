const specialties = [
  {
    id: 'radiologia',
    name: 'Radiología',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="2"/></svg>`,
    services: [
      { id: 'ecografias', name: 'Ecografías' },
    ],
  },
  {
    id: 'medicina-interna',
    name: 'Medicina interna',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`,
    services: [
      { id: 'consulta-medicina-interna', name: 'Consulta de medicina interna' },
    ],
  },
  {
    id: 'gastroenterologia',
    name: 'Gastroenterología',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 12h6"/></svg>`,
    services: [
      { id: 'manometria-anorrectal', name: 'Manometría anorrectal de alta resolución' },
      { id: 'manometria-esofagica', name: 'Manometría esofágica de alta resolución' },
      { id: 'video-capsula', name: 'Video cápsula endoscópica' },
      { id: 'colonoscopia-total', name: 'Colonoscopia total' },
      { id: 'colonoscopia-biopsia', name: 'Colonoscopia total con o sin biopsia' },
      { id: 'egd-biopsia', name: 'Esofagogastroduodenal con o sin biopsia' },
      { id: 'rectosigmoidoscopia', name: 'Rectosigmoidoscopia' },
      { id: 'consulta-gastro-adulto-primera', name: 'Consulta de gastroenterología adulto primera vez' },
      { id: 'consulta-gastro-adulto-control', name: 'Consulta de gastroenterología de control' },
      { id: 'consulta-gastro-pediatrica-primera', name: 'Consulta de gastroenterología pediátrica primera vez' },
      { id: 'consulta-gastro-pediatrica-control', name: 'Consulta de gastroenterología pediátrica de control' },
      { id: 'phmetria', name: 'PH-metría esofágica de 24 horas' },
    ],
  },
  {
    id: 'pediatria',
    name: 'Pediatría',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M12 12v8"/><path d="M8 18h8"/><path d="M8 22h8"/></svg>`,
    services: [
      { id: 'gastro-pediatria', name: 'Gastro pediatría' },
    ],
  },
  {
    id: 'dermatologia',
    name: 'Dermatología',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2v4"/><path d="M12 18v4"/><path d="M2 12h4"/><path d="M18 12h4"/><circle cx="12" cy="12" r="3"/></svg>`,
    services: [
      { id: 'consulta-dermatologica', name: 'Consulta dermatológica' },
      { id: 'procedimientos-dermatologicos', name: 'Procedimientos dermatológicos' },
    ],
  },
  {
    id: 'ginecologia',
    name: 'Ginecología',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="M19 12H5"/><path d="M12 5a7 7 0 0 1 7 7"/><path d="M5 12a7 7 0 0 1 7-7"/></svg>`,
    services: [
      { id: 'fetoplacentario', name: 'Fetoplacentario' },
      { id: 'consulta-ginecologica', name: 'Consulta ginecológica' },
      { id: 'ecografia-detalle', name: 'Ecografía de detalle anatómico' },
      { id: 'ecografia-translucencia', name: 'Ecografía de translucencia nucal' },
      { id: 'ecografia-transvaginal', name: 'Ecografía transvaginal obstétrica' },
      { id: 'ecografia-transabdominal', name: 'Ecografía obstétrica transabdominal' },
    ],
  },
  {
    id: 'anestesiologia',
    name: 'Anestesiología',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/><path d="M12 8v8"/></svg>`,
    services: [
      { id: 'cuidados-paliativos', name: 'Cuidados paliativos' },
      { id: 'medicina-dolor', name: 'Medicina del dolor' },
    ],
  },
  {
    id: 'psicologia',
    name: 'Psicología',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 8v8"/><path d="M8 12h8"/><path d="M12 16v-4"/></svg>`,
    services: [
      { id: 'consulta-psicologia', name: 'Consulta' },
    ],
  },
  {
    id: 'psiquiatria',
    name: 'Psiquiatría',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/><path d="M12 12h.01"/><path d="M12 16h.01"/></svg>`,
    services: [
      { id: 'consulta-psiquiatria', name: 'Consulta' },
    ],
  },
  {
    id: 'otorrinolaringologia',
    name: 'Otorrinolaringología',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 12h6"/><path d="M9 10h6"/></svg>`,
    services: [
      { id: 'consulta-orl', name: 'Consulta' },
      { id: 'procedimientos-basicos', name: 'Procedimientos básicos' },
    ],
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

function renderSpecialties() {
  const grid = document.getElementById('specialtiesGrid');
  if (!grid) return;

  grid.innerHTML = specialties.map(specialty => `
    <article class="specialty-card" role="listitem" data-specialty="${specialty.id}">
      <button class="specialty-header" aria-expanded="false" aria-controls="${specialty.id}-services" id="${specialty.id}-trigger">
        <div class="specialty-icon">${specialty.icon}</div>
        <div class="specialty-title-wrapper">
          <h3 class="specialty-title">${specialty.name}</h3>
          <span class="specialty-count">${specialty.services.length} servicio${specialty.services.length !== 1 ? 's' : ''}</span>
        </div>
        <svg class="specialty-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      <div id="${specialty.id}-services" class="specialty-services" role="region" aria-label="Servicios de ${specialty.name}" hidden>
        <ul>
          ${specialty.services.map(service => `
            <li class="specialty-service-item">
              <span class="specialty-service-bullet" aria-hidden="true"></span>
              <span class="specialty-service-name">${service.name}</span>
            </li>
          `).join('')}
        </ul>
        <button class="view-all-btn" aria-label="Ver todos los servicios de ${specialty.name}">
          Ver todos los servicios
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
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

  grid.querySelectorAll('.view-all-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.specialty-card');
      const header = card.querySelector('.specialty-header');
      toggleSpecialty(header);
    });
  });
}

function toggleSpecialty(header) {
  const card = header.closest('.specialty-card');
  const isExpanded = card.classList.toggle('expanded');
  header.setAttribute('aria-expanded', isExpanded);
  const services = card.querySelector('.specialty-services');
  services.hidden = !isExpanded;
}

function renderServicesDetail() {
  const wrapper = document.getElementById('accordionWrapper');
  if (!wrapper) return;

  wrapper.innerHTML = specialties.map(specialty => `
    <article class="accordion-item" data-specialty="${specialty.id}">
      <button class="accordion-header" aria-expanded="false" aria-controls="${specialty.id}-panel" id="${specialty.id}-trigger">
        <div class="accordion-icon">${specialty.icon}</div>
        <div class="accordion-title-wrapper">
          <h3 class="accordion-title">${specialty.name}</h3>
          <span class="accordion-count">${specialty.services.length} servicio${specialty.services.length !== 1 ? 's' : ''}</span>
        </div>
        <svg class="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      <div id="${specialty.id}-panel" class="accordion-panel" role="region" aria-labelledby="${specialty.id}-trigger" hidden>
        <div class="accordion-content">
          <ul class="services-list">
            ${specialty.services.map(service => `
              <li class="service-item">
                <span class="service-bullet" aria-hidden="true"></span>
                <span class="service-name">${service.name}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      </div>
    </article>
  `).join('');

  wrapper.querySelectorAll('.accordion-header').forEach(btn => {
    btn.addEventListener('click', () => toggleAccordion(btn));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleAccordion(btn);
      }
    });
  });
}

function toggleAccordion(header) {
  const item = header.closest('.accordion-item');
  const isExpanded = item.classList.toggle('expanded');
  header.setAttribute('aria-expanded', isExpanded);
  const panel = item.querySelector('.accordion-panel');
  panel.hidden = !isExpanded;
}

function renderDifferentials() {
  const grid = document.getElementById('differentialsGrid');
  if (!grid) return;

  grid.innerHTML = differentials.map(item => `
    <article class="differential-card" role="listitem">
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

  menuButton.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  navList.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navList.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menú');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navList.classList.contains('open')) {
      navList.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menú');
      menuButton.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (navList.classList.contains('open') && !navList.contains(e.target) && !menuButton.contains(e.target)) {
      navList.classList.remove('open');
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
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.specialty-card, .accordion-item, .differential-card, .highlight, .info-item').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });
  }
}

function init() {
  renderSpecialties();
  renderServicesDetail();
  renderDifferentials();
  initNavbar();
  initSmoothScroll();
  initScrollAnimations();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}