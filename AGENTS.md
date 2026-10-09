# AGENTS.md — VITALSER IPS (LocalFlow)

## Contexto del proyecto

VITALSER IPS es una institución prestadora de servicios de salud ubicada en Medellín, Colombia. El sitio web es un demo institucional informativo cuyo objetivo es presentar la IPS, mostrar sus especialidades y servicios, generar confianza y facilitar el contacto/agendamiento mediante WhatsApp.

**Alcance actual (MVP/demo):**
- Sitio estático: HTML5, CSS3 y JavaScript vanilla.
- Sin backend, base de datos, autenticación, pagos, agendas médicas, portal de pacientes, panel administrativo ni integraciones con software clínico.
- El agendamiento es solo un enlace a WhatsApp con mensaje prellenado.

**Propietario:** LocalFlow.

---

## Estructura del proyecto

```
vitalser-static/
├── index.html          # Página principal única. Contiene SEO, semántica, componentes estáticos.
├── styles.css          # Estilos globales con variables CSS, responsive y animaciones sutiles.
├── app.js              # Datos de servicios, renderizado dinámico e interacciones.
├── LOGO.jpeg           # Logo oficial de VITALSER IPS.
└── assets/             # Imágenes ilustrativas de demostración (especialidades, hero, nosotros, diferenciales).
    ├── hero-profesional.jpg
    ├── nosotros-ecografia.jpg
    ├── diferencial-humana.jpg
    └── esp-*.jpg
```

---

## Arquitectura

- **Stack:** HTML5 + CSS3 + JavaScript vanilla. Sin frameworks ni dependencias.
- **Renderizado:** `app.js` lee estructuras de datos estáticas (`specialties`, `differentials`) y genera tarjetas de especialidades y diferenciales en el DOM al cargar.
- **Estilos:** Un solo archivo `styles.css` con:
  - Variables CSS globales (colores, tipografía, espaciado, sombras, radii).
  - CSS Modules no se usan; los estilos son globales y por clase.
  - Media queries mobile-first.
  - Animaciones sutiles con `IntersectionObserver` y `prefers-reduced-motion`.
- **Assets:** Imágenes locales en `assets/` y `LOGO.jpeg` en raíz. Todas son ilustrativas para demo; ninguna es una fotografía real de VITALSER IPS.

---

## Datos institucionales confirmados (NO inventar)

- **Nombre:** VITALSER IPS
- **Eslogan:** Especialistas en el arte de la salud
- **Dirección:** Calle 36 #80B-59, Edificio La 80 PH, Piso 4, oficina 401, Medellín, Colombia
- **Teléfono / WhatsApp:** 3104330746
- **Descripción institucional:** Programas de salud preventiva con equipos biomédicos portátiles de tecnología de punta. Jornadas extramurales, atención particular y contratación con E.S.E. o entidades de salud.
- **Diferenciales:** Oportunidad, Calidad, Capacidad, Cumplimiento.
- **Especialidades y servicios:** Ver lista completa en `app.js` (`specialties`). No modificar arbitrariamente los nombres médicos.

---

## Reglas obligatorias para agentes

1. **No inventar información.** Nunca crear datos institucionales, servicios, profesionales, certificaciones, estadísticas, testimonios, horarios, convenios, redes sociales ni funcionalidades sin autorización y fuentes verificables.
2. **Respetar el alcance.** No añadir agendas médicas, bases de datos, backend, cuentas de pacientes, paneles administrativos, pagos, integraciones con EPS/software clínico, chatbot, IA médica, blog, CRM ni funcionalidades no solicitadas.
3. **Código limpio y mínimo.** Seguir la arquitectura existente: HTML semántico, CSS organizado, JavaScript claro. Evitar duplicaciones, sobreingeniería, dependencias nuevas y frameworks innecesarios.
4. **Seguridad.** No exponer contraseñas, tokens, claves ni datos personales/médicos. Prevenir XSS: no usar `innerHTML` con contenido no controlado; validar URLs externas; no confiar solo en validaciones del navegador.
5. **Privacidad sanitaria.** No recopilar ni almacenar datos de pacientes sin autorización y evaluación previa de seguridad, privacidad y requisitos legales aplicables en Colombia.
6. **Rendimiento.** Optimizar imágenes, recursos y carga. Evitar scripts, animaciones y dependencias innecesarias.
7. **Responsive y accesibilidad.** Priorizar móvil, navegación por teclado, contraste, foco visible (`:focus-visible`), HTML semántico, atributos ARIA y `alt` descriptivos.
8. **SEO.** Mantener metadatos y datos estructurados basados exclusivamente en información real. El dominio de referencia actual es `https://www.vitalserips.com/`.
9. **Identidad visual.** Conservar el logo oficial `LOGO.jpeg` y sus proporciones. No sustituirlo ni presentar imágenes genéricas como fotografías reales de VITALSER.
10. **Cambios controlados.** Inspeccionar antes de modificar, identificar archivos afectados y realizar cambios mínimos. No reescribir el proyecto ni tocar funcionalidades ajenas a la tarea.
11. **Git.** No ejecutar operaciones destructivas ni sobrescribir cambios del usuario sin autorización.
12. **Validación.** Probar los cambios, revisar errores de consola y regresiones, e informar con honestidad qué se verificó.

