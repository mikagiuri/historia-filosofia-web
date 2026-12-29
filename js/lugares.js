"use strict";
/* ===== «Los lugares de…»: itinerario vital de un pensador, en su ficha de Biografías (lugaresview.js) =====
   Una entrada por pensador, con la misma clave que en BIOGRAFIAS. Añadir otro mapa es añadir aquí sus datos y
   lanzar «node tools/build_mapa.js», que dibuja el mapa (js/lugares_svg.js) con las costas de Natural Earth.
     titulo, intro, nota   textos de la ficha (notaFronteras: la frase sobre las fronteras de la época, que va justo bajo el mapa) (se traducen: este fichero está en DATA_FILES de web_i18n/i18n_lib.js)
     marco                 [lonO, latS, lonE, latN] del mapa
     detalle               recuadro ampliado para las paradas que caen muy juntas: su marco, dónde se dibuja (en: esquina de
                           arriba a la izquierda, en partes del ancho y del alto del mapa) y qué parte del ancho ocupa.
                           (16-11) Puede ser una lista de recuadros (Rousseau: París y Saboya con Suiza); cada parada o rótulo dice
                           en cuál va: det: true, el primero; det: 2, el segundo. Con «lagos»: true, el recuadro pinta
                           también los lagos (el Lemán)
     detalle               … (29-12) con «debajo»: true, el recuadro va en una franja bajo el mapa y no encima de él (de «en» solo
                           cuenta el primer número, su sitio a lo ancho): para cuando taparía trayectos o rótulos (Rousseau)
     agrupar               (opcional, con «detalle») true: en el mapa general, las paradas de cada recuadro son un solo nudo con sus
                           números, y los trayectos van de nudo a nudo; los de dentro de un recuadro se dibujan solo en él
     fronteras             año de las fronteras del mapa: las de la época del pensador, no las de hoy. Qué formaba cada
                           estado ese año está en tools/fronteras_epoca.js (si el año no está allí, hay que añadirlo).
                           La ficha lo dice («Fronteras de 1880»); lo que haga falta aclarar va en «nota».
                           Un año antes de Cristo va con signo menos (-387) y la ficha dice «Hacia 387 a. C.»
     detalle               … con «internos»: true, el recuadro traza además los estados de dentro (Prusia, Sajonia…)
     rotulos               los nombres del mapa, con el nombre DE LA ÉPOCA («Imperio alemán», no «Alemania»); el texto no
                           va en la imagen: lo pone lugaresview.js. tipo: "pais", "menor" (país pequeño, letra menor),
                           "interno" (estado de dentro de otro), "pueblo" (pueblos sin Estado, en la tierra sin color:
                           cursiva gris) o "mar"; det: true si va en el recuadro ampliado;
                           partir: true si el nombre es largo y va en dos líneas
     lagoMin               (opcional) superficie mínima, en unidades del dibujo, de los lagos que se pintan en el mapa
                           general (si no, 1,2): para un mapa pequeño de una tierra de muchos lagos
     internos              true: el mapa general traza también los estados de dentro (en línea de puntos)
     ciudades              (opcional) puntos sueltos [lon, lat], sin número ni nombre: las ciudades de un poder en tierra
                           de otro (las polis griegas de Asia Menor, Italia o Tracia). El nombre va solo en el comentario
     leyenda               (opcional) lo que significa cada color, en HTML bajo el mapa: { t, tono } con el tono del
                           estado en tools/fronteras_epoca.js (0: la tierra sin color) o { t, ciudad: true } para los
                           puntos de «ciudades»; con «trama» (el tono de otro estado), la muestra lleva además
                           sus rayas, como el estado que la lleva en el mapa. build_mapa.js avisa si la leyenda no casa con el mapa
     ruta                  solo si volvió a algún sitio: los números de las paradas en el orden real del viaje, con
                           repeticiones ([1, 2, 3, 2, 4]). Sin «ruta», la línea une las paradas por su orden
     curvas                (opcional) la comba de un tramo, si su arco pasa por debajo del número de otra parada:
                           { "1>2": -0.25 } (de la parada 1 a la 2; la de siempre es 0.1; negativo: hacia el otro lado)
     paradas               en orden de llegada; el número es su posición. lugar, fechas, t (qué hizo o escribió allí),
                           lon, lat reales; det: true si se dibuja en el recuadro ampliado
     sinRuta, sinFronteras (15-11) para un mapa de VARIOS pensadores (los presocráticos): sin línea de viaje y sin
                           fronteras (ni de época ni de hoy: solo tierra, mar y rótulos de tipo "region")
     biografia             (en cada parada de un mapa de varios) las claves de BIOGRAFIAS de quienes nacieron o enseñaron
                           allí: en su ficha sale este mapa con esa ciudad elegida. Se llama así porque ese campo no se traduce
     grupos                (opcional) botones por escuela bajo el mapa: { t: nombre, paradas: [números], d: una frase };
                           al pulsar uno, solo quedan a la vista sus ciudades
     zonas                 (opcional) regiones rayadas: { tipo: "h" (horizontal) o "d" (diagonal), poly: [[lon, lat]…] }
     grupos[].viajes       flechas en granate que salen al pulsar el grupo: { de, a: número de parada o [lon, lat], dudoso, comba }
     anio (en una parada)  su año (negativo: antes de Cristo), para la línea del tiempo de un mapa con «grupos»;
                           anioGrupo: { "índice del grupo": año } si con ese grupo pulsado cuenta otro año (Samos: Pitágoras
                           hacia el 570, Meliso hacia el 440)
   Un mapa se pone también en la teoría con <div class="lg-teoria" data-lug="clave"></div> (lugaresEn, en lugaresview.js).
   Los textos de «t» pueden llevar <em> para los títulos de obras. */
