# VitalserIPS

Sitio institucional de VITALSER I.P.S. S.A.S. en HTML, CSS y JavaScript. LocalFlow mantiene el proyecto.

- `index.html` contiene la página, SEO y JSON-LD, los diálogos y las plantillas HTML de los textos legales.
- `app.js` genera las tarjetas a partir de `specialties` y los diferenciales a partir de `differentials`. El contador se calcula desde la misma lista de especialidades. Si cambian los servicios, revisa también los metadatos y JSON-LD de `index.html`.
- `assets/editorial/` contiene los WebP de especialidades y secciones institucionales. Consulta `IMAGENES.md` para la procedencia y las indicaciones de generación.
- `styles.css` contiene los estilos compartidos y el diseño adaptable. Conserva el logo, el foco visible, la navegación por teclado y la preferencia de movimiento reducido.
- `assets/distintivos/` guarda los PDF originales. Para actualizar un distintivo, exporta su página a WebP con el mismo nombre, conserva ambos archivos y revisa `badgeUrl` en la especialidad. Si se incorpora un distintivo de varias páginas, adapta la vista previa para mostrarlas todas.
- `assets/legal/` contiene las versiones PDF descargables. Mantén su texto sincronizado con las plantillas de `index.html`. Los dos documentos están en revisión local y requieren aprobación institucional y confirmación de vigencia antes de publicar.

## Ejecución local

Desde la raíz, ejecuta `python -m http.server 8080 --bind 127.0.0.1` y abre `http://127.0.0.1:8080/`. Para reproducir la ruta de Pages, sirve la carpeta que contiene un directorio de revisión llamado `VitalserIPS` y abre `http://127.0.0.1:8080/VitalserIPS/`. Usa rutas relativas para los recursos. La referencia de Pages es `https://l4sh1ng4.github.io/VitalserIPS/` y el remoto es `https://github.com/L4Sh1ng4/VitalserIPS.git`. GitHub Pages genera el workflow «pages build and deployment» para los archivos estáticos del repositorio. La configuración se gestiona en GitHub y el workflow no está versionado.

Ejecuta `node --check app.js` y comprueba la consola, el menú y las anclas en escritorio y móvil. Verifica que el contador coincida con las tarjetas. Abre un distintivo y un texto legal para comprobar desplazamiento, foco, Escape y descarga manual. Prueba la autorización desde una cita general y una tarjeta sin enviar mensajes.

## Citas y privacidad

Los controles con `data-appointment` abren el mismo diálogo. Tras marcar la autorización, se abre WhatsApp en el +57 310 433 0746 con el mismo mensaje genérico para todas las citas. El Área Comercial atiende en el 323 592 6554 y recibe solicitudes de protección de datos en `coorcomercialvitalserips@gmail.com`.

El sitio es estático y no recoge ni almacena datos de pacientes. La casilla controla el acceso al chat y por sí sola no genera prueba institucional de consentimiento. La conservación de esa prueba queda pendiente para la actualización del flujo de WhatsApp.

Conserva los datos institucionales verificables, documenta el origen y la licencia de las nuevas imágenes y evita atribuir recursos editoriales al personal o a la sede y evita publicar documentos internos o datos personales. Respeta los cambios locales y utiliza Git con autorización expresa para publicar.