---

## Convenciones de código

### HTML
- Usar etiquetas semánticas: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<address>`.
- IDs únicos. Los `id` de acordeones siguen el patrón `{specialty.id}-trigger` y `{specialty.id}-services`.
- Atributos ARIA: `aria-expanded`, `aria-controls`, `aria-label`, `aria-labelledby`, `role` cuando aportan claridad.
- Meta tags SEO y JSON-LD en `index.html`.

### CSS
- Variables globales en `:root` dentro de `styles.css`.
- Nomenclatura BEM-like: `.section-title`, `.specialty-card`, `.hero-content`.
- Mobile-first; breakpoints principales: 640px, 768px, 900px, 1024px.
- Animaciones con `prefers-reduced-motion`.

### JavaScript
- Un solo punto de entrada: `app.js`.
- Datos estáticos en arrays (`specialties`, `differentials`).
- Funciones principales:
  - `renderSpecialties()` — renderiza tarjetas expandibles.
  - `renderDifferentials()` — renderiza tarjetas de diferenciales.
  - `initNavbar()` — scroll y menú móvil.
  - `initSmoothScroll()` — scroll suave para anclas.
  - `initScrollAnimations()` — reveal con IntersectionObserver.
  - `setCurrentYear()` — año dinámico en footer.
- Evitar `innerHTML` con entradas de usuario; actualmente solo se usa con datos locales controlados.

---

## Recursos y contactos

- **WhatsApp oficial:** `573104330746`
- **Mensaje prellenado de agendamiento:** `Hola, quiero solicitar información para agendar una cita.`
- **Logo:** `LOGO.jpeg` (1600×504 px, JPEG, sin canal alpha).
- **Google Maps:** dirección consultable como `Calle 36 #80B-59, Medellín, Antioquia, Colombia`.

---

## Cómo ejecutar localmente

Abrir directamente:
```
vitalser-static/index.html
```

Con Live Server (VS Code):
1. Click derecho en `index.html` → "Open with Live Server".

Con Python:
```bash
cd vitalser-static
python -m http.server 8080
# Abrir http://localhost:8080
```

Con Node:
```bash
cd vitalser-static
npx serve .
```

---

## Verificación habitual antes de entregar

- [ ] `node --check app.js` no reporta errores (si se tiene Node disponible).
- [ ] El sitio carga correctamente al abrir `index.html` o servirlo.
- [ ] No hay errores en la consola del navegador.
- [ ] Menú móvil se abre y cierra correctamente.
- [ ] Las tarjetas de especialidades se expanden y muestran servicios.
- [ ] El enlace de WhatsApp apunta a `wa.me/573104330746`.
- [ ] Los enlaces internos (`#inicio`, `#nosotros`, `#servicios`, `#contacto`) funcionan.
- [ ] El responsive no genera scroll horizontal ni desbordamientos.
- [ ] El logo carga y mantiene proporciones.
- [ ] Las imágenes ilustrativas tienen `alt` descriptivo y nota de demostración cuando corresponde.
- [ ] No se inventó información institucional.

---

## Notas para futuras iteraciones

- Las imágenes en `assets/` son de demostración. Antes de producción deben reemplazarse por fotografías oficiales de VITALSER IPS o imágenes con licencia adecuada.
- Los textos legales (aviso legal, política de privacidad, términos de uso) están pendientes; los enlaces del footer apuntan a anclas vacías hasta que se proporcionen.
- El mapa de ubicación es un placeholder; se puede reemplazar por un iframe o enlace a Google Maps.
- El agendamiento es solo un CTA a WhatsApp. Cualquier evolución hacia un flujo multi-paso debe evaluarse por separado.

---

Última actualización: 2026-10-08
