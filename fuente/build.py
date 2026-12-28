"""Monta index.html a partir de esta carpeta.  Uso: python build.py
Para añadir o quitar mímicas, edita cartas.js y vuelve a ejecutarlo."""
import base64, os
AQUI = os.path.dirname(os.path.abspath(__file__))
def texto(*p): return open(os.path.join(AQUI, *p), encoding='utf8').read()
def letra(n): return base64.b64encode(open(os.path.join(AQUI, 'tipografias', n), 'rb').read()).decode()
partes = {
    'LIME': letra('limelight-latin-400-normal.woff2'), 'BODO': letra('bodoni-moda-latin-wght-normal.woff2'),
    'BODOI': letra('bodoni-moda-latin-wght-italic.woff2'), 'JOST': letra('jost-latin-wght-normal.woff2'),
    'MQTT': texto('librerias', 'mqtt.min.js'), 'QR': texto('librerias', 'qrcode.js'), 'CARTAS': texto('cartas.js'),
    'DIBUJOS': texto('dibujos.js'), 'SONIDO': texto('sonido.js'), 'JUEGO': texto('juego.js')}
html = texto('src.html')
for k, v in partes.items(): html = html.replace('%%' + k + '%%', v)
salida = os.path.join(AQUI, '..', 'index.html')
open(salida, 'w', encoding='utf8', newline='\n').write(html)
print('Listo:', os.path.normpath(salida), len(html))
