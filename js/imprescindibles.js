"use strict";
/* ===== Imprescindibles para la Historia de la Filosofía: nivel 5-1 (GENERADO, no editar a mano) =====
   node tools/build_imprescindibles.js · fuente: tools/imprescindibles_escala_2026-10-19.csv (escala del informe del 19-10-2026, §4).
   Criterio: primero la ley (decreto 76/2023: con asterisco = 4, nombrado = 3, no nombrado = 2 como mucho), después la PAU
   (lecturas = 5) y los criterios propios (±1, escritos en el motivo). Cada entrada: [nivel, motivo]. */
const IMPRESCINDIBLES = {
 "autores": {
  "platon": [
   5,
   "Entra en la PAU: se lee el libro VII de la República."
  ],
  "descartes": [
   5,
   "Entra en la PAU: se lee el Discurso del método, partes II a IV."
  ],
  "kant": [
   5,
   "Entra en la PAU: se lee «¿Qué es la Ilustración?»."
  ],
  "nietzsche": [
   5,
   "Entra en la PAU: se lee un capítulo de Ecce Homo, «Por qué soy un destino»."
  ],
  "beauvoir": [
   5,
   "Entra en la PAU: se lee la conclusión de El segundo sexo."
  ],
  "protagoras": [
   4,
   "Las críticas a los sofistas ya han salido en la PAU."
  ],
  "gorgias": [
   4,
   "Las críticas a los sofistas ya han salido en la PAU."
  ],
  "socrates": [
   4,
   "El intelectualismo moral y su crítica a los sofistas ya han salido en la PAU."
  ],
  "aspasia": [
   4,
   "La mujer en la cultura griega ya ha salido en la PAU."
  ],
  "diogenes": [
   4,
   "Es la figura más conocida del cinismo, una de las cuatro escuelas helenísticas."
  ],
  "aristoteles": [
   4,
   "Es el contraste obligado con Platón."
  ],
  "pirron": [
   4,
   "Fundó el escepticismo, una de las cuatro escuelas helenísticas."
  ],
  "epicuro": [
   4,
   "Fundó el epicureísmo, una de las cuatro escuelas helenísticas, y ayuda a escribir sobre la felicidad."
  ],
  "zenon": [
   4,
   "Fundó el estoicismo, una de las cuatro escuelas helenísticas."
  ],
  "agustin": [
   4,
   "La ciudad de Dios y el problema del mal son de lo que más se pregunta."
  ],
  "tomas": [
   4,
   "La relación entre la fe y la razón ya ha salido en la PAU; suyas son las cinco vías."
  ],
  "ockham": [
   4,
   "Hace falta para entender la separación entre la fe y la razón."
  ],
  "hobbes": [
   4,
   "Hace falta para entender el materialismo y el contrato social."
  ],
  "locke": [
   4,
   "Hace falta para entender el contrato social y los derechos naturales, y para comparar el empirismo con Descartes."
  ],
  "hume": [
   4,
   "Se compara con Descartes, y esa comparación ya ha salido en la PAU."
  ],
  "rousseau": [
   4,
   "Hace falta para entender el contrato social y la voluntad general."
  ],
  "bentham": [
   4,
   "Hace falta para entender el utilitarismo."
  ],
  "gouges": [
   4,
   "Es una de las figuras de la primera ola feminista."
  ],
  "wollstonecraft": [
   4,
   "Es una de las figuras de la primera ola feminista; el pensamiento feminista ya ha salido en la PAU."
  ],
  "mill": [
   4,
   "Hace falta para comparar el utilitarismo con la ética de Kant."
  ],
  "marx": [
   4,
   "Es lo que más se pregunta del siglo XIX; la alienación ya ha salido en la PAU."
  ],
  "freud": [
   4,
   "Es uno de los tres «maestros de la sospecha», con Marx y Nietzsche."
  ],
  "ortega": [
   4,
   "Su idea del ser humano como proyecto abierto ya ha salido en la PAU."
  ],
  "horkheimer": [
   4,
   "Hace falta para entender la Escuela de Fráncfort."
  ],
  "adorno": [
   4,
   "Hace falta para entender la Escuela de Fráncfort."
  ],
  "zambrano": [
   4,
   "Hace falta para entender la razón poética."
  ],
  "sartre": [
   4,
   "Se compara con Beauvoir, y su idea del proyecto abierto ya ha salido en la PAU."
  ],
  "arendt": [
   5,
   "Entra en la PAU."
  ],
  "habermas": [
   4,
   "Hace falta para entender el debate sobre la modernidad y la polémica con Popper."
  ],
  "tales": [
   3,
   "Ayuda a entender el paso del mito al logos."
  ],
  "anaximandro": [
   3,
   "Es un presocrático; suya es la idea del ápeiron."
  ],
  "anaximenes": [
   3,
   "Es uno de los presocráticos, los primeros filósofos griegos."
  ],
  "pitagoras": [
   3,
   "Ayuda a entender las matemáticas y el alma en Platón."
  ],
  "jenofanes": [
   3,
   "Es un presocrático conocido por su crítica de la religión."
  ],
  "heraclito": [
   3,
   "Ayuda a entender el problema del cambio, que Platón hereda."
  ],
  "parmenides": [
   3,
   "Sin su ser inmutable no se entiende la teoría de las Ideas de Platón."
  ],
  "anaxagoras": [
   3,
   "Es un presocrático; suya es la idea del nous."
  ],
  "empedocles": [
   3,
   "Es uno de los presocráticos, los primeros filósofos griegos."
  ],
  "zenon_elea": [
   3,
   "Es un presocrático conocido por sus paradojas."
  ],
  "meliso": [
   3,
   "Es un presocrático de la escuela de Elea."
  ],
  "leucipo": [
   3,
   "Es un presocrático; con él empieza el atomismo."
  ],
  "filolao": [
   3,
   "Es un presocrático de la escuela pitagórica."
  ],
  "democrito": [
   3,
   "Su atomismo es la raíz del materialismo moderno."
  ],
  "antistenes": [
   3,
   "Ayuda a entender el cinismo."
  ],
  "arquitas": [
   3,
   "Es un presocrático de la escuela pitagórica."
  ],
  "crates": [
   3,
   "Ayuda a entender el cinismo."
  ],
  "cleantes": [
   3,
   "Ayuda a entender el estoicismo."
  ],
  "timon": [
   3,
   "Ayuda a entender el escepticismo."
  ],
  "arcesilao": [
   3,
   "Ayuda a entender el escepticismo."
  ],
  "crisipo": [
   3,
   "Ayuda a entender el estoicismo."
  ],
  "carneades": [
   3,
   "Ayuda a entender el escepticismo."
  ],
  "seneca": [
   3,
   "Ayuda a entender el estoicismo y a escribir sobre la felicidad."
  ],
  "epicteto": [
   3,
   "Ayuda a entender el estoicismo."
  ],
  "marco_aurelio": [
   3,
   "Ayuda a entender el estoicismo."
  ],
  "hipatia": [
   3,
   "Está entre los nombres que hay que conocer."
  ],
  "anselmo": [
   3,
   "Ayuda a entender los argumentos sobre la existencia de Dios."
  ],
  "hildegarda": [
   3,
   "La mujer en la cultura medieval ya ha salido en la PAU."
  ],
  "averroes": [
   3,
   "Ayuda a entender el debate entre la fe y la razón."
  ],
  "maquiavelo": [
   3,
   "Está entre los nombres que hay que conocer."
  ],
  "copernico": [
   3,
   "Ayuda a entender la revolución científica."
  ],
  "lutero": [
   3,
   "Ayuda a entender el protestantismo."
  ],
  "calvino": [
   3,
   "Ayuda a entender el protestantismo."
  ],
  "francis_bacon": [
   3,
   "Defiende el método inductivo, que se compara con el de Descartes."
  ],
  "galileo": [
   3,
   "Ayuda a entender la revolución científica."
  ],
  "kepler": [
   3,
   "Ayuda a entender la revolución científica."
  ],
  "newton": [
   3,
   "Ayuda a entender la revolución científica."
  ],
  "montesquieu": [
   3,
   "Ayuda a entender la separación de poderes."
  ],
  "voltaire": [
   3,
   "Ayuda a entender la Ilustración."
  ],
  "lamettrie": [
   3,
   "Ayuda a entender el materialismo de la Ilustración."
  ],
  "diderot": [
   3,
   "Ayuda a entender la Ilustración y la Enciclopedia."
  ],
  "helvetius": [
   3,
   "Ayuda a entender el materialismo de la Ilustración."
  ],
  "dalembert": [
   3,
   "Ayuda a entender la Ilustración y la Enciclopedia."
  ],
  "holbach": [
   3,
   "Ayuda a entender el materialismo de la Ilustración."
  ],
  "smith": [
   3,
   "Ayuda a entender el liberalismo y el origen del capitalismo."
  ],
  "condorcet": [
   3,
   "Ayuda a entender la Ilustración y su idea del progreso y de los derechos."
  ],
  "hegel": [
   3,
   "Sin su dialéctica no se entiende la de Marx."
  ],
  "comte": [
   3,
   "Está entre los nombres que hay que conocer."
  ],
  "feuerbach": [
   3,
   "Su idea de la alienación religiosa es el puente hacia Marx."
  ],
  "unamuno": [
   3,
   "Está entre los nombres que hay que conocer."
  ],
  "russell": [
   3,
   "Ayuda a entender la filosofía analítica."
  ],
  "moore": [
   3,
   "Ayuda a entender la filosofía analítica."
  ],
  "schlick": [
   3,
   "Ayuda a entender la filosofía analítica y el Círculo de Viena."
  ],
  "wittgenstein": [
   3,
   "Está entre los nombres que hay que conocer."
  ],
  "heidegger": [
   3,
   "Está entre los nombres que hay que conocer."
  ],
  "carnap": [
   3,
   "Ayuda a entender la filosofía analítica y el Círculo de Viena."
  ],
  "benjamin": [
   3,
   "Ayuda a entender la Escuela de Fráncfort."
  ],
  "marcuse": [
   3,
   "Ayuda a entender la Escuela de Fráncfort."
  ],
  "popper": [
   3,
   "Ayuda a entender la polémica entre Popper y Habermas."
  ],
  "camus": [
   3,
   "Ayuda a entender el existencialismo."
  ],
  "rawls": [
   3,
   "Está entre los nombres que hay que conocer."
  ],
  "lyotard": [
   3,
   "Ayuda a entender el fin de los grandes relatos, una idea central de la posmodernidad."
  ],
  "bauman": [
   3,
   "Ayuda a entender los retos del siglo XXI."
  ],
  "deleuze": [
   3,
   "Ayuda a entender la posmodernidad."
  ],
  "foucault": [
   3,
   "Ayuda a entender la posmodernidad, frente a Habermas."
  ],
  "txillardegi": [
   3,
   "Está entre los nombres que hay que conocer."
  ],
  "baudrillard": [
   3,
   "Ayuda a entender la posmodernidad y la idea de simulacro."
  ],
  "derrida": [
   3,
   "Ayuda a entender la posmodernidad y la deconstrucción."
  ],
  "rorty": [
   3,
   "Ayuda a entender la posmodernidad."
  ],
  "vattimo": [
   3,
   "Ayuda a entender la posmodernidad y el pensamiento débil."
  ],
  "azurmendi": [
   3,
   "Está entre los nombres que hay que conocer."
  ],
  "nussbaum": [
   3,
   "Ayuda a entender los retos del siglo XXI."
  ],
  "butler": [
   3,
   "Continúa ideas de Beauvoir y ayuda a entender los retos del siglo XXI."
  ],
  "han": [
   3,
   "Ayuda a entender los retos del siglo XXI."
  ],
  "herrero": [
   3,
   "Ayuda a entender los retos del siglo XXI."
  ],
  "klein": [
   3,
   "Ayuda a entender los retos del siglo XXI."
  ],
  "preciado": [
   3,
   "Ayuda a entender los retos del siglo XXI."
  ],
  "homero": [
   2,
   "Ayuda a entender el mito."
  ],
  "hesiodo": [
   2,
   "Ayuda a entender el mito."
  ],
  "plotino": [
   2,
   "Es el puente entre Platón y Agustín."
  ],
  "boecio": [
   2,
   "Ayuda a entender el problema de los universales y el debate entre la fe y la razón."
  ],
  "avicena": [
   2,
   "Ayuda a entender la fe y la razón en el islam."
  ],
  "abelardo": [
   2,
   "Ayuda a entender el problema de los universales."
  ],
  "maimonides": [
   2,
   "Ayuda a entender la fe y la razón en el judaísmo."
  ],
  "pizan": [
   2,
   "Ayuda a entender el lugar de la mujer en la Edad Media y las utopías."
  ],
  "pico": [
   2,
   "Ayuda a entender la dignidad humana en el Renacimiento."
  ],
  "erasmo": [
   2,
   "Ayuda a entender el humanismo."
  ],
  "tomas_moro": [
   2,
   "Ayuda a entender las utopías."
  ],
  "montaigne": [
   2,
   "Ayuda a entender a Descartes, que responde al escepticismo de su época."
  ],
  "isabel": [
   2,
   "Discutió con Descartes sobre su filosofía."
  ],
  "spinoza": [
   2,
   "Su monismo se opone al dualismo de Descartes."
  ],
  "leibniz": [
   2,
   "Ayuda a entender el racionalismo y el debate sobre la sustancia."
  ],
  "berkeley": [
   2,
   "Ayuda a entender el empirismo."
  ],
  "schopenhauer": [
   2,
   "Ayuda a entender a Nietzsche."
  ],
  "darwin": [
   2,
   "Ayuda a entender a los «maestros de la sospecha»."
  ],
  "kierkegaard": [
   2,
   "Es el precursor del existencialismo."
  ],
  "zetkin": [
   2,
   "Ayuda a entender la crítica del capitalismo."
  ],
  "husserl": [
   2,
   "Ayuda a entender a Heidegger, que parte de su fenomenología."
  ],
  "salome": [
   2,
   "Ayuda a entender a Nietzsche."
  ],
  "luxemburgo": [
   2,
   "Ayuda a entender la crítica del capitalismo."
  ],
  "maeztu": [
   2,
   "Ayuda a entender la filosofía en Euskal Herria."
  ],
  "gramsci": [
   2,
   "Ayuda a entender la hegemonía y la crítica del capitalismo."
  ],
  "gaos": [
   2,
   "Ayuda a entender la Escuela de Madrid y el exilio."
  ],
  "ricoeur": [
   2,
   "Acuñó la expresión «maestros de la sospecha»."
  ],
  "kuhn": [
   2,
   "Ayuda a entender la filosofía de la ciencia."
  ],
  "solon": [
   1,
   "Es una ampliación: para saber más."
  ],
  "lao_zi": [
   1,
   "Es una ampliación: para saber más."
  ],
  "confucio": [
   1,
   "Es una ampliación: para saber más."
  ],
  "policleto": [
   1,
   "Es una ampliación: para saber más."
  ],
  "buda": [
   1,
   "Es una ampliación: para saber más."
  ],
  "trasimaco": [
   1,
   "Es una ampliación: para saber más."
  ],
  "hipias": [
   1,
   "Es una ampliación: para saber más."
  ],
  "aristipo": [
   1,
   "Es una ampliación: para saber más."
  ],
  "espeusipo": [
   1,
   "Es una ampliación: para saber más."
  ],
  "mencio": [
   1,
   "Es una ampliación: para saber más."
  ],
  "teofrasto": [
   1,
   "Es una ampliación: para saber más."
  ],
  "hiparquia": [
   1,
   "Es una ampliación: para saber más."
  ],
  "straton": [
   1,
   "Es una ampliación: para saber más."
  ],
  "ciceron": [
   1,
   "Es una ampliación: para saber más."
  ],
  "quintiliano": [
   1,
   "Es una ampliación: para saber más."
  ],
  "tertuliano": [
   1,
   "Es una ampliación: para saber más."
  ],
  "isidoro": [
   1,
   "Es una ampliación: para saber más."
  ],
  "al_kindi": [
   1,
   "Es una ampliación: para saber más."
  ],
  "escoto_erigena": [
   1,
   "Es una ampliación: para saber más."
  ],
  "al_ghazali": [
   1,
   "Es una ampliación: para saber más."
  ],
  "avempace": [
   1,
   "Es una ampliación: para saber más."
  ],
  "eloisa": [
   1,
   "Es una ampliación: para saber más."
  ],
  "alberto_magno": [
   1,
   "Es una ampliación: para saber más."
  ],
  "buenaventura": [
   1,
   "Es una ampliación: para saber más."
  ],
  "roger_bacon": [
   1,
   "Es una ampliación: para saber más."
  ],
  "llull": [
   1,
   "Es una ampliación: para saber más."
  ],
  "porete": [
   1,
   "Es una ampliación: para saber más."
  ],
  "dante": [
   1,
   "Es una ampliación: para saber más."
  ],
  "duns_escoto": [
   1,
   "Es una ampliación: para saber más."
  ],
  "nicolas_cusa": [
   1,
   "Es una ampliación: para saber más."
  ],
  "leonardo": [
   1,
   "Es una ampliación: para saber más."
  ],
  "vitoria": [
   1,
   "Es una ampliación: para saber más."
  ],
  "las_casas": [
   1,
   "Es una ampliación: para saber más."
  ],
  "sepulveda": [
   1,
   "Es una ampliación: para saber más."
  ],
  "vives": [
   1,
   "Es una ampliación: para saber más."
  ],
  "servet": [
   1,
   "Es una ampliación: para saber más."
  ],
  "giordano_bruno": [
   1,
   "Es una ampliación: para saber más."
  ],
  "suarez": [
   1,
   "Es una ampliación: para saber más."
  ],
  "campanella": [
   1,
   "Es una ampliación: para saber más."
  ],
  "harvey": [
   1,
   "Es una ampliación: para saber más."
  ],
  "gracian": [
   1,
   "Es una ampliación: para saber más."
  ],
  "pascal": [
   1,
   "Es una ampliación: para saber más."
  ],
  "malebranche": [
   1,
   "Es una ampliación: para saber más."
  ],
  "bayle": [
   1,
   "Es una ampliación: para saber más."
  ],
  "feijoo": [
   1,
   "Es una ampliación: para saber más."
  ],
  "du_chatelet": [
   1,
   "Es una ampliación: para saber más."
  ],
  "euler": [
   1,
   "Es una ampliación: para saber más."
  ],
  "mably": [
   1,
   "Es una ampliación: para saber más."
  ],
  "baumgarten": [
   1,
   "Es una ampliación: para saber más."
  ],
  "morelly": [
   1,
   "Es una ampliación: para saber más."
  ],
  "lessing": [
   1,
   "Es una ampliación: para saber más."
  ],
  "mendelssohn": [
   1,
   "Es una ampliación: para saber más."
  ],
  "hamann": [
   1,
   "Es una ampliación: para saber más."
  ],
  "jefferson": [
   1,
   "Es una ampliación: para saber más."
  ],
  "jacobi": [
   1,
   "Es una ampliación: para saber más."
  ],
  "paley": [
   1,
   "Es una ampliación: para saber más."
  ],
  "lamarck": [
   1,
   "Es una ampliación: para saber más."
  ],
  "herder": [
   1,
   "Es una ampliación: para saber más."
  ],
  "jovellanos": [
   1,
   "Es una ampliación: para saber más."
  ],
  "goethe": [
   1,
   "Es una ampliación: para saber más."
  ],
  "roux": [
   1,
   "Es una ampliación: para saber más."
  ],
  "hamilton": [
   1,
   "Es una ampliación: para saber más."
  ],
  "godwin": [
   1,
   "Es una ampliación: para saber más."
  ],
  "hebert": [
   1,
   "Es una ampliación: para saber más."
  ],
  "schiller": [
   1,
   "Es una ampliación: para saber más."
  ],
  "babeuf": [
   1,
   "Es una ampliación: para saber más."
  ],
  "saint-simon": [
   1,
   "Es una ampliación: para saber más."
  ],
  "buonarroti": [
   1,
   "Es una ampliación: para saber más."
  ],
  "fichte": [
   1,
   "Es una ampliación: para saber más."
  ],
  "malthus": [
   1,
   "Es una ampliación: para saber más."
  ],
  "schleiermacher": [
   1,
   "Es una ampliación: para saber más."
  ],
  "holderlin": [
   1,
   "Es una ampliación: para saber más."
  ],
  "leclerc": [
   1,
   "Es una ampliación: para saber más."
  ],
  "owen": [
   1,
   "Es una ampliación: para saber más."
  ],
  "fourier": [
   1,
   "Es una ampliación: para saber más."
  ],
  "novalis": [
   1,
   "Es una ampliación: para saber más."
  ],
  "schlegel": [
   1,
   "Es una ampliación: para saber más."
  ],
  "laborde": [
   1,
   "Es una ampliación: para saber más."
  ],
  "thompson": [
   1,
   "Es una ampliación: para saber más."
  ],
  "schelling": [
   1,
   "Es una ampliación: para saber más."
  ],
  "lamennais": [
   1,
   "Es una ampliación: para saber más."
  ],
  "cabet": [
   1,
   "Es una ampliación: para saber más."
  ],
  "heine": [
   1,
   "Es una ampliación: para saber más."
  ],
  "balzac": [
   1,
   "Es una ampliación: para saber más."
  ],
  "de_morgan": [
   1,
   "Es una ampliación: para saber más."
  ],
  "gay": [
   1,
   "Es una ampliación: para saber más."
  ],
  "considerant": [
   1,
   "Es una ampliación: para saber más."
  ],
  "dezamy": [
   1,
   "Es una ampliación: para saber más."
  ],
  "proudhon": [
   1,
   "Es una ampliación: para saber más."
  ],
  "balmes": [
   1,
   "Es una ampliación: para saber más."
  ],
  "dickens": [
   1,
   "Es una ampliación: para saber más."
  ],
  "buchner": [
   1,
   "Es una ampliación: para saber más."
  ],
  "boole": [
   1,
   "Es una ampliación: para saber más."
  ],
  "mendel": [
   1,
   "Es una ampliación: para saber más."
  ],
  "wallace": [
   1,
   "Es una ampliación: para saber más."
  ],
  "tylor": [
   1,
   "Es una ampliación: para saber más."
  ],
  "venn": [
   1,
   "Es una ampliación: para saber más."
  ],
  "kropotkin": [
   1,
   "Es una ampliación: para saber más."
  ],
  "james": [
   1,
   "Es una ampliación: para saber más."
  ],
  "frege": [
   1,
   "Es una ampliación: para saber más."
  ],
  "bergson": [
   1,
   "Es una ampliación: para saber más."
  ],
  "dewey": [
   1,
   "Es una ampliación: para saber más."
  ],
  "whitehead": [
   1,
   "Es una ampliación: para saber más."
  ],
  "weber": [
   1,
   "Es una ampliación: para saber más."
  ],
  "curie": [
   1,
   "Es una ampliación: para saber más."
  ],
  "kollontai": [
   1,
   "Es una ampliación: para saber más."
  ],
  "scheler": [
   1,
   "Es una ampliación: para saber más."
  ],
  "einstein": [
   1,
   "Es una ampliación: para saber más."
  ],
  "jaspers": [
   1,
   "Es una ampliación: para saber más."
  ],
  "sapir": [
   1,
   "Es una ampliación: para saber más."
  ],
  "duchamp": [
   1,
   "Es una ampliación: para saber más."
  ],
  "whorf": [
   1,
   "Es una ampliación: para saber más."
  ],
  "gadamer": [
   1,
   "Es una ampliación: para saber más."
  ],
  "ryle": [
   1,
   "Es una ampliación: para saber más."
  ],
  "copleston": [
   1,
   "Es una ampliación: para saber más."
  ],
  "weil": [
   1,
   "Es una ampliación: para saber más."
  ],
  "turing": [
   1,
   "Es una ampliación: para saber más."
  ],
  "shannon": [
   1,
   "Es una ampliación: para saber más."
  ],
  "franklin": [
   1,
   "Es una ampliación: para saber más."
  ],
  "danto": [
   1,
   "Es una ampliación: para saber más."
  ],
  "feyerabend": [
   1,
   "Es una ampliación: para saber más."
  ],
  "dickie": [
   1,
   "Es una ampliación: para saber más."
  ],
  "wilson": [
   1,
   "Es una ampliación: para saber más."
  ],
  "heller": [
   1,
   "Es una ampliación: para saber más."
  ],
  "debord": [
   1,
   "Es una ampliación: para saber más."
  ],
  "ingham": [
   1,
   "Es una ampliación: para saber más."
  ],
  "chalmers": [
   1,
   "Es una ampliación: para saber más."
  ],
  "bostrom": [
   1,
   "Es una ampliación: para saber más."
  ]
 },
 "temasHf": {
  "1": [
   3,
   "Es el punto de partida: por qué la filosofía es histórica y universal a la vez."
  ],
  "2": [
   3,
   "Ayuda a entender cómo trabaja la filosofía."
  ],
  "3": [
   3,
   "Ayuda a entender cómo nace la filosofía."
  ],
  "4": [
   3.5,
   "Ayuda a entender a Platón y a Aristóteles."
  ],
  "5": [
   4,
   "Las críticas a los sofistas ya han salido en la PAU."
  ],
  "6": [
   5,
   "Entra en la PAU: se lee el libro VII de la República."
  ],
  "7": [
   5,
   "Hace falta para entender a Platón, que entra en la PAU."
  ],
  "8": [
   5,
   "Hace falta para entender a Platón, que entra en la PAU."
  ],
  "9": [
   5,
   "Hace falta para entender a Platón, que entra en la PAU."
  ],
  "10": [
   4,
   "Explica las cuatro escuelas helenísticas."
  ],
  "11": [
   3,
   "Ayuda a entender la filosofía de la Edad Media."
  ],
  "12": [
   3.5,
   "La relación entre la fe y la razón ya ha salido en la PAU."
  ],
  "13": [
   3.5,
   "Ayuda a entender a Descartes y el comienzo de la filosofía moderna."
  ],
  "14": [
   5,
   "Entra en la PAU: se lee el Discurso del método, partes II a IV."
  ],
  "15": [
   5,
   "Hace falta para entender a Descartes, que entra en la PAU."
  ],
  "16": [
   4,
   "Hace falta para entender el contrato social: de dónde salen la sociedad y el poder."
  ],
  "17": [
   3.5,
   "Ayuda a entender la crítica que Marx hace del capitalismo."
  ],
  "18": [
   5,
   "Entra en la PAU: se lee «¿Qué es la Ilustración?»."
  ],
  "19": [
   5,
   "Hace falta para entender a Kant, que entra en la PAU."
  ],
  "20": [
   4,
   "Hace falta para comparar el utilitarismo con la ética de Kant."
  ],
  "21": [
   5,
   "Entra en la PAU: se lee Ecce Homo, de Nietzsche, y también está Marx."
  ],
  "22": [
   4,
   "Hace falta para entender la Escuela de Fráncfort y a Hannah Arendt."
  ],
  "23": [
   3,
   "Ayuda a entender qué queda de Nietzsche en la posmodernidad."
  ],
  "24": [
   3,
   "Ayuda a entender la filosofía analítica."
  ],
  "25": [
   3.5,
   "Ayuda a entender a Sartre y a Beauvoir."
  ],
  "26": [
   5,
   "Entra en la PAU: se lee la conclusión de El segundo sexo."
  ],
  "27": [
   3,
   "Ayuda a entender los retos del siglo XXI."
  ],
  "hf-ap": [
   5,
   "Entra en la PAU: se lee el libro VII de la República."
  ],
  "hf-aa": [
   5,
   "Es el sistema de Aristóteles completo, el contraste obligado con Platón."
  ],
  "hf-descartes-makro": [
   5,
   "Entra en la PAU: se lee el Discurso del método, partes II a IV."
  ]
 },
 "diccionarioGrupos": {
  "1": [
   5,
   "Vocabulario de República VII, lectura de la PAU"
  ],
  "2": [
   5,
   "El alma en Platón: el epígrafe que más ha caído en la PAU"
  ],
  "3": [
   5,
   "El intelectualismo moral ya ha salido en la PAU, en la disertación."
  ],
  "4": [
   5,
   "Vocabulario del Discurso del método, lectura de la PAU"
  ],
  "5": [
   5,
   "Vocabulario de ¿Qué es la Ilustración? y de la filosofía de Kant, lectura de la PAU"
  ],
  "6": [
   5,
   "Vocabulario de Ecce Homo, lectura de la PAU"
  ],
  "7": [
   5,
   "Vocabulario de El segundo sexo, lectura de la PAU"
  ],
  "8": [
   4,
   "Nietzsche: ha caído en la PAU o lo pide su lectura"
  ],
  "9": [
   4,
   "Vocabulario básico, de Grecia al helenismo."
  ],
  "10": [
   4,
   "Vocabulario básico, de la Edad Media a la Modernidad."
  ],
  "11": [
   4,
   "Vocabulario básico, de la Modernidad a la posmodernidad."
  ],
  "12": [
   3,
   "Hace falta para entender lo más importante."
  ],
  "13": [
   2,
   "Contexto o ampliación útil para argumentar en la disertación"
  ],
  "14": [
   1,
   "Curiosidad o ampliación"
  ],
  "15": [
   4,
   "Vocabulario básico de la Ética de Spinoza."
  ]
 }
};
