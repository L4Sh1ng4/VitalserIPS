import argparse
import re
from pathlib import Path
from shutil import copyfile

root = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description='Construye la salida pública de VitalserIPS en una carpeta nueva.')
parser.add_argument('destino', type=Path)
args = parser.parse_args()
destination = args.destino.resolve()
files = [
    'index.html', '404.html', 'styles.css', 'app.js', 'robots.txt', 'sitemap.xml',
    'LOGO.jpeg', 'assets/logo-icono.webp', 'assets/logo-portada.webp', 'assets/logo-pie.webp',
    'assets/vitalser-recepcion.webp', 'assets/legal/politica-datos.pdf',
    'assets/editorial/atencion-cercana.webp', 'assets/editorial/atencion-cercana-vertical.webp',
]
for name in (
    'dermatologia', 'gastroenterologia', 'ginecologia', 'imagenologia',
    'medicina-general', 'medicina-interna', 'otorrinolaringologia',
    'pediatria', 'psicologia', 'psiquiatria',
):
    files.extend((f'assets/editorial/{name}.webp', f'assets/distintivos/{name}.pdf', f'assets/distintivos/{name}.webp'))

missing = [name for name in files if not (root / name).is_file()]
if missing:
    parser.error(f'Faltan archivos públicos: {", ".join(missing)}')
destination.mkdir(parents=True, exist_ok=False)
for name in files:
    target = destination / name
    target.parent.mkdir(parents=True, exist_ok=True)
    if name == 'index.html':
        html = (root / name).read_text(encoding='utf-8')
        html = re.sub(r'(?m)^ *<a [^\n]*data-document="informacion-legal"[^\n]*</a>\n', '', html)
        html = re.sub(r'(?s) *<template id="informacion-legal">.*?</template>\n', '', html)
        target.write_text(html, encoding='utf-8')
    else:
        copyfile(root / name, target)
print(f'{len(files)} archivos públicos en {destination}')
