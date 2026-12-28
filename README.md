# ¡Chitón!

Juego de mímica con aire de cine mudo. Cada persona juega con su móvil: una crea la partida y las demás entran con el QR.

- `index.html`, `manifest.json` e `icono.png`: el juego. Es lo único que hace falta subir a la web.
- `fuente/`: las piezas por separado. Para cambiar mímicas, edita `fuente/cartas.js` y ejecuta `python fuente/build.py`.

Los móviles se conectan con mensajes cifrados a través de dos servidores MQTT públicos y gratuitos (EMQX y HiveMQ).
Librerías: MQTT.js y qrcode-generator (licencia MIT). Letras: Limelight, Bodoni Moda y Jost (licencia OFL). Piano: «The Entertainer», de Scott Joplin (1902).
