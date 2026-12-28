// Una mímica por línea. Para añadir más, basta con escribir otra línea en su grupo.
const L=s=>s.trim().split("\n").map(x=>x.trim()).filter(Boolean);
const CARTAS={
pelis:{n:"Pelis y series",c:L(`Titanic
Tiburón
Spider-Man
Batman
Superman
King Kong
Parque Jurásico
E.T.
Rocky
Matrix
El Señor de los Anillos
Harry Potter
La guerra de las galaxias
Indiana Jones
Regreso al futuro
Los Cazafantasmas
Karate Kid
Kung Fu Panda
Shrek
El exorcista
El resplandor
Scream
Solo en casa
Grease
Ghost
Forrest Gump
Náufrago
Gladiator
Top Gun
Misión imposible
Men in Black
Terminator
El planeta de los simios
La máscara
Barbie
Avatar
Joker
Torrente
Ocho apellidos vascos
Campeones
La que se avecina
Aquí no hay quien viva
La casa de papel
El juego del calamar
Juego de tronos
The Walking Dead
Breaking Bad
Vikingos
Los Simpson
Bob Esponja
Dragon Ball
Pokémon
Peaky Blinders
El Zorro
Crepúsculo
Los juegos del hambre
El corredor del laberinto
Divergente
Culpa mía
Deadpool
Venom
Iron Man
Thor
Capitán América
Black Panther
Los Vengadores
Thanos chasqueando los dedos
Ant-Man
Guardianes de la Galaxia
Wicked
Oppenheimer
Dune
Interstellar
Parásitos
It
Annabelle
Saw
La monja
Insidious
Smile
M3GAN
Fast & Furious
Transformers
Ice Age
Los Minions
Gru, mi villano favorito
Madagascar
Cómo entrenar a tu dragón
Hotel Transilvania
Los Pitufos
Alvin y las ardillas
Garfield
Scooby-Doo
Charlie y la fábrica de chocolate
Resacón en Las Vegas
Dos tontos muy tontos
El lobo de Wall Street
Mamma Mia!
Bohemian Rhapsody
Chicas malas
Stranger Things
Miércoles
Élite
Euphoria
La isla de las tentaciones
Supervivientes
Gran Hermano
MasterChef
La Voz
First Dates
Física o química
El internado
Los Serrano
Los hombres de Paco
El barco
One Piece
Naruto corriendo
Son Goku haciendo un kamehameha
Ataque a los titanes
Shin Chan enseñando el culo
Doraemon
Oliver y Benji
Hora de aventuras
Ben 10
Bridgerton
Friends
The Office
Dexter
Lucifer
Arcane
Tres metros sobre el cielo
La muñeca de El juego del calamar`)},
disney:{n:"Disney y Pixar",c:L(`El Rey León
Simba en lo alto de la roca
Timón y Pumba cantando Hakuna Matata
Buscando a Nemo
Dory, que se le olvida todo
La Sirenita
Úrsula
Sebastián el cangrejo
La Bella y la Bestia
Lumière, el candelabro
La Bella Durmiente
Maléfica
Blancanieves
La bruja con la manzana envenenada
Gruñón
Mudito
Pinocho
Pepito Grillo
Dumbo
Bambi sobre el hielo
Aladdín en la alfombra
El genio de Aladdín
Jafar
Peter Pan y su sombra
Campanilla
El Capitán Garfio
Alicia en el País de las Maravillas
El Sombrerero Loco
La Reina de Corazones
El gato de Cheshire
Cenicienta perdiendo el zapato
El Hada Madrina
101 dálmatas
Cruella de Vil
Los Aristogatos
La dama y el vagabundo con los espaguetis
El libro de la selva
Baloo rascándose la espalda
Tarzán
Hércules
Hades
Mulán cortándose el pelo
Mushu
Pocahontas
Quasimodo
Robin Hood
Merlín el encantador
Lilo y Stitch
Stitch tocando el ukelele
Tiana y el sapo
Enredados
Rapunzel dando sartenazos
Frozen
Elsa cantando Suéltalo
Olaf en verano
Vaiana en la barca
Maui
Encanto
Bruno, del que no se habla
Zootrópolis
El perezoso de Zootrópolis
Ralph rompiéndolo todo
Big Hero 6
Baymax sin batería
Winnie the Pooh con la miel
Tigger
Igor, el burro triste
Mickey Mouse
El Pato Donald enfadado
Goofy
Pluto
Toy Story
Buzz Lightyear
Woody
Los marcianitos de la garra
Señor Potato
Monstruos, S.A.
Mike Wazowski
Boo
Up
La casa con globos
Cars
Rayo McQueen
Ratatouille
Remy tirando del pelo a Linguini
WALL-E
Los Increíbles
Elastigirl
Frozono sin su supertraje
Edna Moda
Brave
Bichos
Coco tocando la guitarra
Del revés
Ira, de Del revés
Tristeza, de Del revés
Ansiedad, de Del revés
Luca
Red
Soul
Elemental
Onward
Piratas del Caribe
Jack Sparrow corriendo
Mary Poppins con el paraguas
High School Musical
Hannah Montana
Los magos de Waverly Place
Phineas y Ferb
Perry el ornitorrinco
Violetta
Campamento Rock`)},
sur:{n:"Muy de Andalucía",c:L(`Bailar sevillanas
Bailar sevillanas sin tener ni idea
Vestirse de flamenca y que no suba la cremallera
Ponerse la flor en el pelo
Ir en tacones por el albero
Beber rebujito
Colarse en una caseta
Montar a caballo en la feria
El toro mecánico de la feria
Volver de la feria con los zapatos en la mano
Un costalero
La levantá de un paso al cielo
Un nazareno con capirote
Un nazareno al que se le mete el capirote en los ojos
Recoger cera en una bola
Cantar una saeta desde un balcón
Estar en una bulla en Semana Santa
Ver una procesión y que empiece a llover
Una mujer de mantilla
El que toca el tambor en una banda de cornetas
El camino del Rocío en carreta
Saltar la reja del Rocío
Una chirigota del Carnaval de Cádiz
Coger caramelos en la cabalgata con el paraguas al revés
Un cantaor flamenco
Tocar las palmas
Tocar el cajón
Taconear
Gritar olé
Dormir a 40 grados sin aire acondicionado
Cruzar la calle buscando la sombra
Quemarse con el cinturón del coche en agosto
Abanicarse en misa en agosto
Bajar la persiana para que no entre el calor
Sentarse al fresco en la puerta con las vecinas
Un día de playa con levante
La sombrilla que sale volando
Coger sitio en la playa a las ocho de la mañana
Ir a la playa con la nevera, las sillas y la abuela
El que vende refrescos por la playa
Un chiringuito lleno y el camarero que no te mira
La noche de San Juan en la playa
Saltar la hoguera de San Juan
Un espeto de sardinas
Pescaíto frito
Comer caracoles sorbiendo
Beberse un gazpacho del vaso
Hacer salmorejo
Desayunar una tostada con aceite y jamón
Tortillitas de camarones
Pelar un higo chumbo
Comerse una torrija
Coger aceitunas con la vara
Un camarero cantando la comanda
Una litrona en el parque
Un guiri quemado por el sol
Un guiri bailando flamenco
Un guiri comiendo paella a las seis de la tarde
La Giralda
La Alhambra
El toro de Osborne
La siesta en agosto
Tu abuela diciéndote que estás muy delgado
Tu madre con la chancla en la mano`)},
animales:{n:"Animales",c:L(`Pingüino
Canguro
Jirafa
Elefante
Gorila
Cangrejo
Pulpo
Flamenco
Avestruz
Koala
Oso perezoso
Camaleón
Serpiente
Cocodrilo
Tortuga
Murciélago
Mosquito
Avispa
Hormiga
Mariposa
Saltamontes
Mantis religiosa
Gusano
Caracol
Rana
Foca
Delfín
Pez globo
Medusa
Caballito de mar
Gaviota robando un bocadillo
Paloma
Pavo real
Búho
Pájaro carpintero
Loro
Gallo
Gallina poniendo un huevo
Pato
Cisne
Toro
Vaca pastando
Cerdo revolcándose
Caballo
Burro que no quiere andar
Cabra montesa
Camello
Rinoceronte
Hipopótamo
León bostezando
Pantera
Mofeta
Erizo
Topo
Ardilla
Hámster en la rueda
Conejo
Gato con una bola de pelo
Perro que se acaba de mojar
Perro que ha roto algo y lo sabe
Oso buscando miel
Araña
Escorpión
Dinosaurio
Unicornio
Dragón`)},
oficios:{n:"Oficios",c:L(`Camarero con la bandeja llena
Peluquero
Dentista
Cirujano
Fontanero
Electricista que se lleva un calambre
Albañil
Pintor de brocha gorda
Carpintero
Bombero
Policía de tráfico
Detective
Juez
Azafata explicando las salidas de emergencia
Piloto de avión
Taxista
Conductor de autobús
Astronauta
Buzo
Socorrista
Pescador
Granjero ordeñando
Apicultor
Jardinero
Veterinario
Domador de leones
Mago
Payaso
Malabarista
Equilibrista
Ventrílocuo
Torero
Director de orquesta
DJ
Batería de un grupo de rock
Violinista
Bailaora de flamenco
Bailarina de ballet
Modelo de pasarela
Fotógrafo de bodas
Árbitro de fútbol
Portero de discoteca
Entrenador desesperado en la banda
Masajista
Profesora de yoga
Monitor de zumba
Pizzero
Panadero
Carnicero
Sushiman
Barista
Barrendero
Cartero con un perro detrás
Mudanzas con un piano
Limpiacristales
Costurera
Zapatero
Escultor
Tatuador
Hipnotizador
Vidente con bola de cristal
Cura en una boda
Enterrador
Espía
Ladrón de bancos
Carterista
Presentadora del tiempo
Teleoperador
Cajera de supermercado
Repartidor que no encuentra el portal`)},
veinte:{n:"A los veintipocos",c:L(`Llegar a clase con resaca
Estudiar la noche antes del examen
Copiar en un examen
Salir del examen sin tener ni idea
Un trabajo en grupo que hace uno solo
Dormirse en la biblioteca
Entregar un trabajo a las 23:59
Volver de casa de tu madre cargado de táperes
Fregar una montaña de platos
Poner la primera lavadora de tu vida
Comer pasta por quinto día seguido
Una entrevista de trabajo por videollamada
Hacer prácticas y llevar cafés
Mirar la cuenta del banco a fin de mes
Hacer un bizum
Suspender el carné de conducir
Se te cala el coche en un semáforo
Hacer botellón
Echarse un cubata hasta arriba
Abrir una cerveza con un mechero
Jugar al beer pong
Beber chupitos de tequila
Colarse en la discoteca
Enseñar el DNI al portero
Perder a tus amigos en una discoteca
Sujetarle el pelo a alguien que vomita
Llorar en el baño de la discoteca
Bailar perreo hasta el suelo
Pedirle una canción al DJ
Perder la chaqueta en el guardarropa
Comerse un kebab a las seis de la mañana
Volver de fiesta en el primer metro
Llegar a casa y no acertar con la llave
Despertarse sin saber dónde estás
Irse de festival
Montar la tienda de campaña borracho
Saltar en un concierto
Un pogo
Grabar el concierto entero con el móvil
Ir a las fiestas del pueblo
Bailar en una verbena
Los coches de choque en la feria
Correr delante de un toro
Irse de casa rural con los amigos
Hacer una barbacoa y que nadie sepa encenderla
Jugar al futbolín
Jugar al pádel
Ir al gimnasio solo a hacerse fotos
Levantar pesas y que se te caigan encima
Hacer pilates
Hacer sentadillas en el gimnasio mirando a alguien
Hacer burpees
Beberse un batido de proteínas asqueroso
Ligar en el gimnasio
Hacer match en Tinder
Pasar perfiles a la izquierda sin parar
Una primera cita incómoda
Hacer la cobra
Escribirle a tu ex borracho
Darle me gusta sin querer a una foto de hace tres años
Ver que te ha dejado en visto
Stalkear a alguien
Mandar un audio de siete minutos
Escuchar un audio a doble velocidad
Un selfi en el espejo del ascensor
Hacerse un TikTok
Hacer un unboxing
Grabar un «prepárate conmigo»
Foto de la comida antes de comer
Subir una foto y borrarla
Buscar un ángulo bueno para Instagram
Quedarse sin batería
Que se te rompa la pantalla del móvil
Buscar cobertura
Pedir comida y no encontrar el código
Que se caiga el wifi en plena partida
Rabiar jugando al FIFA
Tirar el mando
Jugar con gafas de realidad virtual
Hacerse un tatuaje del que te arrepientes
Hacerse un piercing
Teñirse el pelo en casa
Cortarse el flequillo uno mismo
Ponerse pestañas postizas
Hacerse la raya del ojo igual en los dos lados
Hacerse las uñas y no poder hacer nada
Probarse ropa en Zara
Montar un mueble de IKEA
Coger un vuelo de Ryanair con tres capas de ropa puestas
Un autobús de noche con alguien roncando al lado
Montar en patinete dos personas
La cena de Navidad con el tío que pregunta si tienes novio
Comerse las uvas y atragantarse
Echarse una siesta de tres horas
Maratón de series hasta las cinco
Cuidar una planta que se muere
Hablarle a tu mascota como a un bebé
Ir a terapia
Vapear
Que tu madre te llame en mitad de una fiesta
Llegar borracho y disimular delante de tus padres
Un control de alcoholemia`)},
acciones:{n:"Cosas que se hacen",c:L(`Montar un mueble y que sobren piezas
Hacer la cama
Cambiar un pañal
Ponerse lentillas
Depilarse las cejas
Depilarse las piernas con cera
Afeitarse
Maquillarse en un coche en marcha
Ponerse unos vaqueros que no entran
Quitarse unas botas muy apretadas
Planchar una camisa
Tender la ropa con viento
Pelar una cebolla
Dar la vuelta a una tortilla
Abrir un bote que no se abre
Abrir una botella de champán
Comer espaguetis
Comer algo que quema
Comer pipas
Pelar gambas
Cortar jamón
Hacer una paella
Encender una barbacoa
Inflar una colchoneta
Montar una tienda de campaña
Remar en una barca
Hacer surf
Esquiar por primera vez
Patinar sobre hielo
Saltar en paracaídas
Escalar una montaña
Hacer puenting
Montar en moto
Aparcar en un hueco enano
Aprender a conducir
Cambiar una rueda
Echar gasolina
Pasar el control del aeropuerto
Dormir en un avión
Cerrar una maleta demasiado llena
Hacerse un selfi
Matar un mosquito de noche
Buscar las llaves en el bolso
Entrar en casa sin hacer ruido
Bañarse en agua helada
Echarse crema en la espalda
Andar descalzo por arena ardiendo
Hacer un castillo de arena
Jugar a los bolos
Jugar al billar
Jugar al ping-pong
Jugar al golf
Lanzar un penalti
Hacer pesas
Hacer flexiones
Saltar a la comba
Bailar un vals
Bailar la Macarena
Bailar reguetón
Tocar la guitarra
Tocar el piano
Tocar la gaita
Soplar las velas de una tarta
Envolver un regalo
Hacer una foto a un grupo grande
Ordeñar una vaca
Plantar un árbol
Partir leña
Lavarse los dientes
Hacer gárgaras
Tomarse una pastilla enorme
Ponerse una inyección
Estornudar sin que salga
Tener hipo
Hacer punto
Enhebrar una aguja
Colgar un cuadro torcido
Desatascar un váter
Pasear a cinco perros a la vez
Bañar a un gato
Atarse los cordones`)},
juegos:{n:"Videojuegos e internet",c:L(`Mario Kart
Lanzar un caparazón azul
Minecraft
Un creeper a punto de explotar
Picar piedra en Minecraft
Fortnite
Tirarse del autobús de Fortnite
Hacer un baile de Fortnite
Among Us
Ser el impostor
Los Sims
Un sim atrapado en la piscina sin escalera
GTA
Robar un coche en el GTA
Pokémon GO
Lanzar una Poké Ball
Pikachu
Snorlax
Charizard
Clash Royale
La risa del rey de Clash Royale
Candy Crush
Subway Surfers
Angry Birds
Flappy Bird
Fruit Ninja
Pou
Temple Run
Plantas contra zombis
Tetris
Sonic
Donkey Kong
La princesa Peach
Zelda
Kirby
Pac-Man huyendo de los fantasmas
Wii Sports
El tenis de la Wii sin la correa
Just Dance
Guitar Hero
Street Fighter
Mortal Kombat
Call of Duty
Assassin's Creed
God of War
Resident Evil
Fall Guys
Rocket League
League of Legends
Roblox
Animal Crossing
El dinosaurio de Google sin internet
El FIFA abriendo sobres
El avatar de la Wii
Un youtuber saludando
Un streamer pegándose un susto
Un tutorial de maquillaje
Un vídeo de gatitos
Un hacker
Un captcha
Un filtro de perrito
El Rickroll
El Harlem Shake
El reto del cubo de agua helada
La bottle flip
El dab
El mannequin challenge
El floss
Gangnam Style
El fidget spinner
El slime
Las cartas de Pokémon
Las Bratz
El Tamagotchi
El Furby
La Nintendo DS soplando el micro
Un Beyblade girando
Las gomas elásticas
El Monopoly y la bronca
El UNO y un +4
El Twister
El Jenga
La PlayStation que no lee el disco`)},
objetos:{n:"Objetos",c:L(`Paraguas
Tijeras
Tostadora
Lavadora centrifugando
Batidora
Ventilador
Aspiradora
Plancha
Microondas
Cafetera
Sacacorchos
Exprimidor
Despertador
Reloj de cuco
Semáforo
Puerta giratoria
Escalera mecánica
Ascensor
Helicóptero
Submarino
Tren
Patinete eléctrico
Tractor
Excavadora
Noria
Montaña rusa
Coche de choque
Columpio
Balancín
Tobogán
Cama elástica
Castillo hinchable
Hamaca
Saco de dormir
Linterna
Vela
Bombilla
Mechero
Fuegos artificiales
Petardo
Globo
Yoyó
Trompo
Marioneta
Boomerang
Arco y flechas
Espada láser
Cañón
Palomitas haciéndose
Chicle
Helado derritiéndose
Algodón de azúcar
Plátano
Coco
Sandía
Huevo frito
Croqueta
Churro
Bocadillo de calamares
Perrito caliente
Botijo
Porrón
Abanico
Castañuelas
Pandereta
Trompeta
Arpa
Espejo
Peluca
Dentadura postiza
Bigote falso
Corbata
Tacones
Tanga
Bufanda
Casco
Gafas de bucear
Aletas
Flotador
Ducha
Papel higiénico
Escobilla del váter
Cactus
Espantapájaros
Muñeco de nieve
Estatua de la Libertad
Torre de Pisa
Molino de viento
Pirámide
Cajero automático
Mando a distancia
Impresora atascada
Palo de selfi
Trampa para ratones`)},
famosos:{n:"Famosos",c:L(`Bad Bunny
Rosalía
Quevedo
Aitana
Karol G
Shakira
Rauw Alejandro
Bizarrap
C. Tangana
Lola Índigo
Ana Mena
Omar Montes
Rels B
Myke Towers
Feid
Anuel AA
Daddy Yankee
Maluma
J Balvin
Ozuna
Melendi
Estopa
David Bisbal dando vueltas
Pablo Alborán
Camela
Los del Río
Chanel con SloMo
Melody
Taylor Swift
Billie Eilish
Dua Lipa
Harry Styles
Sabrina Carpenter
Olivia Rodrigo
Ariana Grande con la coleta
Miley Cyrus en la bola de demolición
Lady Gaga
Rihanna
Beyoncé
Eminem
Travis Scott
Bruno Mars
Justin Bieber
Michael Jackson
Freddie Mercury
Elvis Presley
David Guetta
Lamine Yamal
Bellingham celebrando un gol
Vinicius bailando
Mbappé cruzando los brazos
Haaland
Leo Messi
Cristiano Ronaldo haciendo el «siuuu»
Neymar rodando por el suelo
Sergio Ramos
Andrés Iniesta en el Mundial
Alexia Putellas
Zlatan Ibrahimović
Mourinho
Ancelotti levantando la ceja
Luis Enrique
Rafa Nadal con sus manías antes de sacar
Carlos Alcaraz
Ilia Topuria
Fernando Alonso
Carlos Sainz
Marc Márquez
LeBron James
Michael Jordan
Usain Bolt
Simone Biles
Ibai Llanos
AuronPlay
El Rubius
TheGrefg
Willyrex
Jordi Wild
Illo Juan
DjMariio
MrBeast
Khaby Lame
David Broncano
Pablo Motos con Trancas y Barrancas
Jordi Hurtado
Chicote en una cocina guarra
Jordi Cruz probando un plato
Dabiz Muñoz
Belén Esteban
Jorge Javier Vázquez
Cristina Pedroche en las campanadas
Ana Obregón posando
Santiago Segura
Mario Casas
Penélope Cruz
Antonio Banderas
Úrsula Corberó
La Roca
Jason Momoa
Zendaya
Tom Holland
Johnny Depp
Leonardo DiCaprio
Tom Cruise corriendo
Will Smith dando un tortazo
Jim Carrey
Mr. Bean
Kim Kardashian
Elon Musk
Mark Zuckerberg
Donald Trump
Pedro Sánchez
El rey Felipe
El Papa
Charles Chaplin
Bruce Lee`)},
personajes:{n:"Personajes",c:L(`Drácula
Frankenstein
La momia
Un zombi
El hombre lobo
El hombre invisible
Sherlock Holmes
James Bond
Don Quijote
Cleopatra
Napoleón
Cristóbal Colón
Albert Einstein
Leonardo da Vinci
Picasso
Papá Noel
Los Reyes Magos
El ratoncito Pérez
Cupido
La Mona Lisa
El David de Miguel Ángel
Medusa, la de las serpientes
Zeus
Poseidón
Hulk
Wonder Woman
Darth Vader
Yoda
Gollum
Mario Bros
Popeye
Homer Simpson
La Pantera Rosa
El Correcaminos
Caperucita Roja
El lobo de los tres cerditos
El Gato con Botas
Willy Wonka
Un vaquero del Oeste
Un samurái
Un ninja
Un faraón
Un cavernícola
Una bruja
Un genio de la lámpara
Un robot averiado
Un extraterrestre`)},
escenas:{n:"Escenas absurdas",c:L(`Tu suegra te enseña 300 fotos de sus vacaciones
Se te cae el móvil al váter
Te ha saludado alguien, pero era al de detrás
Empujas una puerta que pone «tirar»
Se te rompe el pantalón en mitad de una boda
Intentas ligar y tienes un perejil en el diente
Un pájaro se te caga encima y vas a una entrevista
Te toca la lotería en un velatorio
Te da un ataque de risa en misa
Te persigue una oca
Se te mete una avispa en el casco
Se te mete arena en el bañador
Una ola te quita el bañador
Te quedas atascado en un tobogán infantil
Te pilla el revisor sin billete
Se va la luz mientras te duchas
Se acaba el papel y ya es tarde
Te hacen una colonoscopia
Tu perro te pasea a ti
Tu gato no te deja trabajar
Despiertas y estás dentro de un ataúd
Eres el primer humano que descubre el fuego
Eres un mimo atrapado de verdad en una caja
Eres un maniquí y te pica la nariz
Eres un pollo que se escapa del horno
Eres un astronauta con ganas de ir al baño
Eres un vampiro en el dentista
Eres un fantasma que no da miedo
Eres un ninja con chanclas
Eres un superhéroe con miedo a las alturas
Eres un sonámbulo en un supermercado
Eres un bebé que acaba de aprender a andar
Eres una estatua viviente y te roban las monedas
Eres un torero y el toro te cae bien
Un cirujano pierde el reloj dentro del paciente
Un camarero lleva diez platos y le entra hipo
Un karateka no consigue romper la tabla
Un mago saca el conejo equivocado
Un socorrista no sabe nadar
Un cura se olvida de la boda a mitad de la boda
Una señora se cuela en la cola del súper
Un turista echa un pulso con una sombrilla de playa
Un cuñado te explica cómo aparcar
Un niño no quiere salir de la piscina
Tu abuela te sirve el cuarto plato
Tu jefe te pilla durmiendo en la oficina
Haces la compra con hambre
Intentas mear en un baño de avión con turbulencias
Bailas en una boda después de seis copas
Buscas el baño en una discoteca
Te despiertas de resaca y suena la aspiradora
Vuelves a casa a las siete y te cruzas con tu padre
Intentas matar una cucaracha voladora
Se te duerme la pierna y tienes que correr
Pisas una pieza de Lego de noche
Te haces el dormido para no ceder el asiento
Llegas al bus justo cuando se va
Te enseñan un bebé feo y tienes que decir algo
Abres un regalo horrible delante de quien te lo da
Te grabas un vídeo bailando y entra tu madre`)},
picante:{n:"Picantes +18",off:1,c:L(`Desabrochar un sujetador con una mano
Ponerse un preservativo a oscuras
Un striptease que sale mal
Un baile en la barra
Un masaje con final feliz
El misionero
El perrito
El 69
La cucharita
La vaquera
Hacer un trío
Unas esposas y se pierde la llave
Un vibrador sin pilas
Un gatillazo
Fingir un orgasmo
Un polvo rápido en un baño público
Hacerlo en un coche pequeño
Hacerlo en la ducha y resbalarse
Hacerlo sin hacer ruido porque están tus padres
Un tirón en el peor momento
Tu gato mirando mientras lo haces
Mandar una foto picante al grupo de la familia
Esconderse en un armario porque llega el marido
Una playa nudista por primera vez
Jugar al strip poker y perder
Comprar condones y encontrarte con tu tía
Entrar en un sex shop con vergüenza
Cincuenta sombras de Grey
El Kamasutra
Un chupetón que no sabes cómo tapar
Depilarse ahí abajo
Una mamada
Un beso con demasiada lengua
Ligar en una app
La mañana siguiente sin recordar el nombre
Salir de casa de un ligue sin despertarlo
Los vecinos dándole al tema
Romper la cama
Un látigo y un antifaz
Una boquita pintada en el cuello de la camisa
Tener un sueño erótico en un avión
Un actor porno en su primer día
Ponerse un tanga del revés
Un magreo en la última fila del cine
Que te pillen tus padres en plena faena
Un calentón en el probador de una tienda
Mandar un audio subido de tono al contacto equivocado
Quitarse la ropa con prisa y tropezar
Un sujetador imposible
Un preservativo que no baja
Hacerlo en una tienda de campaña con los amigos al lado
Hacerlo en el sofá y que llegue el compañero de piso
Un baile sensual con música equivocada
Follamigos que se encuentran en el súper
Ver a tu ex con otra persona en una fiesta
Perder al yo nunca
Jugar a la botella
Beso con aparato dental
Chuparse un dedo de forma sexi y atragantarse
Tener agujetas de lo de anoche
Entrar en la habitación y hay gente dentro
La postura del helicóptero`)}
};
