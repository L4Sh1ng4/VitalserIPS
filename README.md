# VitalserIPS

Sitio institucional de VITALSER I.P.S. S.A.S. en Medellín.

## Revisión local

Ejecuta `python build-public.py ruta/nueva/VitalserIPS` desde el repositorio. En la carpeta padre del resultado, ejecuta `python -m http.server --bind 127.0.0.1 8080` y abre `http://127.0.0.1:8080/VitalserIPS/`. Los enlaces de la página 404 usan la ruta base de GitHub Pages.

## Publicación

La versión comprobada en Internet está en `https://l4sh1ng4.github.io/VitalserIPS/`. El dominio propio requiere confirmación y configuración antes de cambiar el canonical. El repositorio raíz es la fuente del sitio observado en GitHub Pages. Para futuras publicaciones se debe configurar el hosting para servir únicamente la salida de `build-public.py`. No usar la raíz del repositorio como artefacto de entrega.

La CSP y la política de referer tienen respaldo en el HTML. En el proveedor final configura encabezados HTTP para CSP con `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `Permissions-Policy: camera=(), microphone=(), geolocation=()` y `X-Robots-Tag: noindex` para PDF públicos. La política aprobada está en el visor y su PDF. El borrador de términos está disponible en el sitio local servido desde la raíz del repositorio. La salida pública omite su enlace, el texto y el PDF hasta su aprobación.

El mapa interactivo queda visible y empieza a cargar al terminar la carga inicial o antes si el usuario se acerca a Contacto. El enlace directo a Google Maps queda disponible. Si se configura CSP HTTP, permite https://www.google.com/maps en frame-src para la portada. Las citas requieren marcar la casilla y se continúan por WhatsApp. La casilla no genera evidencia institucional por sí sola.
