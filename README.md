# ¡Chitón!

Juego de mímica con aire de cine mudo. Cada persona juega con su móvil: una crea la partida y las demás entran con el QR.

- `index.html`, `manifest.json` e `icono.png`: el juego. Es lo único que hace falta subir a la web.
- `fuente/`: las piezas por separado. Para cambiar mímicas, edita `fuente/cartas.js` y ejecuta `python fuente/build.py`.
- `Chiton.apk`: la app para Android. Lleva el juego dentro y, si activas «Jugar sin internet», el móvil que crea la partida hace de servidor por wifi. Se monta con `fuente/android/apk.sh`.
- `firma/`: la llave de la app. Sin ella no se pueden sacar versiones que se instalen encima. No la subas a internet.

Los móviles se conectan con mensajes cifrados a través de dos servidores MQTT públicos y gratuitos (EMQX y HiveMQ).
Librerías: MQTT.js y qrcode-generator (licencia MIT). Letras: Limelight, Bodoni Moda y Jost (licencia OFL). Toda la música es de dominio público (Joplin, Offenbach, Grieg, Strauss y Satie) y la toca el propio móvil.