const LUGARES = {
 "nietzsche": {
  "titulo": "Los lugares de Nietzsche",
  "intro": "Nietzsche nació y murió en el centro de Alemania, pero pensó en camino. Tras dejar su cátedra de Basilea pasó diez años sin casa fija, buscando el clima que su salud toleraba: los veranos en los Alpes y los inviernos junto al Mediterráneo.",
  "nota": "La línea une las paradas por orden de llegada. Entre 1881 y 1888 no hubo un solo camino: cada año iba y venía entre los Alpes y la costa.",
  "notaFronteras": "Las fronteras son las de 1880. Cuando Nietzsche nació no existían ni el Imperio alemán (1871) ni el Reino de Italia (1861): Röcken y Naumburg pertenecían al reino de Prusia, y Leipzig, al de Sajonia.",
  "marco": [4.4, 42.95, 14.3, 52.05],
  "fronteras": 1880,
  "detalle": { "marco": [10.95, 50.78, 12.75, 51.52], "en": [0.585, 0.2], "ancho": 0.4, "internos": true },
  "rotulos": [
   { "t": "Imperio alemán", "tipo": "pais", "lon": 8.35, "lat": 50.0 },
   { "t": "Francia", "tipo": "pais", "lon": 5.6, "lat": 47.35 },
   { "t": "Suiza", "tipo": "pais", "lon": 8.1, "lat": 46.82 },
   { "t": "Reino de Italia", "tipo": "pais", "lon": 10.9, "lat": 44.95 },
   { "t": "Austria-Hungría", "tipo": "pais", "lon": 12.45, "lat": 47.2 },
   { "t": "Bélgica", "tipo": "pais", "lon": 5.1, "lat": 50.55 },
   { "t": "Países Bajos", "tipo": "pais", "lon": 5.3, "lat": 51.75 },
   { "t": "Luxemburgo", "tipo": "menor", "lon": 6.1, "lat": 49.75 },
   { "t": "Prusia", "tipo": "interno", "lon": 11.45, "lat": 51.4, "det": true },
   { "t": "Sajonia", "tipo": "interno", "lon": 12.5, "lat": 51.05, "det": true },
   { "t": "Ducados turingios", "tipo": "interno", "lon": 12.0, "lat": 50.93, "det": true },
   { "t": "Mar de Liguria", "tipo": "mar", "lon": 8.75, "lat": 43.55 }
  ],
  "paradas": [
   { "lugar": "Röcken", "fechas": "1844-1850", "lon": 12.131, "lat": 51.241, "det": true,
     "t": "Nace el 15 de octubre de 1844 en la casa parroquial: su padre es el pastor luterano del pueblo. El padre muere en 1849 y, al año siguiente, la familia se traslada a Naumburg. En Röcken está enterrado." },
   { "lugar": "Naumburg y Pforta", "fechas": "1850-1864", "lon": 11.810, "lat": 51.152, "det": true,
     "t": "Infancia en Naumburg, con su madre y su hermana. De 1858 a 1864 estudia interno en la escuela de Pforta, a pocos kilómetros, donde recibe una sólida formación en lenguas clásicas. Tras su colapso, su madre lo cuidará en Naumburg de 1890 a 1897." },
   { "lugar": "Bonn", "fechas": "1864-1865", "lon": 7.100, "lat": 50.735,
     "t": "Empieza en la universidad Teología y Filología clásica; pronto abandona la Teología. Al cabo de un año sigue a su profesor Friedrich Ritschl a Leipzig." },
   { "lugar": "Leipzig", "fechas": "1865-1869", "lon": 12.375, "lat": 51.340, "det": true,
     "t": "Estudia Filología clásica con Ritschl. En 1865 descubre en una librería de viejo <em>El mundo como voluntad y representación</em>, de Schopenhauer, y en noviembre de 1868 conoce a Richard Wagner." },
   { "lugar": "Basilea", "fechas": "1869-1879", "lon": 7.588, "lat": 47.558,
     "t": "Con 24 años, y sin haberse doctorado todavía, es nombrado profesor de Filología clásica de la universidad. Escribe <em>El nacimiento de la tragedia</em> (1872) y <em>Humano, demasiado humano</em> (1878). En 1879 deja la cátedra por enfermedad y empieza su vida errante." },
   { "lugar": "Génova", "fechas": "inviernos de 1880 a 1883", "lon": 8.934, "lat": 44.407,
     "t": "Su primer refugio de invierno junto al Mediterráneo. Aquí termina <em>Aurora</em> (1881) y escribe <em>La gaya ciencia</em> (1882); en la cercana Rapallo compone, en enero de 1883, la primera parte de <em>Así habló Zaratustra</em>." },
   { "lugar": "Sils-Maria", "fechas": "veranos de 1881 y de 1883 a 1888", "lon": 9.764, "lat": 46.429,
     "t": "Siete veranos en la Alta Engadina, a 1800 metros de altitud. En agosto de 1881, paseando junto al lago de Silvaplana, concibe la idea del eterno retorno. Aquí escribe la segunda parte de <em>Así habló Zaratustra</em> (1883) y <em>La genealogía de la moral</em> (1887)." },
   { "lugar": "Niza", "fechas": "inviernos de 1883 a 1888", "lon": 7.266, "lat": 43.703,
     "t": "Cinco inviernos seguidos en la Costa Azul. Aquí termina la tercera parte de <em>Así habló Zaratustra</em> (1884) y trabaja en <em>Más allá del bien y del mal</em> (1886)." },
   { "lugar": "Turín", "fechas": "1888-1889", "lon": 7.687, "lat": 45.070,
     "t": "Pasa aquí la primavera y el otoño de 1888, su último año de trabajo: escribe <em>El caso Wagner</em> y <em>Ecce homo</em>, y termina <em>El Anticristo</em>. En los primeros días de enero de 1889 sufre el colapso mental del que ya no se recuperará." },
   { "lugar": "Weimar", "fechas": "1897-1900", "lon": 11.329, "lat": 50.979, "det": true,
     "t": "Tras el colapso es internado en una clínica de Basilea y después en la de Jena (1889-1890); luego vive al cuidado de su madre en Naumburg. Muerta ella, en 1897 su hermana Elisabeth lo lleva a Weimar, a la sede del Archivo Nietzsche. Muere el 25 de agosto de 1900." }
  ]
 },
 "marx": {
  "titulo": "Los lugares de Marx",
  "intro": "Marx nació prusiano y murió apátrida. La censura y las expulsiones lo llevaron de Prusia a París, de París a Bruselas y, tras la revolución de 1848, a Londres, donde pasó exiliado la segunda mitad de su vida.",
  "nota": "La línea sigue el orden del viaje. A Colonia y a París volvió: en 1848 fue de Bruselas a Colonia, tras unas semanas en París, y en 1849, de Colonia a París y de allí a Londres.",
  "notaFronteras": "Las fronteras son las de 1849. Alemania no existía como Estado: había una Confederación Germánica, una liga de unos cuarenta estados soberanos encabezada por Austria y Prusia. Tréveris, Bonn y Colonia pertenecían desde 1815 al reino de Prusia, cuyo territorio estaba partido en dos. Los demás estados alemanes (Hannover, Sajonia, Baviera, Wurtemberg…) van aquí en un mismo color, separados por líneas de puntos.",
  "marco": [-1.1, 47.9, 15.6, 54.5],
  "fronteras": 1849,
  "internos": true,
  "detalle": { "marco": [6.4, 50.58, 7.3, 51.08], "en": [0.21, 0.03], "ancho": 0.17 },
  "ruta": [1, 2, 3, 4, 5, 6, 4, 5, 7],
  "rotulos": [
   { "t": "Reino de Prusia", "tipo": "pais", "lon": 12.3, "lat": 53.15, "partir": true },
   { "t": "Prusia", "tipo": "pais", "lon": 8.0, "lat": 51.75 },
   { "t": "Francia", "tipo": "pais", "lon": 4.6, "lat": 48.5 },
   { "t": "Reino Unido", "tipo": "pais", "lon": 0.35, "lat": 52.75, "partir": true },
   { "t": "Bélgica", "tipo": "pais", "lon": 4.6, "lat": 50.4 },
   { "t": "Países Bajos", "tipo": "pais", "lon": 5.65, "lat": 52.4, "partir": true },
   { "t": "Luxemburgo", "tipo": "menor", "lon": 5.6, "lat": 49.26 },
   { "t": "Imperio austriaco", "tipo": "pais", "lon": 13.9, "lat": 49.6, "partir": true },
   { "t": "Hannover", "tipo": "interno", "lon": 9.5, "lat": 52.8 },
   { "t": "Sajonia", "tipo": "interno", "lon": 13.2, "lat": 51.0 },
   { "t": "Baviera", "tipo": "interno", "lon": 11.5, "lat": 49.0 },
   { "t": "Wurtemberg", "tipo": "interno", "lon": 9.2, "lat": 48.5 },
   { "t": "Mar del Norte", "tipo": "mar", "lon": 6.7, "lat": 54.1 },
   { "t": "Canal de la Mancha", "tipo": "mar", "lon": 0.1, "lat": 50.45, "partir": true }
  ],
  "paradas": [
   { "lugar": "Tréveris", "fechas": "1818-1835", "lon": 6.641, "lat": 49.757,
     "t": "Nace el 5 de mayo de 1818, hijo de un abogado de origen judío convertido al protestantismo. Estudia en el instituto de la ciudad hasta 1835. Aquí conoce a Jenny von Westphalen, con quien se casará en 1843." },
   { "lugar": "Bonn", "fechas": "1835-1836", "lon": 7.099, "lat": 50.734, "det": true,
     "t": "Empieza Derecho en la universidad. Pasa un año de vida estudiantil más que de estudio, y su padre lo manda a continuar la carrera en Berlín." },
   { "lugar": "Berlín", "fechas": "1836-1841", "lon": 13.405, "lat": 52.520,
     "t": "Deja el Derecho por la Filosofía y se une a los jóvenes hegelianos. En 1841 se doctora con una tesis sobre Demócrito y Epicuro: la presenta en la Universidad de Jena, sin pasar por ella. Le atrae que en Epicuro el átomo pueda desviarse: un materialismo que deja sitio a la libertad." },
   { "lugar": "Colonia", "fechas": "1842-1843 y 1848-1849", "lon": 6.958, "lat": 50.938, "det": true,
     "t": "Dirige la <em>Gaceta Renana</em> (<em>Rheinische Zeitung</em>), un diario liberal que el Gobierno prusiano prohíbe en 1843. Escribe allí sobre los pobres castigados por recoger leña y sobre los viñadores del Mosela, su primer encuentro con los conflictos económicos. Vuelve con la revolución de 1848 y funda la <em>Nueva Gaceta Renana</em>; en mayo de 1849 lo expulsan de Prusia, y el último número sale impreso en tinta roja." },
   { "lugar": "París", "fechas": "1843-1845 y 1849", "lon": 2.352, "lat": 48.857,
     "t": "Recién casado, llega para publicar una revista con Arnold Ruge. Escribe los <em>Manuscritos económico-filosóficos</em> (1844) y, ese mismo año, comienza su amistad con Friedrich Engels. Francia lo expulsa en 1845, a petición de Prusia; en 1849 vuelve unos meses, camino de Londres." },
   { "lugar": "Bruselas", "fechas": "1845-1848", "lon": 4.352, "lat": 50.847,
     "t": "Aquí escribe las <em>Tesis sobre Feuerbach</em> (1845) y, con Engels, <em>La ideología alemana</em> y el <em>Manifiesto comunista</em>, que se publica en Londres en febrero de 1848. Días después estalla la revolución en París, y Bélgica lo expulsa." },
   { "lugar": "Londres", "fechas": "1849-1883", "lon": -0.128, "lat": 51.507,
     "t": "Su exilio definitivo: más de treinta años, muchos de ellos en la pobreza y con la ayuda económica de Engels. Estudia economía en la biblioteca del Museo Británico y publica el primer libro de <em>El capital</em> (1867). Muere el 14 de marzo de 1883 y está enterrado en el cementerio de Highgate." }
  ]
 },
 "descartes": {
  "titulo": "Los lugares de Descartes",
  "intro": "Descartes nació en Francia, pero escribió casi toda su obra en las Provincias Unidas, la república holandesa donde vivió veinte años buscando tranquilidad y libertad para pensar. Antes había recorrido media Europa como soldado y como viajero; al final aceptó la invitación de la reina Cristina de Suecia y murió en Estocolmo, a los pocos meses de llegar.",
  "nota": "La línea une las paradas por orden de llegada y simplifica mucho. Entre 1620 y 1625 Descartes viajó sin residencia fija por Alemania, Francia e Italia, y en las Provincias Unidas cambió a menudo de casa (Franeker, Deventer, Utrecht, Santpoort…): aquí solo se señalan tres de sus residencias. Las fechas del colegio y el lugar exacto de la noche de los sueños no se conocen con seguridad.",
  "notaFronteras": "Las fronteras son las de 1648, el año de la Paz de Westfalia. Alemania no existía como Estado: el Sacro Imperio Romano Germánico era un mosaico de más de trescientos principados, obispados y ciudades libres; aquí va en un solo color, con algunos de sus estados mayores separados por líneas de puntos. Holanda era la provincia principal de una república, las Provincias Unidas; los Países Bajos del sur, el Franco Condado y Milán (los tres, en un mismo color) eran del rey de España. Francia era más pequeña que hoy: le faltaban Lorena, Estrasburgo y el Artois.",
  "marco": [-4.8, 45.35, 20.8, 60.7],
  "fronteras": 1648,
  "lagoMin": 5,
  "internos": true,
  "detalle": { "marco": [3.75, 51.2, 6.5, 52.95], "en": [0.03, 0.02], "ancho": 0.39, "internos": true },
  "rotulos": [
   { "t": "Reino de Francia", "tipo": "pais", "lon": 2.9, "lat": 47.6, "partir": true },
   { "t": "Sacro Imperio Romano Germánico", "tipo": "pais", "lon": 10.6, "lat": 51.9, "partir": true },
   { "t": "Inglaterra", "tipo": "pais", "lon": -1.4, "lat": 52.4 },
   { "t": "Países Bajos españoles", "tipo": "menor", "lon": 4.3, "lat": 50.6, "partir": true },
   { "t": "Franco Condado", "tipo": "menor", "lon": 5.8, "lat": 47.3, "partir": true },
   { "t": "Confederación Suiza", "tipo": "menor", "lon": 8.8, "lat": 46.85, "partir": true },
   { "t": "Saboya", "tipo": "menor", "lon": 6.85, "lat": 45.85 },
   { "t": "Milán", "tipo": "menor", "lon": 9.0, "lat": 45.75 },
   { "t": "Venecia", "tipo": "menor", "lon": 11.9, "lat": 45.85 },
   { "t": "Dinamarca-Noruega", "tipo": "pais", "lon": 9.0, "lat": 57.85, "partir": true },
   { "t": "Suecia", "tipo": "pais", "lon": 14.7, "lat": 58.0 },
   { "t": "Polonia-Lituania", "tipo": "pais", "lon": 17.6, "lat": 52.6, "partir": true },
   { "t": "Reino de Hungría", "tipo": "menor", "lon": 18.05, "lat": 48.5, "partir": true },
   { "t": "Imperio otomano", "tipo": "menor", "lon": 18.1, "lat": 46.65, "partir": true },
   { "t": "Baviera", "tipo": "interno", "lon": 12.3, "lat": 48.05 },
   { "t": "Sajonia", "tipo": "interno", "lon": 13.5, "lat": 50.95 },
   { "t": "Brandeburgo", "tipo": "interno", "lon": 13.2, "lat": 52.5 },
   { "t": "Pomerania", "tipo": "interno", "lon": 15.6, "lat": 53.75 },
   { "t": "Bohemia", "tipo": "interno", "lon": 14.8, "lat": 49.8 },
   { "t": "Austria", "tipo": "interno", "lon": 14.6, "lat": 47.5 },
   { "t": "Lorena", "tipo": "interno", "lon": 6.2, "lat": 48.75 },
   { "t": "Mar del Norte", "tipo": "mar", "lon": 2.9, "lat": 53.55 },
   { "t": "Mar Báltico", "tipo": "mar", "lon": 17.6, "lat": 55.7 },
   { "t": "Canal de la Mancha", "tipo": "mar", "lon": -1.6, "lat": 50.0, "partir": true },
   { "t": "Provincias Unidas", "tipo": "pais", "lon": 5.75, "lat": 52.2, "partir": true, "det": true },
   { "t": "Holanda", "tipo": "interno", "lon": 4.75, "lat": 51.95, "det": true },
   { "t": "Zuiderzee", "tipo": "mar", "lon": 5.42, "lat": 52.57, "det": true }
  ],
  "paradas": [
   { "lugar": "La Haye en Touraine", "fechas": "1596", "lon": 0.700, "lat": 46.972,
     "t": "Nace el 31 de marzo de 1596, en una familia de la pequeña nobleza: su padre es consejero del Parlamento de Bretaña. Su madre muere al año siguiente y lo cría su abuela. El pueblo se llama hoy Descartes, en su honor." },
   { "lugar": "La Flèche", "fechas": "1607-1615", "lon": -0.075, "lat": 47.699,
     "t": "Estudia unos ocho años en el colegio de los jesuitas, fundado por Enrique IV y uno de los más célebres de Europa. De lo que aprende allí solo le convencen las matemáticas, «por la certeza y evidencia de sus razones». En 1616 se licencia en Derecho en la Universidad de Poitiers." },
   { "lugar": "Breda", "fechas": "1618-1619", "lon": 4.776, "lat": 51.589, "det": true,
     "t": "Se alista como voluntario en el ejército protestante de Mauricio de Nassau. En noviembre de 1618 conoce al científico holandés Isaac Beeckman, que despierta su interés por aplicar las matemáticas a la física; para él escribe su primera obra, el <em>Compendio de música</em>." },
   { "lugar": "Neuburg del Danubio", "fechas": "invierno de 1619-1620", "lon": 11.181, "lat": 48.737,
     "t": "Al comienzo de la guerra de los Treinta Años sirve en el ejército católico del duque de Baviera y pasa el invierno encerrado en una habitación caldeada por una estufa. La noche del 10 al 11 de noviembre de 1619 tiene tres sueños que interpreta como la llamada a fundar una ciencia nueva, con un método único. La tradición sitúa la escena aquí, en Neuburg; otros, cerca de Ulm." },
   { "lugar": "París", "fechas": "1625-1628", "lon": 2.352, "lat": 48.857,
     "t": "Tras varios años de viajes, el último por Italia, se instala en París. Frecuenta al padre Mersenne, que será su corresponsal y su enlace con los sabios de Europa, y trabaja en óptica y matemáticas. Escribe, sin llegar a terminarlas, las <em>Reglas para la dirección del espíritu</em>, y decide retirarse a un país donde pueda pensar en paz." },
   { "lugar": "Ámsterdam", "fechas": "1629-1635", "lon": 4.893, "lat": 52.373, "det": true,
     "t": "A finales de 1628 se traslada a las Provincias Unidas, donde vivirá veinte años. Tras unos meses en Franeker reside sobre todo en Ámsterdam: estudia anatomía y escribe <em>El mundo</em>, un tratado de física que defiende el movimiento de la Tierra. En 1633, al saber que Galileo ha sido condenado en Roma, renuncia a publicarlo." },
   { "lugar": "Leiden", "fechas": "1636-1637 y 1640-1643", "lon": 4.497, "lat": 52.160, "det": true,
     "t": "Aquí se imprime en 1637, en francés y sin nombre de autor, el <em>Discurso del método</em>, con tres ensayos científicos: la <em>Dióptrica</em>, los <em>Meteoros</em> y la <em>Geometría</em>. Vuelve en 1640 y, desde el cercano castillo de Endegeest, ve publicadas en París las <em>Meditaciones metafísicas</em> (1641). Son también los años de su disputa con Voetius, teólogo de Utrecht, que lo acusa de ateísmo." },
   { "lugar": "Egmond", "fechas": "1643-1649", "lon": 4.654, "lat": 52.610, "det": true,
     "t": "Sus años más tranquilos, en dos aldeas de la costa de Holanda. Publica <em>Los principios de la filosofía</em> (1644), dedicados a la princesa Isabel de Bohemia; de las cartas que se cruza con ella nace <em>Las pasiones del alma</em> (1649). Desde aquí hace tres viajes a Francia." },
   { "lugar": "Estocolmo", "fechas": "1649-1650", "lon": 18.069, "lat": 59.329,
     "t": "Llega en octubre de 1649, invitado por la reina Cristina de Suecia, que quiere recibir sus lecciones de filosofía a las cinco de la mañana, en pleno invierno. A los pocos meses enferma de pulmonía y muere el 11 de febrero de 1650. Sus restos se trasladaron a París años después." }
  ]
 },
 "hume": {
  "titulo": "Los lugares de Hume",
  "intro": "Hume nació y murió en Edimburgo, pero los años decisivos los pasó fuera: escribió su primera obra en un pueblo de Francia, la publicó en Londres y, ya famoso, fue diplomático en París, donde los salones lo recibieron como a una celebridad. Entre viaje y viaje volvía siempre a Escocia.",
  "nota": "La línea sigue el orden del viaje y simplifica mucho. Las largas temporadas en Ninewells, la finca familiar cerca de la frontera inglesa, van aquí con Edimburgo. Faltan, entre otros, el año que pasó en Reims (1734-1735), el que fue preceptor de un joven marqués cerca de Londres (1745-1746) y la expedición militar a la costa de Bretaña en la que hizo de secretario del general St. Clair (1746). En 1748, camino de Turín, la misión diplomática pasó por La Haya y por Viena.",
  "notaFronteras": "Las fronteras son las de hacia 1760, en plena guerra de los Siete Años. Inglaterra y Escocia formaban desde 1707 un solo reino, Gran Bretaña, que tenía el mismo rey que Irlanda. Alemania e Italia no existían como estados: el Sacro Imperio Romano Germánico (aquí en un solo color) reunía cientos de principados, entre ellos Prusia y Austria, y Turín era la capital del reino de Cerdeña, de la casa de Saboya. Los Países Bajos del sur, la Bélgica de hoy, eran de Austria.",
  "marco": [-7.2, 44.2, 10.6, 57.0],
  "fronteras": 1760,
  "ruta": [1, 2, 3, 4, 1, 5, 1, 6, 4, 1],
  "curvas": { "1>6": -0.3 },
  "rotulos": [
   { "t": "Reino de Gran Bretaña", "tipo": "pais", "lon": -1.3, "lat": 53.0, "partir": true },
   { "t": "Irlanda", "tipo": "menor", "lon": -6.75, "lat": 53.55 },
   { "t": "Reino de Francia", "tipo": "pais", "lon": 2.6, "lat": 46.6, "partir": true },
   { "t": "Provincias Unidas", "tipo": "menor", "lon": 5.6, "lat": 52.3, "partir": true },
   { "t": "Países Bajos austriacos", "tipo": "menor", "lon": 4.6, "lat": 50.55, "partir": true },
   { "t": "Sacro Imperio Romano Germánico", "tipo": "pais", "lon": 7.5, "lat": 49.3, "partir": true },
   { "t": "Confederación Suiza", "tipo": "menor", "lon": 8.2, "lat": 46.85, "partir": true },
   { "t": "Reino de Cerdeña", "tipo": "menor", "lon": 7.3, "lat": 44.55 },
   { "t": "Dinamarca", "tipo": "menor", "lon": 9.3, "lat": 56.2 },
   { "t": "Mar del Norte", "tipo": "mar", "lon": 3.0, "lat": 55.3 },
   { "t": "Mar de Irlanda", "tipo": "mar", "lon": -4.85, "lat": 53.85, "partir": true },
   { "t": "Canal de la Mancha", "tipo": "mar", "lon": -2.5, "lat": 50.0, "partir": true },
   { "t": "Golfo de Vizcaya", "tipo": "mar", "lon": -4.5, "lat": 45.6, "partir": true }
  ],
  "paradas": [
   { "lugar": "Edimburgo", "fechas": "1711-1734, 1751-1763 y 1769-1776", "lon": -3.188, "lat": 55.953,
     "t": "Nace el 26 de abril de 1711 (el 7 de mayo, según el calendario de hoy) en una familia de la pequeña nobleza escocesa, y se cría en Ninewells, la finca familiar. Entra muy joven en la universidad, que deja sin terminar. Sus ideas religiosas le cierran la cátedra de Edimburgo (1745) y la de Glasgow (1752). De 1752 a 1757 es bibliotecario de la Facultad de Abogados y escribe la <em>Historia de Inglaterra</em> (1754-1762). Vive aquí sus últimos años, en la Ciudad Nueva, y muere el 25 de agosto de 1776." },
   { "lugar": "Bristol", "fechas": "1734", "lon": -2.588, "lat": 51.454,
     "t": "Tras unos años de estudio solitario que lo dejan agotado, prueba suerte en el comercio: entra como empleado en la casa de un comerciante de azúcar. Aguanta unos meses y decide irse a Francia, donde la vida es barata, para dedicarse solo a la filosofía." },
   { "lugar": "La Flèche", "fechas": "1735-1737", "lon": -0.075, "lat": 47.699,
     "t": "Tras un año en Reims, se instala en este pueblo de Anjou, junto al colegio de los jesuitas en el que había estudiado Descartes, y discute con los padres en su biblioteca. Aquí escribe la mayor parte del <em>Tratado de la naturaleza humana</em>, antes de cumplir los veintiséis años." },
   { "lugar": "Londres", "fechas": "1737-1739 y 1766-1769", "lon": -0.128, "lat": 51.507,
     "t": "Busca editor para el <em>Tratado</em>, que sale sin nombre de autor en 1739 (el último libro, en 1740). Según él mismo, «nació muerto de la imprenta»: apenas tuvo lectores. Vuelve en 1766 desde París con Rousseau, que pronto rompe con él y lo acusa de conspirar en su contra; en 1767-1768 es subsecretario de Estado del Gobierno británico." },
   { "lugar": "Turín", "fechas": "1748", "lon": 7.687, "lat": 45.070,
     "t": "Como secretario del general St. Clair, acompaña una misión diplomática y militar a las cortes de Viena y de Turín, vestido con uniforme de oficial. Mientras está fuera se publica en Londres la obra que rehace la primera parte del <em>Tratado</em>: la que desde 1758 se llama <em>Investigación sobre el entendimiento humano</em>." },
   { "lugar": "París", "fechas": "1763-1766", "lon": 2.352, "lat": 48.857,
     "t": "Llega como secretario del embajador británico, lord Hertford, y en 1765 queda unos meses al frente de la embajada. Los salones lo reciben como a una celebridad, «le bon David», y trata a Diderot, a D'Alembert y al barón d'Holbach. Al volver, en enero de 1766, se lleva a Inglaterra a Rousseau, perseguido en Francia y en Suiza." }
  ]
 },
 "rousseau": {
  "titulo": "Los lugares de Rousseau",
  "intro": "Rousseau firmaba «ciudadano de Ginebra», pero dejó su ciudad a los quince años y vivió casi siempre de paso. Saboya, París y Venecia lo formaron; la condena de sus libros, en 1762, lo convirtió en un fugitivo que fue de Suiza a Inglaterra antes de volver a Francia con un nombre falso.",
  "nota": "La línea sigue el orden del viaje y simplifica mucho. Entre 1730 y 1731 anduvo errante por Suiza y Francia; en 1740-1741 fue preceptor en Lyon, y entre 1767 y 1770, de vuelta en Francia y con el nombre falso de Renou, vivió en Trye, cerca de Gisors, y en el Delfinado, donde se casó con Thérèse en 1768.",
  "notaFronteras": "Las fronteras son las de hacia 1760. Ginebra era una pequeña república independiente, aliada de los cantones suizos, y Neuchâtel, un principado del rey de Prusia, también aliado de los suizos. Saboya, con Annecy y Chambéry, y el Piamonte, con Turín, formaban con la isla de Cerdeña el reino del mismo nombre. Italia y Alemania no existían como estados: Venecia era una república, Milán era de Austria y el Sacro Imperio (aquí en un solo color) reunía cientos de principados.",
  "marco": [-5.7, 44.5, 13.7, 53.7],
  "fronteras": 1760,
  "agrupar": true,
  "detalle": [
   { "marco": [2.0, 48.62, 2.98, 49.347], "en": [0.02, 0], "debajo": true, "ancho": 0.5 },
   { "marco": [5.45, 44.93, 7.95, 47.23], "en": [0.55, 0], "debajo": true, "ancho": 0.43, "lagos": true }
  ],
  "ruta": [1, 2, 3, 2, 4, 5, 6, 5, 1, 5, 7, 8, 9, 10, 5, 11],
  "curvas": { "5>6": 0, "6>5": 0.15, "4>5": 0.06, "1>5": 0.06, "10>5": 0.02 },   // para que los trayectos salgan de París bien separados
  "rotulos": [
   { "t": "Reino de Gran Bretaña", "tipo": "pais", "lon": -3.3, "lat": 51.5, "partir": true },
   { "t": "Reino de Francia", "tipo": "pais", "lon": 3.0, "lat": 45.2, "partir": true },
   { "t": "Provincias Unidas", "tipo": "menor", "lon": 5.7, "lat": 52.4, "partir": true },
   { "t": "Países Bajos austriacos", "tipo": "menor", "lon": 4.6, "lat": 50.6, "partir": true },
   { "t": "Sacro Imperio Romano Germánico", "tipo": "pais", "lon": 10.4, "lat": 50.0, "partir": true },
   { "t": "Confederación Suiza", "tipo": "menor", "lon": 7.2, "lat": 46.62, "partir": true, "det": 2 },
   { "t": "Reino de Cerdeña", "tipo": "menor", "lon": 7.2, "lat": 45.75, "partir": true, "det": 2 },
   { "t": "Milán", "tipo": "menor", "lon": 9.25, "lat": 45.45 },
   { "t": "República de Venecia", "tipo": "menor", "lon": 10.75, "lat": 44.98, "partir": true },
   { "t": "Mar del Norte", "tipo": "mar", "lon": 3.4, "lat": 53.4 },
   { "t": "Canal de la Mancha", "tipo": "mar", "lon": -1.8, "lat": 50.1, "partir": true }
  ],
  "paradas": [
   { "lugar": "Ginebra", "det": 2, "fechas": "1712-1728 y 1754", "lon": 6.146, "lat": 46.204,
     "t": "Nace el 28 de junio de 1712, hijo de un relojero; su madre muere a los pocos días. Su padre le enseña a leer con novelas y con Plutarco, y cuando tiene que huir de la ciudad tras una pelea, el niño queda al cuidado de un pastor en el pueblo de Bossey. Es aprendiz de grabador hasta que, a los quince años, vuelve de un paseo, encuentra cerradas las puertas de la ciudad y decide no regresar. En 1754 vuelve, recupera la fe calvinista y su condición de ciudadano de Ginebra." },
   { "lugar": "Annecy", "det": 2, "fechas": "1728-1730", "lon": 6.129, "lat": 45.899,
     "t": "Un párroco lo manda a casa de Françoise-Louise de Warens, una dama convertida al catolicismo que acoge a jóvenes protestantes. Será su protectora y, años después, su amante; él la llama «mamá». Vive con ella, entre idas y venidas, hasta 1730." },
   { "lugar": "Turín", "det": 2, "fechas": "1728-1729", "lon": 7.687, "lat": 45.070,
     "t": "Madame de Warens lo envía al hospicio de catecúmenos, donde abjura del calvinismo y se hace católico. Después sirve como lacayo en casas nobles. En las <em>Confesiones</em> cuenta que robó una cinta y acusó del robo a una criada inocente: un remordimiento que no lo dejó nunca." },
   { "lugar": "Chambéry (Les Charmettes)", "det": 2, "fechas": "1731-1740", "lon": 5.928, "lat": 45.556,
     "t": "Vuelve con madame de Warens, que vive ahora en Chambéry, la capital de Saboya. En Les Charmettes, una casa de campo a las afueras en la que vive desde 1735 o 1736, pasa los años que llamó los más felices de su vida y se forma solo, leyendo filosofía, ciencias y música." },
   { "lugar": "París", "fechas": "1742-1743, 1744-1756 y 1770-1778", "lon": 2.352, "lat": 48.857, "det": true,
     "t": "Llega con un sistema nuevo para escribir la música, que la Academia de Ciencias no acepta. Vive de copiar partituras, conoce a Thérèse Levasseur, su compañera hasta la muerte (los cinco hijos que tienen los deja en el hospicio), y entra en el círculo de Diderot: escribe los artículos de música de la <em>Enciclopedia</em>. Se hace famoso con el <em>Discurso sobre las ciencias y las artes</em> (1750) y publica el <em>Discurso sobre el origen de la desigualdad</em> (1755). Vuelve en 1770 y pasa sus últimos años copiando música y escribiendo las <em>Ensoñaciones del paseante solitario</em>." },
   { "lugar": "Venecia", "fechas": "1743-1744", "lon": 12.338, "lat": 45.434,
     "t": "Trabaja como secretario del embajador de Francia, el conde de Montaigu. Descubre la música italiana, que defenderá frente a la francesa. Tras un año de peleas con el embajador, que no le paga, se marcha. Aquí, según las <em>Confesiones</em>, concibe una gran obra sobre las instituciones políticas, de la que saldrá <em>El contrato social</em>." },
   { "lugar": "Montmorency", "fechas": "1756-1762", "lon": 2.322, "lat": 48.989, "det": true,
     "t": "Madame d'Épinay le presta una casita en el bosque, el Ermitage; tras romper con ella y con Diderot, se instala en el pueblo. Son sus años más fecundos: <em>Julia, o la nueva Eloísa</em> (1761), <em>El contrato social</em> y el <em>Emilio</em> (1762). El Parlamento de París condena el <em>Emilio</em> por sus ideas religiosas y ordena detenerlo: el 9 de junio de 1762 huye a Suiza." },
   { "lugar": "Môtiers", "det": 2, "fechas": "1762-1765", "lon": 6.611, "lat": 46.911,
     "t": "Ginebra también condena sus libros, y Berna lo echa de su territorio. Se refugia en este pueblo del principado de Neuchâtel, cuyo soberano es el rey de Prusia, Federico II. Escribe las <em>Cartas escritas desde la montaña</em> (1764) contra las autoridades de Ginebra. En septiembre de 1765, tras un sermón contra él, los vecinos apedrean su casa de noche." },
   { "lugar": "Isla de San Pedro", "det": 2, "fechas": "1765", "lon": 7.181, "lat": 47.083,
     "t": "Pasa seis semanas en esta isla del lago de Biel, entonces de Berna: según la quinta de las <em>Ensoñaciones</em>, los días más felices de su vida, herborizando y dejándose llevar en barca. Berna lo expulsa en octubre." },
   { "lugar": "Wootton", "fechas": "1766-1767", "lon": -1.835, "lat": 52.998,
     "t": "Hume lo trae a Inglaterra en enero de 1766 y le consigue una pensión del rey. Se instala en una casa de campo de Staffordshire, Wootton Hall, y empieza las <em>Confesiones</em>. Convencido de que Hume y sus amigos conspiran contra él, rompe con él en público, y en mayo de 1767 vuelve a Francia." },
   { "lugar": "Ermenonville", "fechas": "1778", "lon": 2.695, "lat": 49.126, "det": true,
     "t": "En mayo de 1778 acepta la invitación del marqués de Girardin a su parque de Ermenonville, al norte de París. Muere allí el 2 de julio, y lo entierran en la isla de los Álamos, en medio del lago. En 1794, la Revolución lleva sus restos al Panteón de París." }
  ]
 },
 "platon": {
  "titulo": "Los lugares de Platón",
  "intro": "Platón fue ateniense toda su vida, pero salió de su ciudad para aprender y para intentar llevar la filosofía al gobierno. Tras la muerte de Sócrates se refugió en la vecina Mégara; hacia los cuarenta años viajó al sur de Italia y a Sicilia, adonde volvió dos veces, ya mayor, con la esperanza de educar a un tirano. Su mundo no era un país: lo formaban cientos de ciudades griegas independientes, repartidas por las costas del Mediterráneo, de Sicilia a Asia Menor.",
  "nota": "La línea sigue el primer viaje: de los otros dos a Siracusa, de ida y vuelta desde Atenas, no se dibuja el camino. Casi todas las fechas son aproximadas. La estancia en Mégara y la venta como esclavo en Egina las cuentan biógrafos muy posteriores, como Diógenes Laercio; los viajes a Sicilia, la «Carta VII», cuya autenticidad se discute. Los mismos biógrafos hablan de viajes a Cirene y a Egipto, que son dudosos y no se dibujan.",
  "notaFronteras": "El mapa enseña quién mandaba dónde hacia el 387 a. C., el año de la Paz del Rey. El color de las polis griegas no es un Estado: eran cientos de ciudades independientes, aliadas o enfrentadas según el momento (Atenas, Esparta, Tebas, Corinto…). Jonia y las demás ciudades griegas de Asia Menor estaban entonces bajo el rey persa. Sicilia se la repartían Cartago y Siracusa, cuyo tirano, Dionisio I, dominaba también la punta de Italia; Macedonia era todavía un reino pequeño. Los puntos son ciudades griegas en tierras de otros pueblos. En la Antigüedad no había fronteras trazadas: los límites son orientativos.",
  "marco": [11.2, 33.6, 30.0, 42.4],
  "fronteras": -387,
  "detalle": { "marco": [22.92, 37.52, 24.02, 38.2], "en": [0.25, 0.648], "ancho": 0.26 },
  "ruta": [1, 2, 1, 3, 4, 5, 1],
  "rotulos": [
   { "t": "Imperio persa", "tipo": "pais", "lon": 28.4, "lat": 39.05, "partir": true },
   { "t": "Polis griegas", "tipo": "pais", "lon": 22.5, "lat": 39.5, "partir": true },
   { "t": "Macedonia", "tipo": "menor", "lon": 22.2, "lat": 40.72 },
   { "t": "Cartago", "tipo": "menor", "lon": 12.7, "lat": 37.95 },
   { "t": "Siracusa", "tipo": "menor", "lon": 14.2, "lat": 37.6 },
   { "t": "Pueblos itálicos", "tipo": "pueblo", "lon": 15.3, "lat": 41.2 },
   { "t": "Ilirios", "tipo": "pueblo", "lon": 20.2, "lat": 41.75 },
   { "t": "Epiro", "tipo": "pueblo", "lon": 20.35, "lat": 40.0 },
   { "t": "Tracios", "tipo": "pueblo", "lon": 25.6, "lat": 41.75 },
   { "t": "Mar Egeo", "tipo": "mar", "lon": 25.05, "lat": 38.85 },
   { "t": "Mar Jónico", "tipo": "mar", "lon": 18.6, "lat": 38.75 },
   { "t": "Mar Tirreno", "tipo": "mar", "lon": 13.2, "lat": 39.9 },
   { "t": "Golfo Sarónico", "tipo": "mar", "lon": 23.81, "lat": 37.7, "det": true, "partir": true },
   { "t": "Ática", "tipo": "interno", "lon": 23.88, "lat": 38.12, "det": true }
  ],
  "ciudades": [
   [14.25, 40.84],   // Neápolis (Nápoles)
   [15.15, 40.16],   // Elea
   [16.49, 39.72],   // Turios
   [17.12, 39.08],   // Crotona
   [19.45, 41.32],   // Epidamno
   [19.47, 40.72],   // Apolonia
   [20.98, 39.16],   // Ambracia
   [23.85, 40.82],   // Anfípolis
   [24.97, 40.95],   // Abdera
   [25.52, 40.88],   // Maronea
   [26.08, 40.72],   // Eno
   [26.40, 40.28],   // Sestos
   [27.95, 40.97],   // Perinto
   [28.98, 41.01],   // Bizancio
   [26.69, 40.35],   // Lámpsaco
   [27.88, 40.39],   // Cícico
   [26.75, 38.67],   // Focea
   [26.77, 38.36],   // Clazómenas
   [27.34, 37.94],   // Éfeso
   [27.28, 37.53],   // Mileto
   [27.42, 37.04]    // Halicarnaso
  ],
  "leyenda": [
   { "t": "Polis griegas (ciudades independientes)", "tono": 4 },
   { "t": "Imperio persa", "tono": 2 },
   { "t": "Reino de Macedonia", "tono": 8 },
   { "t": "Cartago", "tono": 9 },
   { "t": "Siracusa (Dionisio I)", "tono": 1 },
   { "t": "Otros pueblos", "tono": 0 },
   { "t": "Ciudad griega en tierra de otros", "ciudad": true }
  ],
  "paradas": [
   { "lugar": "Atenas", "fechas": "h. 427-347 a. C.", "lon": 23.727, "lat": 37.984, "det": true,
     "t": "Nace hacia el 427 a. C., en una familia aristocrática y en plena guerra del Peloponeso. Hacia los veinte años se hace discípulo de Sócrates, cuya condena a muerte, en el 399, lo aparta de la política. Hacia el 387, de vuelta de Sicilia, funda la Academia en un jardín de las afueras: allí enseña cuarenta años, tiene por alumno a Aristóteles y escribe diálogos como el <em>Banquete</em>, el <em>Fedón</em>, la <em>República</em> y el <em>Fedro</em>. Muere en el 347 a. C." },
   { "lugar": "Mégara", "fechas": "399 a. C.", "lon": 23.344, "lat": 37.996, "det": true,
     "t": "Tras la muerte de Sócrates, Platón y otros discípulos se retiran un tiempo a casa de Euclides de Mégara, que también lo había sido. Mégara estaba a un día de camino, pero era otra polis, y del bando de Esparta en la guerra que Atenas acababa de perder. De vuelta en su ciudad escribe sus primeros diálogos, como la <em>Apología de Sócrates</em> y el <em>Critón</em>." },
   { "lugar": "Tarento", "fechas": "h. 388 a. C.", "lon": 17.24, "lat": 40.47,
     "t": "Con unos cuarenta años viaja a la Magna Grecia, el sur de Italia poblado de ciudades griegas, para conocer a los pitagóricos. En Tarento, colonia fundada por espartanos, se hace amigo de Arquitas, matemático y político pitagórico que llegará a gobernar la ciudad. De ellos aprende a ver en las matemáticas el camino hacia lo que no cambia, y comparte su creencia en la inmortalidad del alma." },
   { "lugar": "Siracusa", "fechas": "h. 388, 367 y 361 a. C.", "lon": 15.29, "lat": 37.07,
     "t": "Tres viajes y tres fracasos. En el primero conoce la corte del tirano Dionisio I y gana para la filosofía al joven Dion, cuñado del tirano. Muerto este, Dion lo llama en el 367 para educar a Dionisio II como rey filósofo; pero el nuevo tirano destierra a Dion y retiene a Platón, que vuelve todavía en el 361, sin más éxito, y logra salir gracias a Arquitas. Lo cuenta la <em>Carta VII</em>, atribuida a Platón." },
   { "lugar": "Egina", "fechas": "h. 387 a. C.", "lon": 23.428, "lat": 37.747, "det": true,
     "t": "Según la tradición, Dionisio I, molesto por su franqueza, lo entregó a un embajador espartano, que lo llevó a Egina para venderlo como esclavo. La isla, a la vista de Atenas, era entonces su enemiga y servía de base a la flota de Esparta. Lo compró y lo dejó libre Aníceris de Cirene, y Platón pudo volver a casa. No es seguro que ocurriera." }
  ]
 },
 "aristoteles": {
  "titulo": "Los lugares de Aristóteles",
  "intro": "Aristóteles no era ateniense: nació en Estagira, una pequeña ciudad griega del norte, vecina del reino de Macedonia, y en Atenas vivió siempre como extranjero. Pasó veinte años en la Academia de Platón y otros doce de viaje, por la costa de Asia Menor, la isla de Lesbos y la corte macedonia, antes de volver a Atenas para fundar su propia escuela, el Liceo. Su vida coincide con el ascenso de Macedonia, cuyos reyes, Filipo II y su hijo Alejandro, acabaron mandando sobre toda Grecia.",
  "nota": "Las fechas son las que se suelen dar; las de Aso, Mitilene y la corte macedonia son aproximadas. El número 5 está en Mieza: que las lecciones se dieran allí lo cuenta Plutarco, más de cuatro siglos después. La vuelta a Estagira hacia el 340 a. C. y la reconstrucción de la ciudad a petición suya son tradición: la línea pasa por allí, pero no es seguro.",
  "notaFronteras": "El mapa enseña quién mandaba dónde hacia el 335 a. C., el año en que Aristóteles funda el Liceo. Filipo II había hecho de Macedonia la primera potencia de Grecia: venció a Atenas y a Tebas en Queronea (338 a. C.) y reunió a las polis en la Liga de Corinto. Las rayas significan hegemonía: esas ciudades conservaban sus leyes y su gobierno, pero estaban obligadas a seguir al rey macedonio en la guerra y en la política exterior; Tebas se rebeló y Alejandro la destruyó ese mismo año. Esparta no entró en la Liga, y de las islas cercanas a Asia no consta que lo hicieran. Los tracios, vencidos por Filipo, pagaban tributo a Macedonia. Asia Menor, con sus ciudades griegas, seguía bajo el Imperio persa: al año siguiente Alejandro cruzó el estrecho y la invadió. Los puntos son ciudades griegas en tierras de otros. En la Antigüedad no había fronteras trazadas: los límites son orientativos.",
  "marco": [20.6, 36.0, 28.6, 41.7],
  "fronteras": -335,
  "ruta": [1, 2, 3, 4, 5, 1, 2, 6],
  "curvas": { "1>2": -0.24, "4>5": -0.1, "5>1": -0.12 },   // de Estagira a Atenas, por el mar y sin pasar bajo el 6 (Calcis); de Mitilene a Mieza, sin rozar el 1
  "rotulos": [
   { "t": "Reino de Macedonia", "tipo": "pais", "lon": 22.95, "lat": 41.0, "partir": true },
   { "t": "Imperio persa", "tipo": "pais", "lon": 28.0, "lat": 39.2, "partir": true },
   { "t": "Liga de Corinto", "tipo": "pais", "lon": 22.0, "lat": 39.45, "partir": true },
   { "t": "Esparta", "tipo": "menor", "lon": 22.5, "lat": 36.95 },
   { "t": "Tracios", "tipo": "pueblo", "lon": 26.2, "lat": 41.42 },
   { "t": "Epiro", "tipo": "pueblo", "lon": 20.98, "lat": 39.72 },
   { "t": "Peonios", "tipo": "pueblo", "lon": 21.95, "lat": 41.5 },
   { "t": "Mar Egeo", "tipo": "mar", "lon": 25.0, "lat": 38.2 },
   { "t": "Mar Jónico", "tipo": "mar", "lon": 21.05, "lat": 37.05, "partir": true }
  ],
  "ciudades": [
   [20.98, 39.16],   // Ambracia
   [24.97, 40.95],   // Abdera
   [25.52, 40.88],   // Maronea
   [26.08, 40.72],   // Eno
   [26.40, 40.28],   // Sestos
   [27.95, 40.97],   // Perinto
   [26.69, 40.35],   // Lámpsaco
   [27.88, 40.39],   // Cícico
   [26.92, 39.09],   // Atarneo
   [26.75, 38.67],   // Focea
   [26.77, 38.36],   // Clazómenas
   [27.34, 37.94],   // Éfeso
   [27.28, 37.53],   // Mileto
   [27.42, 37.04]    // Halicarnaso
  ],
  "leyenda": [
   { "t": "Reino de Macedonia", "tono": 8 },
   { "t": "Polis de la Liga de Corinto (hegemonía macedonia)", "tono": 4, "trama": 8 },
   { "t": "Polis griegas fuera de la Liga", "tono": 4 },
   { "t": "Imperio persa", "tono": 2 },
   { "t": "Tracios, sometidos a Macedonia", "tono": 0, "trama": 8 },
   { "t": "Otros pueblos", "tono": 0 },
   { "t": "Ciudad griega en tierra de otros", "ciudad": true }
  ],
  "paradas": [
   { "lugar": "Estagira", "fechas": "384-367 y h. 340-335 a. C.", "lon": 23.795, "lat": 40.592,
     "t": "Nace en el 384 a. C. en esta pequeña ciudad de la Calcídica, fundada por colonos de la isla de Andros. Su padre, Nicómaco, era médico de Amintas III, rey de Macedonia y abuelo de Alejandro: de ahí le viene el trato con la corte. Filipo II arrasó la ciudad en el 348; según la tradición, la reconstruyó a petición de Aristóteles, que habría vivido aquí otra vez antes de volver a Atenas." },
   { "lugar": "Atenas", "fechas": "367-347 y 335-323 a. C.", "lon": 23.727, "lat": 37.984,
     "t": "Llega con diecisiete años para estudiar en la Academia de Platón y se queda veinte, hasta la muerte del maestro. Vuelve en el 335, con Grecia ya bajo el dominio de Macedonia, y funda su escuela en el Liceo, un gimnasio de las afueras; a sus miembros se los llamó «peripatéticos», seguramente por los paseos cubiertos del lugar. De sus lecciones proceden las obras que conservamos, como la <em>Metafísica</em>, la <em>Ética a Nicómaco</em>, la <em>Política</em> y <em>Acerca del alma</em>. Como extranjero, no podía tener en Atenas casa ni tierras propias." },
   { "lugar": "Aso", "fechas": "347-345 a. C.", "lon": 26.337, "lat": 39.49,
     "t": "Muerto Platón, la Academia queda en manos de su sobrino Espeusipo y Aristóteles se marcha a Aso, en la costa de Asia Menor. Lo acoge Hermias, señor de Atarneo y de Aso, que había tenido trato con la Academia y gobernaba casi por su cuenta bajo el rey persa. Aquí reúne a un pequeño grupo de filósofos y se casa con Pitias, sobrina o hija adoptiva de Hermias." },
   { "lugar": "Mitilene (Lesbos)", "fechas": "345-343 a. C.", "lon": 26.555, "lat": 39.105,
     "t": "Pasa a la isla de Lesbos, la tierra de Teofrasto, que será su colaborador y su sucesor al frente del Liceo. Aquí estudia de cerca a los animales, sobre todo a los marinos: muchas observaciones de la <em>Historia de los animales</em> vienen de estas costas y de la laguna de Pirra. Por eso se lo considera el fundador de la biología." },
   { "lugar": "Pela y Mieza", "fechas": "h. 343-340 a. C.", "lon": 22.05, "lat": 40.64,
     "t": "Filipo II lo llama a la corte de Macedonia, en Pela, para que eduque a su hijo Alejandro, que tiene trece años. Según Plutarco, las lecciones se daban en Mieza, un lugar retirado a unos treinta kilómetros de la capital. Duran unos tres años: en el 340 Alejandro empieza a gobernar en ausencia de su padre. De lo que le enseñó no sabemos casi nada." },
   { "lugar": "Calcis (Eubea)", "fechas": "323-322 a. C.", "lon": 23.595, "lat": 38.463,
     "t": "Al morir Alejandro, en el 323, Atenas se levanta contra Macedonia, y Aristóteles, amigo de los macedonios, es acusado de impiedad. Deja el Liceo a Teofrasto y se retira a Calcis, en la isla de Eubea, donde la familia de su madre tenía una casa. Allí muere al año siguiente, de una enfermedad, a los sesenta y dos años." }
  ]
 },
 "presocraticos": {
  "titulo": "Los lugares de los presocráticos",
  "intro": "La filosofía griega no nació en Atenas, sino en las ciudades de la periferia: primero en Jonia, en la costa de Asia Menor, y después en la Magna Grecia, el sur de Italia y Sicilia, adonde llegaron muchos jonios huyendo de los persas. Eran puertos y colonias, abiertos al comercio y a otras culturas. El mapa sigue a los presocráticos ciudad a ciudad, más o menos por orden de aparición.",
  "nota": "Cada número es una ciudad: la de nacimiento de un pensador o aquella en la que enseñó. Las fechas son aproximadas, y buena parte de lo que se sabe de sus vidas lo cuentan biógrafos muy posteriores, como Diógenes Laercio.",
  "notaFronteras": "El mapa no dibuja fronteras: entre los siglos VI y V a. C. el mundo griego eran cientos de ciudades independientes, repartidas por las costas del Mediterráneo, y desde el 546 a. C. las de Jonia estaban bajo el rey persa. Solo se nombran las regiones.",
  "marco": [11.6, 33.4, 29.6, 42.3],
  "sinRuta": true,
  "sinFronteras": true,
  "detalle": { "marco": [26.2, 37.35, 27.75, 38.55], "en": [0.25, 0.52], "ancho": 0.3 },
  "zonas": [
   { "tipo": "h", "poly": [[26.15, 38.85], [27.15, 38.85], [27.75, 38.55], [28.0, 38.1], [27.95, 37.6], [27.6, 37.3], [27.1, 37.28], [26.5, 37.55], [25.8, 38.1], [25.8, 38.65]] },
   { "tipo": "d", "poly": [[14.75, 40.72], [15.6, 40.95], [16.6, 40.85], [17.5, 40.75], [18.7, 40.45], [18.7, 39.6], [17.6, 37.7], [15.66, 37.7], [15.66, 38.32], [15.4, 38.9], [15.25, 39.55], [14.55, 39.95]] },
   { "tipo": "d", "poly": [[13.1, 38.4], [15.75, 38.4], [15.75, 36.5], [12.9, 36.9]] }
  ],
  "grupos": [
   { "t": "Milesios", "paradas": [1],
     "d": "Tales, Anaximandro y Anaxímenes, de Mileto, buscan el <em>arjé</em>, el principio del que está hecho todo." },
   { "t": "Pitagóricos", "paradas": [2, 4], "viajes": [{ "de": 2, "a": 4 }],
     "d": "Pitágoras nace en Samos y funda su comunidad en Crotona; sus seguidores, como Filolao, ven en los números la clave del universo." },
   { "t": "Heráclito", "paradas": [5],
     "d": "Heráclito de Éfeso no tuvo escuela: todo cambia, pero según una ley, el <em>logos</em>." },
   { "t": "Eléatas", "paradas": [3, 6, 2], "viajes": [{ "de": 3, "a": [15.08, 37.5] }, { "de": [15.08, 37.5], "a": 6, "dudoso": true }],
     "d": "Parménides y Zenón, de Elea, y Meliso, de Samos: el ser no puede cambiar y los sentidos engañan. La tradición hace de Jenófanes, de Colofón, su precursor." },
   { "t": "Pluralistas", "paradas": [7, 8, 9], "viajes": [{ "de": 7, "a": 9 }],
     "d": "Empédocles, de Acragas, y Anaxágoras, de Clazómenas, que enseñó en Atenas: todo está hecho de muchos elementos que se mezclan y se separan." },
   { "t": "Atomistas", "paradas": [10], "viajes": [{ "de": 1, "a": 10, "dudoso": true }, { "de": 6, "a": 10, "dudoso": true, "comba": -0.12 }],
     "d": "Leucipo y Demócrito, en Abdera: todo está hecho de átomos que se mueven en el vacío." }
  ],
  "rotulos": [
   { "t": "Magna Grecia", "tipo": "region", "lon": 16.55, "lat": 40.55, "partir": true },
   { "t": "Sicilia", "tipo": "region", "lon": 14.35, "lat": 37.85 },
   { "t": "Grecia", "tipo": "region", "lon": 21.9, "lat": 39.45 },
   { "t": "Tracia", "tipo": "region", "lon": 25.6, "lat": 41.55 },
   { "t": "Asia Menor", "tipo": "region", "lon": 28.9, "lat": 39.35, "partir": true },
   { "t": "Mar Egeo", "tipo": "mar", "lon": 25.0, "lat": 38.95 },
   { "t": "Mar Jónico", "tipo": "mar", "lon": 19.0, "lat": 38.95 },
   { "t": "Mar Tirreno", "tipo": "mar", "lon": 13.2, "lat": 39.9 },
   { "t": "Jonia", "tipo": "region", "lon": 27.45, "lat": 38.3, "det": true }
  ],
  "paradas": [
   { "lugar": "Mileto", "anio": -585, "fechas": "s. VI a. C.", "lon": 27.28, "lat": 37.53, "det": true, "biografia": ["tales", "anaximandro", "anaximenes"],
     "t": "La ciudad más rica de Jonia, un puerto abierto a Egipto, Fenicia y Babilonia. Aquí empiezan la filosofía y la ciencia griegas con tres pensadores que buscan el <em>arjé</em>, el principio de todas las cosas: Tales (el agua), Anaximandro (el <em>ápeiron</em>, lo ilimitado) y Anaxímenes (el aire). Los persas arrasaron Mileto en el 494 a. C. Hoy sus ruinas quedan a unos ocho kilómetros del mar: los sedimentos del río Meandro cegaron la bahía." },
   { "lugar": "Samos", "anio": -570, "anioGrupo": { "3": -440 }, "fechas": "h. 570-530 a. C. y s. V a. C.", "lon": 26.94, "lat": 37.69, "det": true, "biografia": ["pitagoras", "meliso"],
     "t": "En esta isla, frente a Mileto, nace Pitágoras hacia el 570 a. C. Hacia el 530 se marcha a Italia, según se cuenta, huyendo del tirano Polícrates. En el siglo siguiente es de Samos Meliso, seguidor de Parménides, que además mandó la flota de la isla contra Atenas." },
   { "lugar": "Colofón", "anio": -546, "fechas": "h. 570-546 a. C.", "lon": 27.14, "lat": 38.12, "det": true, "biografia": ["jenofanes"],
     "t": "Patria de Jenófanes. Cuando los persas conquistan Jonia, en el 546 a. C., la deja con unos veinticinco años y pasa el resto de su larga vida viajando por las ciudades griegas, sobre todo de Sicilia, recitando sus versos. En ellos se burla de los dioses con forma humana: si los bueyes supieran pintar, pintarían dioses con forma de buey." },
   { "lugar": "Crotona", "anio": -530, "fechas": "desde h. 530 a. C.", "lon": 17.12, "lat": 39.08, "biografia": ["pitagoras", "filolao"],
     "t": "En esta colonia del sur de Italia funda Pitágoras una comunidad de vida en común, con reglas sobre la comida y el silencio, que estudia los números como clave del universo y llega a gobernar la ciudad. Una revuelta acaba con su poder y Pitágoras muere en la vecina Metaponto. De Crotona es también Filolao (s. V a. C.), el primer pitagórico que escribió un libro." },
   { "lugar": "Éfeso", "anio": -500, "fechas": "h. 540-480 a. C.", "lon": 27.34, "lat": 37.94, "det": true, "biografia": ["heraclito"],
     "t": "Heráclito, de familia noble, vive aquí apartado de la política y de la gente. Dice que todo cambia, como un río en el que no podemos bañarnos dos veces, pero que el cambio sigue una ley, el <em>logos</em>. Lo llamaban «el Oscuro» por su estilo, y según la tradición dejó su libro en el templo de Ártemis." },
   { "lugar": "Elea", "anio": -480, "fechas": "s. V a. C.", "lon": 15.15, "lat": 40.16, "biografia": ["parmenides", "zenon_elea"],
     "t": "Colonia fundada hacia el 540 a. C. en el sur de Italia por jonios de Focea que huían de los persas. Aquí Parménides escribe un poema sobre el ser: lo que es, es, y no puede cambiar ni dejar de ser; los sentidos engañan. Según la tradición dio leyes a la ciudad. Su discípulo Zenón lo defiende con paradojas como la de Aquiles y la tortuga." },
   { "lugar": "Clazómenas", "anio": -500, "fechas": "h. 500 a. C.", "lon": 26.77, "lat": 38.36, "det": true, "biografia": ["anaxagoras"],
     "t": "Ciudad jonia en la que nace Anaxágoras, de familia rica. Según se cuenta, deja sus bienes a sus parientes para dedicarse a estudiar la naturaleza. Para él, todo está en todo, mezclado en partes diminutas, y lo ordena una inteligencia, el <em>noûs</em>." },
   { "lugar": "Acragas (Agrigento)", "anio": -465, "fechas": "h. 495-435 a. C.", "lon": 13.58, "lat": 37.31, "biografia": ["empedocles"],
     "t": "Rica ciudad griega del sur de Sicilia. Empédocles, de familia noble, defiende aquí la democracia y, según la tradición, rechaza ser rey. Enseña que todo está hecho de cuatro raíces (tierra, agua, aire y fuego), que unen el Amor y separan el Odio. La leyenda dice que murió arrojándose al Etna." },
   { "lugar": "Atenas", "anio": -455, "fechas": "h. 460-430 a. C.", "lon": 23.73, "lat": 37.98, "biografia": ["anaxagoras"],
     "t": "Anaxágoras trae la filosofía de Jonia a Atenas, donde vive unos treinta años y es amigo de Pericles. Acusado de impiedad por decir que el Sol es una piedra incandescente, se va a Lámpsaco, donde muere hacia el 428 a. C. Según Platón, hacia el 450 visitaron Atenas Parménides y Zenón; Demócrito, en cambio, contaba que estuvo allí y nadie lo conoció." },
   { "lugar": "Abdera", "anio": -430, "fechas": "s. V a. C.", "lon": 24.98, "lat": 40.94, "biografia": ["leucipo", "democrito"],
     "t": "Colonia jonia en la costa de Tracia. Aquí enseña Demócrito (h. 460-370 a. C.): todo está hecho de átomos, partículas indivisibles que se mueven en el vacío. Aprendió la idea de Leucipo, de quien se sabe muy poco; la tradición lo sitúa en Abdera, aunque otros lo hacen de Mileto o de Elea. También era de Abdera el sofista Protágoras." }
  ]
 },
 "agustin": {
  "titulo": "Los lugares de Agustín",
  "intro": "Agustín fue africano toda su vida: nació y murió en Numidia, en la actual Argelia, y de sus setenta y cinco años solo pasó cinco fuera de África. Estudió y enseñó retórica en Cartago, cruzó el mar para hacer carrera en Roma y en Milán, la ciudad donde entonces vivía el emperador, y allí se convirtió al cristianismo. Volvió a su tierra para llevar una vida retirada y acabó siendo, durante casi cuarenta años, obispo de una ciudad de la costa, Hipona. Su mundo era el Imperio romano de sus últimos tiempos: cristiano desde hacía poco, repartido entre dos emperadores y cada vez más amenazado en sus fronteras.",
  "nota": "Casi todo lo que se sabe de sus primeros treinta y tres años lo cuenta él mismo en las «Confesiones», que no dan fechas: las de la infancia y la juventud se han calculado después y son aproximadas. La línea une los lugares en el orden del viaje. El número 4 está en Roma, pero vale también para Ostia, su puerto, a unos veinticinco kilómetros; el 5, en Milán, vale también para Casiciaco, una finca de los alrededores que no se sabe con seguridad dónde estaba (se suele situar en Cassago Brianza, al norte de la ciudad).",
  "notaFronteras": "El mapa enseña quién gobernaba dónde hacia el año 400, cuando Agustín termina las «Confesiones». Al morir el emperador Teodosio, en el 395, el Imperio romano quedó repartido entre sus dos hijos: Honorio en Occidente, con la corte en Milán, y Arcadio en Oriente, con la corte en Constantinopla. En derecho seguía siendo un solo Imperio, pero las dos mitades ya no volvieron a reunirse. Todos los lugares de Agustín caen en la mitad occidental, la de lengua latina. Sus fronteras no eran líneas: en África el Imperio acababa donde empieza el desierto, en una franja de fuertes; los límites del mapa son orientativos.",
  "marco": [1.6, 32.7, 22.4, 46.9],
  "fronteras": 400,
  "detalle": { "marco": [7.2, 35.66, 8.5, 37.12], "en": [0.70, 0.62], "ancho": 0.28 },
  "ruta": [1, 2, 1, 3, 1, 3, 4, 5, 4, 3, 1, 6],
  "rotulos": [
   { "t": "Imperio romano de Occidente", "tipo": "pais", "lon": 5.4, "lat": 44.9, "partir": true },
   { "t": "Imperio romano de Oriente", "tipo": "pais", "lon": 20.25, "lat": 41.3, "partir": true },
   { "t": "Italia", "tipo": "interno", "lon": 13.6, "lat": 42.75 },
   { "t": "Mauritania", "tipo": "interno", "lon": 3.7, "lat": 36.2 },
   { "t": "Tripolitania", "tipo": "interno", "lon": 12.5, "lat": 33.25 },
   { "t": "Numidia", "tipo": "interno", "lon": 7.5, "lat": 36.55, "det": true },
   { "t": "África Proconsular", "tipo": "interno", "lon": 9.6, "lat": 35.5, "partir": true },
   { "t": "Gétulos", "tipo": "pueblo", "lon": 3.55, "lat": 33.95 },
   { "t": "Sármatas", "tipo": "pueblo", "lon": 20.6, "lat": 46.35 },
   { "t": "Mar Mediterráneo", "tipo": "mar", "lon": 6.0, "lat": 39.3, "partir": true },
   { "t": "Mar Tirreno", "tipo": "mar", "lon": 13.6, "lat": 39.75, "partir": true },
   { "t": "Mar Adriático", "tipo": "mar", "lon": 15.9, "lat": 42.9, "partir": true },
   { "t": "Mar Jónico", "tipo": "mar", "lon": 18.75, "lat": 39.15, "partir": true }
  ],
  "leyenda": [
   { "t": "Imperio romano de Occidente (emperador Honorio)", "tono": 1 },
   { "t": "Imperio romano de Oriente (emperador Arcadio)", "tono": 5 },
   { "t": "Pueblos de fuera del Imperio", "tono": 0 }
  ],
  "paradas": [
   { "lugar": "Tagaste", "fechas": "354-h. 365, 369-370, h. 374-376 y 388-391", "lon": 7.951, "lat": 36.286, "det": true,
     "t": "Nace el 13 de noviembre del 354 en esta pequeña ciudad del interior de Numidia, hoy Souk Ahras (Argelia). Su padre, Patricio, es un modesto propietario pagano; su madre, Mónica, cristiana. Vuelve varias veces: un año sin escuela, a los dieciséis, mientras el padre reúne dinero para mandarlo a Cartago (el año del robo de las peras); como profesor de gramática, cuando la muerte de un amigo lo hunde en el dolor; y en el 388, ya bautizado, para vivir tres años en comunidad con sus amigos, dedicado al estudio y la oración, en la casa de la familia." },
   { "lugar": "Madaura", "fechas": "h. 365-369", "lon": 7.82, "lat": 36.08, "det": true,
     "t": "A unos treinta kilómetros de su casa, es la ciudad de Apuleyo, el autor de <em>El asno de oro</em>, y tiene buenas escuelas. Aquí estudia gramática y literatura latina: Virgilio, sobre todo, cuya <em>Eneida</em> le hace llorar por la muerte de Dido. El griego, en cambio, se le atraganta, y nunca llegará a leerlo con soltura." },
   { "lugar": "Cartago", "fechas": "370-h. 374, 376-383 y 388", "lon": 10.323, "lat": 36.853,
     "t": "La gran ciudad del África romana, junto a la actual Túnez. Llega a los dieciséis años para estudiar retórica. Aquí se une a la mujer con la que vivirá quince años y tiene un hijo, Adeodato; lee el <em>Hortensio</em> de Cicerón, que le despierta el amor a la sabiduría, y se hace maniqueo, seguidor de una religión que explicaba el mal como la lucha entre dos principios, la luz y las tinieblas. Vuelve como profesor de retórica y, harto de la indisciplina de los estudiantes y decepcionado con los maniqueos, embarca hacia Roma a escondidas de su madre." },
   { "lugar": "Roma y Ostia", "fechas": "383-384 y 387-388", "lon": 12.49, "lat": 41.89,
     "t": "En Roma enseña retórica un año, hasta que descubre que aquí los estudiantes se van sin pagar. Se acerca al escepticismo de los académicos: quizá no se pueda estar seguro de nada. Vuelve en el 387, de camino a África. En Ostia, el puerto de Roma, mientras esperan barco, tiene con su madre la conversación junto a una ventana que cuenta el libro IX de las <em>Confesiones</em>; Mónica muere allí pocos días después. Pasa casi un año más en Roma, escribiendo." },
   { "lugar": "Milán y Casiciaco", "fechas": "384-387", "lon": 9.19, "lat": 45.464,
     "t": "Consigue la cátedra de retórica de Milán, la ciudad donde reside el emperador. Escucha los sermones del obispo Ambrosio, que le enseña a leer la Biblia de otro modo, y descubre a los neoplatónicos, que le hacen pensar en un Dios que no es un cuerpo. En el verano del 386, en un huerto, oye una voz de niño que canta «toma y lee», abre las cartas de san Pablo y se convierte. Deja la enseñanza y se retira con su madre, su hijo y unos amigos a una finca en Casiciaco, donde escribe sus primeros diálogos: <em>Contra los académicos</em>, <em>La vida feliz</em>, los <em>Soliloquios</em>. Ambrosio lo bautiza en Milán la noche de Pascua del 387." },
   { "lugar": "Hipona", "fechas": "391-430", "lon": 7.75, "lat": 36.883, "det": true,
     "t": "Ciudad portuaria, hoy Annaba (Argelia). Está de visita cuando los fieles lo eligen sacerdote casi a la fuerza; hacia el 395 es obispo, y lo será hasta su muerte. Predica, hace de juez, discute con maniqueos, donatistas y pelagianos, y escribe sin descanso: las <em>Confesiones</em> (397-400), <em>La Trinidad</em> y <em>La ciudad de Dios</em>, que empieza después de que los godos saqueen Roma en el 410. Muere el 28 de agosto del 430, a los setenta y cinco años, mientras los vándalos sitian la ciudad." }
  ]
 },
 "tomas": {
  "titulo": "Los lugares de Tomás de Aquino",
  "intro": "Tomás de Aquino nació en un castillo del sur de Italia, cerca de Aquino, en una familia noble del reino de Sicilia, y murió a unos cincuenta kilómetros de allí. Pero entre una cosa y otra cruzó Europa a pie varias veces: se hizo fraile dominico, una orden nueva de predicadores mendicantes que no se quedaban en un monasterio sino que iban adonde los mandaban. Estudió y enseñó en París, la gran universidad de su tiempo, en Colonia y en las ciudades de Italia donde paraba la corte del papa. Su mundo era el de las universidades recién nacidas, donde se acababa de traducir a Aristóteles y se discutía cómo casarlo con la fe cristiana.",
  "nota": "Las fechas son las que se suelen dar; las anteriores a 1252 son aproximadas, y no es seguro dónde pasó los años 1259-1261 (aquí, en Nápoles). El número 1 está en Roccasecca, pero vale también para la abadía de Montecasino, a unos quince kilómetros. La línea une los lugares en el orden de los viajes, que hacía a pie, como mandaba su orden; no se dibujan las estancias cortas en Anagni y Viterbo, con la corte del papa, ni la casa de Bolonia.",
  "notaFronteras": "El mapa enseña quién mandaba dónde hacia 1260. En el siglo XIII no había Estados con fronteras trazadas: había reinos hechos de señoríos, y un mismo territorio podía ser de un rey y deberle obediencia a otro. El Sacro Imperio llevaba diez años sin emperador, y en el norte de Italia mandaban las ciudades. El papa era además señor de los Estados de la Iglesia, en el centro de Italia, aunque su corte casi nunca estaba en Roma. El sur, con Nápoles, era el reino de Sicilia: el de Federico II, luego de su hijo Manfredo y, desde 1266, de Carlos de Anjou, hermano del rey de Francia. Lo que queda sin color (Castilla, Aragón, Hungría, Venecia…) no cuenta en la vida de Tomás. Los límites son orientativos.",
  "marco": [-5.2, 36.5, 16.6, 52.3],
  "fronteras": 1260,
  "detalle": { "marco": [11.75, 40.4, 14.7, 43.0], "en": [0.015, 0.485], "ancho": 0.365 },
  "ruta": [1, 2, 1, 3, 4, 3, 2, 5, 6, 3, 2, 7],
  "rotulos": [
   { "t": "Reino de Francia", "tipo": "pais", "lon": 2.4, "lat": 46.7, "partir": true },
   { "t": "Sacro Imperio", "tipo": "pais", "lon": 10.4, "lat": 49.4, "partir": true },
   { "t": "Reino de Sicilia", "tipo": "pais", "lon": 14.2, "lat": 38.75, "partir": true },
   { "t": "Reino de Inglaterra", "tipo": "menor", "lon": -2.2, "lat": 51.55, "partir": true },
   { "t": "Aquitania", "tipo": "menor", "lon": 0.25, "lat": 45.0 },
   { "t": "Estados de la Iglesia", "tipo": "pais", "lon": 12.75, "lat": 42.35, "det": true, "partir": true },
   { "t": "Reino de Sicilia", "tipo": "pais", "lon": 14.0, "lat": 42.2, "det": true, "partir": true },
   { "t": "Mar Tirreno", "tipo": "mar", "lon": 12.4, "lat": 40.95, "det": true },
   { "t": "Mar Mediterráneo", "tipo": "mar", "lon": 6.3, "lat": 40.3, "partir": true },
   { "t": "Mar Adriático", "tipo": "mar", "lon": 15.2, "lat": 43.35, "partir": true }
  ],
  "leyenda": [
   { "t": "Sacro Imperio Romano Germánico (sin emperador de 1250 a 1273)", "tono": 1 },
   { "t": "Reino de Francia (Luis IX)", "tono": 4 },
   { "t": "Estados de la Iglesia", "tono": 5 },
   { "t": "Reino de Sicilia", "tono": 9 },
   { "t": "Rey de Inglaterra: Inglaterra y el ducado de Aquitania", "tono": 3 },
   { "t": "Otros reinos y ciudades", "tono": 0 }
  ],
  "paradas": [
   { "lugar": "Roccasecca y Montecasino", "fechas": "h. 1225-1239 y 1244-1245", "lon": 13.667, "lat": 41.552, "det": true,
     "t": "Nace hacia 1225 en el castillo de Roccasecca, hijo menor de Landolfo de Aquino, un noble al servicio del emperador Federico II. A los cinco años lo dejan en la cercana abadía benedictina de Montecasino, donde la familia espera verlo abad algún día. Vuelve al castillo a la fuerza en 1244: cuando se hace dominico, sus hermanos lo secuestran en el camino y lo tienen encerrado cerca de un año para que cambie de idea. No cambia, y lo dejan marchar." },
   { "lugar": "Nápoles", "fechas": "1239-1244, h. 1259-1261 y 1272-1274", "lon": 14.268, "lat": 40.852, "det": true,
     "t": "Estudia artes en la universidad que Federico II había fundado en 1224, la primera creada por un rey y no por la Iglesia. Aquí lee por primera vez a Aristóteles y conoce a los dominicos, en cuya orden entra en 1244, contra la voluntad de su familia. Vuelve al final de su vida para organizar un centro de estudios y seguir con la <em>Suma teológica</em>. El 6 de diciembre de 1273, después de una misa, deja de escribir: «Todo lo que he escrito me parece paja». La <em>Suma</em> queda sin terminar." },
   { "lugar": "París", "fechas": "1245-1248, 1252-1259 y 1268-1272", "lon": 2.352, "lat": 48.857,
     "t": "La universidad más importante de la cristiandad. Llega como estudiante y tiene de maestro a Alberto Magno. Vuelve como profesor: comenta las <em>Sentencias</em> de Pedro Lombardo, escribe <em>El ente y la esencia</em> y en 1256 es maestro de teología. En su tercera estancia discute en dos frentes: con los averroístas, que leen a Aristóteles sin preocuparse de la fe, y con los teólogos que desconfían de Aristóteles. Aquí escribe buena parte de la <em>Suma teológica</em> y sus comentarios a Aristóteles." },
   { "lugar": "Colonia", "fechas": "1248-1252", "lon": 6.958, "lat": 50.938,
     "t": "Sigue a Alberto Magno, que va a fundar aquí el centro de estudios de los dominicos alemanes. Es su ayudante durante cuatro años y aquí se ordena sacerdote. Era grande y callado, y sus compañeros lo llamaban «el buey mudo»; según la tradición, Alberto contestó que los mugidos de aquel buey se oirían en el mundo entero." },
   { "lugar": "Orvieto", "fechas": "1261-1265", "lon": 12.11, "lat": 42.718, "det": true,
     "t": "Es profesor del convento dominico de esta ciudad, donde reside entonces la corte del papa Urbano IV. Termina la <em>Suma contra los gentiles</em>, pensada para explicar la fe con razones a quienes no la comparten, y reúne por encargo del papa la <em>Catena aurea</em>, un comentario a los evangelios hecho con textos de los Padres de la Iglesia." },
   { "lugar": "Roma", "fechas": "1265-1268", "lon": 12.48, "lat": 41.885, "det": true,
     "t": "La orden le encarga abrir un centro de estudios en el convento de Santa Sabina, en el Aventino. Descontento con los manuales que hay para los principiantes, empieza en 1266 su propia obra de conjunto: la <em>Suma teológica</em>, donde están las cinco vías para demostrar la existencia de Dios." },
   { "lugar": "Fossanova", "fechas": "1274", "lon": 13.196, "lat": 41.438, "det": true,
     "t": "El papa lo llama al concilio de Lyon. Sale de Nápoles en pleno invierno, ya enfermo, y a los pocos días no puede seguir. Lo llevan a la abadía cisterciense de Fossanova, donde muere el 7 de marzo de 1274, con unos cuarenta y nueve años. Tres años después, el obispo de París condena 219 tesis, algunas de las cuales eran suyas; en 1323 la Iglesia lo declara santo." }
  ]
 },
 "medievales": {
  "titulo": "Los lugares de la filosofía medieval",
  "intro": "La filosofía medieval empezó en las orillas africanas del Mediterráneo y terminó en las universidades del norte de Europa. Entre un punto y otro pasó por monasterios, por catedrales y por las ciudades de al-Ándalus. El mapa sigue ese desplazamiento, más o menos por orden de fechas.",
  "nota": "Cada número es una ciudad en la que un pensador enseñó, escribió o tuvo un cargo; no siempre es donde nació. Casi todos viajaron mucho. Las fechas son aproximadas.",
  "notaFronteras": "El mapa no dibuja fronteras porque reúne más de mil años: en ese tiempo cayó el Imperio romano de Occidente, nació al-Ándalus y se formaron los reinos cristianos. Solo se nombran las regiones.",
  "marco": [-9.8, 35.6, 16.2, 53.6],
  "sinRuta": true,
  "sinFronteras": true,
  "grupos": [
   { "t": "Patrística y herencia antigua", "paradas": [1, 2, 3, 4],
     "d": "Los Padres de la Iglesia discuten qué hacer con la filosofía griega; Boecio e Isidoro salvan parte del saber antiguo cuando el Imperio de Occidente ya ha caído." },
   { "t": "Al-Ándalus", "paradas": [6, 9],
     "d": "Filósofos musulmanes y judíos que escriben en árabe y conocen a Aristóteles mejor que la Europa latina de su tiempo." },
   { "t": "Primera escolástica", "paradas": [5, 7],
     "d": "La fe busca razones: Anselmo, en el monasterio y en la catedral; Abelardo, en las escuelas de París." },
   { "t": "Apogeo de la escolástica", "paradas": [7, 10],
     "d": "En el siglo XIII, con las universidades, Alberto Magno, Tomás de Aquino y Buenaventura discuten cuánto Aristóteles cabe en el cristianismo." },
   { "t": "Crisis de la escolástica", "paradas": [12, 13],
     "d": "Desde Oxford, Duns Escoto y Ockham separan cada vez más lo que se sabe por la razón y lo que se cree por la fe." },
   { "t": "Fuera de la universidad", "paradas": [8, 11],
     "d": "Una abadesa y un laico que no fueron maestros de carrera y pensaron por caminos propios." }
  ],
  "rotulos": [
   { "t": "Al-Ándalus", "tipo": "region", "lon": -3.2, "lat": 38.75 },
   { "t": "Norte de África", "tipo": "region", "lon": 3.6, "lat": 36.1 },
   { "t": "Italia", "tipo": "region", "lon": 11.4, "lat": 43.6 },
   { "t": "Francia", "tipo": "region", "lon": 2.3, "lat": 46.6 },
   { "t": "Inglaterra", "tipo": "region", "lon": -1.4, "lat": 52.9 },
   { "t": "Alemania", "tipo": "region", "lon": 11.0, "lat": 51.6 },
   { "t": "Océano Atlántico", "tipo": "mar", "lon": -7.0, "lat": 46.5, "partir": true },
   { "t": "Mar Mediterráneo", "tipo": "mar", "lon": 6.3, "lat": 39.3, "partir": true }
  ],
  "paradas": [
   { "lugar": "Cartago", "anio": 200, "fechas": "h. 200", "lon": 10.32, "lat": 36.85, "biografia": ["tertuliano"],
     "t": "Tertuliano, el primer gran autor cristiano en latín, defiende aquí la fe frente a las acusaciones de los paganos y desconfía de la filosofía: ¿qué tiene que ver Atenas con Jerusalén?" },
   { "lugar": "Hipona", "anio": 400, "fechas": "h. 391-430", "lon": 7.76, "lat": 36.90, "biografia": ["agustin"],
     "t": "Agustín, sacerdote y después obispo de esta ciudad de la costa, escribe las <em>Confesiones</em> y <em>La ciudad de Dios</em>. Al revés que Tertuliano, aprovecha a los platónicos para entender la fe. Muere en el 430, con los vándalos a las puertas." },
   { "lugar": "Roma", "anio": 510, "fechas": "h. 480-524", "lon": 12.48, "lat": 41.90, "biografia": ["boecio"],
     "t": "Boecio, de una gran familia romana, traduce al latín la lógica de Aristóteles. Durante siglos, Europa occidental aprenderá lógica con sus libros. Cae en desgracia ante el rey ostrogodo Teodorico y, preso, escribe <em>La consolación de la filosofía</em>." },
   { "lugar": "Sevilla", "anio": 620, "fechas": "h. 600-636", "lon": -5.99, "lat": 37.39, "biografia": ["isidoro"],
     "t": "El obispo Isidoro reúne en las <em>Etimologías</em> lo que queda del saber antiguo, ordenado por palabras. Fue una de las enciclopedias más copiadas de la Edad Media." },
   { "lugar": "Canterbury", "anio": 1093, "fechas": "1093-1109", "lon": 1.08, "lat": 51.28, "biografia": ["anselmo"],
     "t": "Anselmo, nacido en Aosta, es arzobispo aquí desde 1093. Antes, en la abadía normanda de Bec, había escrito el <em>Proslogion</em>, con el argumento ontológico: basta pensar bien qué es Dios para saber que existe." },
   { "lugar": "Zaragoza", "anio": 1110, "fechas": "h. 1085-1118", "lon": -0.88, "lat": 41.65, "biografia": ["avempace"],
     "t": "Patria de Avempace (Ibn Bayya), el primer gran aristotélico de al-Ándalus. En <em>El régimen del solitario</em> se pregunta cómo puede vivir bien el sabio en una ciudad injusta. Cuando Alfonso I conquista Zaragoza, en 1118, se marcha al sur." },
   { "lugar": "París", "anio": 1120, "anioGrupo": { "3": 1257 }, "fechas": "ss. XII y XIII", "lon": 2.35, "lat": 48.86, "biografia": ["abelardo", "eloisa", "tomas", "buenaventura"],
     "t": "Hacia 1115 Abelardo llena sus clases de lógica y discute sobre los universales; Eloísa, su alumna, es su mejor interlocutora. Un siglo después la ciudad tiene universidad, y en 1257 Tomás de Aquino y Buenaventura son reconocidos a la vez como maestros." },
   { "lugar": "Bingen", "anio": 1150, "fechas": "h. 1150-1179", "lon": 7.90, "lat": 49.97, "biografia": ["hildegarda"],
     "t": "Junto a esta ciudad del Rin, en Rupertsberg, funda Hildegarda su propio monasterio. Escribe sobre sus visiones, sobre plantas y enfermedades, y compone música. Predica en público, algo excepcional para una mujer de su tiempo." },
   { "lugar": "Córdoba", "anio": 1170, "fechas": "s. XII", "lon": -4.78, "lat": 37.89, "biografia": ["averroes", "maimonides"],
     "t": "Aquí nacen, con doce años de diferencia, Averroes (1126) y Maimónides (1138), los dos médicos y juristas. Averroes comenta casi todo Aristóteles y sostiene que la verdad no puede contradecir a la verdad. La familia de Maimónides, judía, tiene que huir de los almohades: su <em>Guía de perplejos</em> se escribe en Egipto." },
   { "lugar": "Colonia", "anio": 1250, "fechas": "desde 1248", "lon": 6.96, "lat": 50.94, "biografia": ["alberto_magno"],
     "t": "Alberto Magno organiza aquí el centro de estudios de los dominicos y explica a Aristóteles entero, incluidos los animales y las plantas. Entre sus alumnos está Tomás de Aquino. En Colonia muere, en 1308, Duns Escoto." },
   { "lugar": "Palma", "anio": 1290, "fechas": "h. 1232-1316", "lon": 2.65, "lat": 39.57, "biografia": ["llull"],
     "t": "Ramon Llull, noble mallorquín, aprende árabe para convencer con razones a los musulmanes e inventa el <em>Arte</em>, una especie de máquina de papel que combina conceptos con círculos y figuras. Escribe filosofía en catalán, no solo en latín." },
   { "lugar": "Oxford", "anio": 1300, "fechas": "ss. XIII y XIV", "lon": -1.26, "lat": 51.75, "biografia": ["duns_escoto", "ockham", "roger_bacon"],
     "t": "La universidad de los franciscanos ingleses. Roger Bacon reclama matemáticas y experiencia; Duns Escoto defiende que cada individuo es único; Ockham concluye que solo existen los individuos y que los universales son signos de nuestra mente." },
   { "lugar": "Múnich", "anio": 1330, "fechas": "h. 1330-1347", "lon": 11.58, "lat": 48.14, "biografia": ["ockham"],
     "t": "Ockham, enfrentado con el papa Juan XXII por la pobreza de los franciscanos, huye de Aviñón en 1328 y se refugia en la corte del emperador Luis de Baviera. Desde aquí escribe contra el poder político de los papas." }
  ]
 },
 "modernos": {
  "titulo": "Los lugares de la filosofía moderna",
  "intro": "Entre el siglo XV y el XVIII la filosofía deja de tener una sola capital. Empieza en las ciudades italianas del Renacimiento y sigue por Ámsterdam, Londres, París o Edimburgo; al final habla alemán, en Königsberg y en Berlín. Muchos de estos autores no fueron profesores: vivían de un oficio, de un mecenas o de sus libros.",
  "nota": "Cada número es una ciudad en la que un pensador vivió o escribió; no siempre es donde nació. El itinerario completo de Descartes está en su ficha.",
  "notaFronteras": "El mapa no dibuja fronteras porque reúne cuatro siglos en los que cambiaron muchas veces. Alemania e Italia no eran todavía Estados: se nombran como regiones.",
  "marco": [-9.8, 38.6, 24.0, 58.2],
  "sinRuta": true,
  "sinFronteras": true,
  "grupos": [
   { "t": "Humanismo y Renacimiento", "paradas": [1, 2, 3, 4, 5],
     "d": "Se vuelve a los textos antiguos y se pregunta por la dignidad, la política y las costumbres de los seres humanos." },
   { "t": "Racionalismo", "paradas": [6, 7, 8],
     "d": "Descartes, Spinoza y Leibniz: la razón, bien usada, puede conocer lo fundamental sin esperar a la experiencia." },
   { "t": "Empirismo", "paradas": [3, 9, 10],
     "d": "Locke, Berkeley y Hume: todo lo que sabemos empieza en la experiencia. Los tres nacen en las islas Británicas." },
   { "t": "Ilustración", "paradas": [3, 6, 10, 11, 12],
     "d": "Razón, crítica y educación para todos. Pero no hay una sola Ilustración: la francesa, la escocesa y la alemana son distintas." },
   { "t": "Idealismo alemán", "paradas": [13],
     "d": "Después de Kant, Hegel entiende la realidad entera como un proceso racional que se despliega en la historia." }
  ],
  "rotulos": [
   { "t": "España", "tipo": "region", "lon": -3.4, "lat": 40.0 },
   { "t": "Francia", "tipo": "region", "lon": 2.9, "lat": 46.7 },
   { "t": "Italia", "tipo": "region", "lon": 12.3, "lat": 42.6 },
   { "t": "Inglaterra", "tipo": "region", "lon": -1.7, "lat": 52.7 },
   { "t": "Escocia", "tipo": "region", "lon": -4.4, "lat": 56.9 },
   { "t": "Irlanda", "tipo": "region", "lon": -8.5, "lat": 52.1 },
   { "t": "Alemania", "tipo": "region", "lon": 11.0, "lat": 50.3 },
   { "t": "Prusia Oriental", "tipo": "region", "lon": 20.6, "lat": 53.7, "partir": true },
   { "t": "Océano Atlántico", "tipo": "mar", "lon": -7.3, "lat": 47.3, "partir": true },
   { "t": "Mar del Norte", "tipo": "mar", "lon": 3.2, "lat": 55.6, "partir": true }
  ],
  "paradas": [
   { "lugar": "Florencia", "anio": 1486, "fechas": "ss. XV y XVI", "lon": 11.26, "lat": 43.77, "biografia": ["pico", "maquiavelo"],
     "t": "Bajo los Médici, Marsilio Ficino traduce a Platón al latín y Pico della Mirandola escribe su <em>Discurso sobre la dignidad del hombre</em> (1486): el ser humano puede elegir lo que será. Maquiavelo, secretario de la República, estudia la política tal como es, no como debería ser." },
   { "lugar": "Basilea", "anio": 1516, "fechas": "desde 1514, con ausencias", "lon": 7.59, "lat": 47.56, "biografia": ["erasmo"],
     "t": "Ciudad de imprentas. Erasmo de Róterdam publica aquí en 1516 el Nuevo Testamento en griego, con su traducción latina, para que se lea la fuente y no las copias. Muere en Basilea en 1536." },
   { "lugar": "Londres", "anio": 1516, "anioGrupo": { "2": 1690, "3": 1792 }, "fechas": "ss. XVI-XVIII", "lon": -0.13, "lat": 51.51, "biografia": ["tomas_moro", "hobbes", "locke", "wollstonecraft", "bentham"],
     "t": "Tomás Moro imagina <em>Utopía</em> (1516) y muere decapitado por no plegarse al rey. Hobbes y Locke dan dos respuestas opuestas a la guerra civil: un poder sin límites o un gobierno limitado. En 1792 Mary Wollstonecraft exige para las mujeres la misma educación, y Bentham mide las leyes por la felicidad que producen." },
   { "lugar": "Salamanca", "anio": 1526, "fechas": "1526-1546", "lon": -5.66, "lat": 40.97, "biografia": ["vitoria"],
     "t": "Desde su cátedra de Teología, Francisco de Vitoria pregunta con qué derecho ocupa España las tierras de América y defiende que sus habitantes eran dueños legítimos de ellas. De ahí parte la Escuela de Salamanca." },
   { "lugar": "Burdeos y Montaigne", "anio": 1580, "fechas": "1533-1592", "lon": -0.58, "lat": 44.84, "biografia": ["montaigne"],
     "t": "Michel de Montaigne, alcalde de Burdeos, se retira a la torre de su castillo, a unos cincuenta kilómetros, y publica en 1580 los primeros <em>Ensayos</em>: se estudia a sí mismo para entender a cualquiera." },
   { "lugar": "París", "anio": 1650, "anioGrupo": { "3": 1751 }, "fechas": "ss. XVII y XVIII", "lon": 2.35, "lat": 48.86, "biografia": ["pascal", "voltaire", "diderot"],
     "t": "En el siglo XVII, la ciudad de los sabios que discuten con Descartes por carta y de Pascal, que pone límites a la razón. En el XVIII, la capital de las Luces: Diderot y D'Alembert empiezan a publicar la <em>Enciclopedia</em> en 1751, y Voltaire se burla del fanatismo." },
   { "lugar": "Ámsterdam", "anio": 1656, "fechas": "s. XVII", "lon": 4.90, "lat": 52.37, "biografia": ["spinoza"],
     "t": "Una de las ciudades más tolerantes de Europa. Descartes vivió aquí unos años. Spinoza nació en su comunidad judía, que lo expulsó en 1656; siguió pensando en otras ciudades holandesas, y su <em>Ética</em> se publicó al morir, en 1677." },
   { "lugar": "Hannover", "anio": 1690, "fechas": "1676-1716", "lon": 9.73, "lat": 52.37, "biografia": ["leibniz"],
     "t": "Leibniz trabaja cuarenta años como bibliotecario, historiador y consejero de los duques. Mientras tanto inventa el cálculo a la vez que Newton, escribe miles de cartas e imagina un mundo hecho de mónadas." },
   { "lugar": "Dublín", "anio": 1710, "fechas": "h. 1700-1713", "lon": -6.26, "lat": 53.35, "biografia": ["berkeley"],
     "t": "George Berkeley estudia y enseña en el Trinity College. Con unos veinticinco años publica su <em>Tratado sobre los principios del conocimiento humano</em> (1710): para las cosas, existir es ser percibidas." },
   { "lugar": "Edimburgo", "anio": 1748, "fechas": "s. XVIII", "lon": -3.19, "lat": 55.95, "biografia": ["hume", "smith"],
     "t": "Capital de la Ilustración escocesa. Hume lleva el empirismo hasta el final: ni la causa ni el yo se perciben. La universidad no le dio cátedra por sus ideas sobre religión. Adam Smith, su amigo, enseñó moral en la vecina Glasgow y murió en Edimburgo." },
   { "lugar": "Ginebra", "anio": 1755, "fechas": "s. XVIII", "lon": 6.14, "lat": 46.20, "biografia": ["rousseau"],
     "t": "Rousseau, hijo de un relojero, firma con orgullo como «ciudadano de Ginebra» y dedica a la ciudad su <em>Discurso sobre el origen de la desigualdad</em> (1755). En 1762 Ginebra manda quemar <em>El contrato social</em> y el <em>Emilio</em>. Muy cerca, en Ferney, vivió Voltaire." },
   { "lugar": "Königsberg", "anio": 1781, "fechas": "1724-1804", "lon": 20.51, "lat": 54.71, "biografia": ["kant"],
     "t": "Kant nace, enseña y muere en este puerto del Báltico, hoy Kaliningrado (Rusia). Sin apenas salir de él publica la <em>Crítica de la razón pura</em> (1781) y responde a la pregunta «¿Qué es la Ilustración?» (1784)." },
   { "lugar": "Berlín", "anio": 1818, "fechas": "1818-1831", "lon": 13.40, "lat": 52.52, "biografia": ["hegel"],
     "t": "Hegel ocupa desde 1818 la cátedra de la joven Universidad de Berlín. Sus clases sobre la historia, el arte y la religión se llenan. Entre los jóvenes que discutirán su herencia en esta ciudad estará, pocos años después, Marx." }
  ]
 },
 "contemporaneos": {
  "titulo": "Los lugares de la filosofía contemporánea",
  "intro": "De 1840 a la segunda mitad del siglo XX, la filosofía europea se reparte en corrientes que apenas hablan entre sí. El mapa ayuda a verlo: la lógica y el lenguaje, en Jena, Viena y Cambridge; la existencia, en Copenhague, Friburgo y París; la crítica del capitalismo, en Londres, Berlín, Turín y Fráncfort.",
  "nota": "Cada número es una ciudad en la que un pensador vivió o escribió; no siempre es donde nació. El nazismo rompió este mapa: desde 1933 muchos de sus protagonistas tuvieron que exiliarse. Los itinerarios completos de Marx y de Nietzsche están en sus fichas.",
  "notaFronteras": "El mapa no dibuja fronteras porque entre 1840 y 1970 cambiaron varias veces, sobre todo con las dos guerras mundiales. Los países se nombran solo para orientarse.",
  "marco": [-9.8, 38.6, 20.0, 57.4],
  "sinRuta": true,
  "sinFronteras": true,
  "detalle": { "marco": [-1.0, 50.95, 1.5, 52.65], "en": [0.02, 0.29], "ancho": 0.2 },
  "grupos": [
   { "t": "Marxismo y teoría crítica", "paradas": [2, 7, 10, 12],
     "d": "De <em>El capital</em> a la Escuela de Fráncfort: entender la sociedad para transformarla." },
   { "t": "Fenomenología y existencialismo", "paradas": [1, 11, 13, 8],
     "d": "Describir la experiencia tal como se vive y preguntarse qué hace con su libertad cada persona. Kierkegaard es el precursor; Unamuno, una voz cercana." },
   { "t": "Vitalismo", "paradas": [4, 13, 9],
     "d": "Nietzsche, Bergson y, a su manera, Ortega: la vida no cabe en los conceptos fijos." },
   { "t": "Lógica y filosofía analítica", "paradas": [3, 5, 6],
     "d": "Muchos problemas filosóficos nacen de no entender cómo funciona el lenguaje." },
   { "t": "Psicoanálisis", "paradas": [5],
     "d": "Freud: el yo no manda en su propia casa." },
   { "t": "Filosofía española", "paradas": [8, 9],
     "d": "Unamuno, Ortega y Zambrano piensan la vida concreta desde la filosofía y desde la literatura." }
  ],
  "rotulos": [
   { "t": "España", "tipo": "region", "lon": -3.0, "lat": 41.8 },
   { "t": "Francia", "tipo": "region", "lon": 2.4, "lat": 46.6 },
   { "t": "Italia", "tipo": "region", "lon": 11.6, "lat": 43.6 },
   { "t": "Suiza", "tipo": "region", "lon": 7.7, "lat": 46.75 },
   { "t": "Reino Unido", "tipo": "region", "lon": -2.1, "lat": 53.4, "partir": true },
   { "t": "Alemania", "tipo": "region", "lon": 9.7, "lat": 52.3 },
   { "t": "Austria", "tipo": "region", "lon": 14.3, "lat": 47.4 },
   { "t": "Dinamarca", "tipo": "region", "lon": 9.3, "lat": 56.1 },
   { "t": "Océano Atlántico", "tipo": "mar", "lon": -7.0, "lat": 45.6, "partir": true },
   { "t": "Mar del Norte", "tipo": "mar", "lon": 3.6, "lat": 55.3, "partir": true }
  ],
  "paradas": [
   { "lugar": "Copenhague", "anio": 1843, "fechas": "1813-1855", "lon": 12.57, "lat": 55.68, "biografia": ["kierkegaard"],
     "t": "Kierkegaard escribe casi toda su obra en esta ciudad, a menudo con seudónimos. Contra Hegel, recuerda que ningún sistema elige por ti. En 1843 publica <em>Temor y temblor</em>." },
   { "lugar": "Londres", "anio": 1867, "fechas": "s. XIX", "lon": -0.13, "lat": 51.51, "det": true, "biografia": ["mill"],
     "t": "En la capital de la revolución industrial, John Stuart Mill defiende la libertad individual y el voto de las mujeres. Marx, exiliado desde 1849, prepara <em>El capital</em> (1867) en la sala de lectura del Museo Británico. Aquí se refugia Freud en 1938." },
   { "lugar": "Jena", "anio": 1879, "fechas": "1874-1918", "lon": 11.59, "lat": 50.93, "biografia": ["frege"],
     "t": "Gottlob Frege, un profesor de matemáticas casi desconocido, publica la <em>Conceptografía</em> (1879) y crea con ella la lógica actual. Años después lo leerán Russell y Wittgenstein." },
   { "lugar": "Sils-Maria", "anio": 1883, "fechas": "veranos de 1881 y de 1883 a 1888", "lon": 9.764, "lat": 46.429, "biografia": ["nietzsche"],
     "t": "Nietzsche, retirado de su cátedra de Basilea por enfermedad, pasa los veranos en este pueblo de los Alpes suizos. Junto a un lago cercano sitúa él mismo, en agosto de 1881, la idea del eterno retorno." },
   { "lugar": "Viena", "anio": 1900, "anioGrupo": { "3": 1922 }, "fechas": "h. 1900-1938", "lon": 16.37, "lat": 48.21, "biografia": ["freud", "schlick", "carnap"],
     "t": "Freud publica <em>La interpretación de los sueños</em> (con fecha de 1900). En los años veinte, Schlick y Carnap reúnen al Círculo de Viena, que quiere una filosofía tan rigurosa como la ciencia. Wittgenstein nació aquí. Con el nazismo, casi todos se marchan." },
   { "lugar": "Cambridge", "anio": 1911, "fechas": "h. 1900-1951", "lon": 0.12, "lat": 52.20, "det": true, "biografia": ["russell", "wittgenstein", "moore"],
     "t": "Russell y Moore ponen en marcha la filosofía analítica. En 1911 llega Wittgenstein para estudiar con Russell; en 1929 vuelve y corrige sus propias ideas: el significado de una palabra está en su uso." },
   { "lugar": "Berlín", "anio": 1907, "fechas": "1898-1919", "lon": 13.40, "lat": 52.52, "biografia": ["luxemburgo", "benjamin"],
     "t": "Rosa Luxemburgo enseña economía en la escuela de su partido, publica <em>La acumulación del capital</em> (1913) y es asesinada en enero de 1919. Walter Benjamin, nacido en la ciudad, la deja en 1933, camino del exilio en París." },
   { "lugar": "Salamanca", "anio": 1913, "fechas": "1891-1936", "lon": -5.66, "lat": 40.97, "biografia": ["unamuno"],
     "t": "Unamuno, bilbaíno, es catedrático de griego y varias veces rector. Aquí escribe <em>Del sentimiento trágico de la vida</em> (1913): queremos no morir y la razón nos dice que moriremos." },
   { "lugar": "Madrid", "anio": 1914, "fechas": "h. 1910-1936", "lon": -3.70, "lat": 40.42, "biografia": ["ortega", "zambrano"],
     "t": "Ortega, catedrático de Metafísica desde 1910, publica las <em>Meditaciones del Quijote</em> (1914) y funda la <em>Revista de Occidente</em> (1923). María Zambrano es su alumna. La Guerra Civil lleva a los dos fuera de España; ella no volverá hasta 1984." },
   { "lugar": "Turín", "anio": 1919, "fechas": "1911-1922", "lon": 7.69, "lat": 45.07, "biografia": ["gramsci"],
     "t": "Entre las fábricas de esta ciudad, Antonio Gramsci funda en 1919 la revista <em>L'Ordine Nuovo</em>. Detenido por el régimen de Mussolini en 1926, pensará en la cárcel por qué la gente acepta el poder: la hegemonía." },
   { "lugar": "Friburgo", "anio": 1927, "fechas": "desde 1916", "lon": 7.85, "lat": 48.00, "biografia": ["husserl", "heidegger"],
     "t": "Husserl, que venía de Gotinga, enseña a volver «a las cosas mismas». Heidegger, su ayudante, publica <em>Ser y tiempo</em> en 1927 y le sucede en la cátedra. En 1933 Heidegger es rector y se afilia al partido nazi; Husserl, de origen judío, es apartado de la universidad." },
   { "lugar": "Fráncfort", "anio": 1931, "fechas": "desde 1923", "lon": 8.68, "lat": 50.11, "biografia": ["horkheimer", "adorno", "marcuse", "habermas"],
     "t": "Sede del Instituto de Investigación Social, que Horkheimer dirige desde los años treinta. Con los nazis se traslada a Nueva York; en torno a 1950 vuelve, con Horkheimer y Adorno. Su pregunta: ¿cómo pudo la razón acabar en barbarie? Habermas es el heredero que confía en el diálogo." },
   { "lugar": "París", "anio": 1943, "anioGrupo": { "2": 1907 }, "fechas": "s. XX", "lon": 2.35, "lat": 48.86, "biografia": ["sartre", "beauvoir", "camus", "bergson", "weil", "foucault"],
     "t": "A principios de siglo, las clases de Bergson sobre el tiempo vivido llenan el aula. En la ciudad ocupada, Sartre publica <em>El ser y la nada</em> (1943); en 1949, Beauvoir, <em>El segundo sexo</em>. Camus, que llega de Argelia, discute con ellos. Después, Foucault mirará de otro modo el poder." }
  ]
 }
};
