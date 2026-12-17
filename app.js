function initSpecialties() {
  const grid = document.getElementById('specialtiesGrid');
  grid.addEventListener('click', event => {
    const card = event.target.closest('.specialty-card');
    if (!card || event.target.closest('a, button:not(.specialty-header)')) return;
    toggleSpecialty(card);
  });
}

function toggleSpecialty(card) {
  const header = card.querySelector('.specialty-header');
  const isExpanded = card.classList.toggle('expanded');
  header.setAttribute('aria-expanded', isExpanded);
  const description = card.querySelector('.specialty-description');
  description.hidden = !isExpanded;
}

function initNavbar() {
  const header = document.querySelector('.header');
  const menuButton = document.getElementById('menuButton');
  const navList = document.getElementById('navList');

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    if (document.documentElement.classList.contains('document-viewer-open')) return;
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
    if (e.key === 'Escape' && nav.classList.contains('open') && !document.querySelector('dialog[open]')) {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menú');
      menuButton.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !navList.contains(e.target) && !menuButton.contains(e.target) && !e.target.closest('dialog')) {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menú');
    }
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

function initMap() {
  const frame = document.getElementById('interactive-map');
  const source = frame.dataset.src;
  let observer;

  function loadMap() {
    observer?.disconnect();
    window.removeEventListener('load', loadMap);
    if (!frame.hasAttribute('src')) frame.src = source;
  }

  if (document.readyState === 'complete') {
    loadMap();
    return;
  }

  window.addEventListener('load', loadMap, { once: true });
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) loadMap();
    }, { rootMargin: '1200px 0px' });
    observer.observe(frame);
  }
}

function init() {
  initMap();
  document.documentElement.classList.add('js');
  initSpecialties();
  initNavbar();
  initDialogs();
  initScrollAnimations();
  initHighlights();
  setCurrentYear();
}

function initDialogs() {
  const appointment = document.getElementById('appointment-dialog');
  const form = document.getElementById('appointment-form');
  const consent = document.getElementById('appointment-consent');
  const error = document.getElementById('appointment-error');
  const viewer = document.getElementById('document-dialog');
  const title = document.getElementById('document-title');
  const body = document.getElementById('document-body');
  const download = document.getElementById('document-download');
  const legalTitles = {
    'informacion-legal': 'Información legal y términos de uso',
    'politica-datos': 'Política de Tratamiento de Datos Personales',
  };
  const page = document.documentElement;
  let appointmentTrigger;
  let documentTrigger;
  let pageScroll;
  let pressedBackdrop = false;

  function clearConsentError() {
    error.hidden = true;
    consent.removeAttribute('aria-invalid');
  }

  function lockPageScroll() {
    if (pageScroll) return;
    pageScroll = { left: window.scrollX, top: window.scrollY };
    page.style.setProperty('--document-scroll-offset', `-${pageScroll.top}px`);
    page.style.setProperty('--document-scrollbar-gutter', window.innerWidth > page.clientWidth ? 'stable' : 'auto');
    page.classList.add('document-viewer-open');
  }

  function unlockPageScroll() {
    page.classList.remove('document-viewer-open');
    page.style.removeProperty('--document-scroll-offset');
    page.style.removeProperty('--document-scrollbar-gutter');
    window.scrollTo({ ...pageScroll, behavior: 'instant' });
    pageScroll = undefined;
  }

  function isBackdrop(event) {
    if (event.target !== viewer) return false;
    const { left, right, top, bottom } = viewer.getBoundingClientRect();
    return event.clientX < left || event.clientX >= right ||
      event.clientY < top || event.clientY >= bottom;
  }

  function showDocument(link) {
    const key = link.dataset.document;
    const template = key ? document.getElementById(key) : null;
    title.textContent = template ? legalTitles[key] : link.dataset.documentTitle;
    download.href = link.href;
    body.replaceChildren();

    if (template) {
      body.append(template.content.cloneNode(true));
    } else {
      const image = document.createElement('img');
      image.className = 'document-page';
      image.src = link.getAttribute('href').replace(/\.pdf$/i, '.webp');
      image.alt = title.textContent;
      image.addEventListener('error', () => {
        const message = document.createElement('p');
        message.textContent = 'La vista previa no está disponible. Usa Descargar para leer el PDF.';
        image.replaceWith(message);
      }, { once: true });
      body.append(image);
    }

    if (!viewer.open) {
      documentTrigger = link;
      pressedBackdrop = false;
      lockPageScroll();
      viewer.showModal();
    } else {
      viewer.querySelector('[data-close-dialog]').focus();
    }
    body.scrollTop = 0;
  }

  document.addEventListener('click', event => {
    const close = event.target.closest('[data-close-dialog]');
    if (close) {
      close.closest('dialog').close();
      return;
    }

    const trigger = event.target.closest('[data-appointment]');
    if (trigger) {
      appointmentTrigger = trigger;
      form.reset();
      clearConsentError();
      appointment.showModal();
      return;
    }

    const link = event.target.closest('a[data-document]');
    if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      showDocument(link);
    }
  });

  appointment.addEventListener('close', () => appointmentTrigger?.focus({ preventScroll: true }));
  viewer.addEventListener('pointerdown', event => {
    pressedBackdrop = isBackdrop(event);
  });
  viewer.addEventListener('click', event => {
    if (pressedBackdrop && isBackdrop(event)) viewer.close();
    pressedBackdrop = false;
  });
  viewer.addEventListener('close', () => {
    if (viewer.open) return;
    unlockPageScroll();
    body.replaceChildren();
    documentTrigger?.focus({ preventScroll: true });
  });
  consent.addEventListener('change', clearConsentError);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!consent.checked) {
      error.hidden = false;
      consent.setAttribute('aria-invalid', 'true');
      consent.focus();
      return;
    }
    const message = 'Hola. Quiero solicitar una cita. ¿Me confirman la disponibilidad, por favor?';
    window.open(`https://wa.me/573104330746?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    appointment.close();
  });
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
