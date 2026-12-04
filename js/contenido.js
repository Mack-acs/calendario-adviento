// Aquí vive el contenido de cada casilla. Edita los textos entre comillas.
// "tipo" decide qué plantilla se usa; "datos" son los textos de esa plantilla.
// \n dentro de un texto es un salto de línea.

const CONTENIDO = {
  1: { titulo: "Sobre de bienvenida", tipo: "carta", datos: {
    texto: "Hola.\n\nHice esto con mucho cariño para acompañarte hasta Navidad. Cada día se abre una casilla nueva, y cada una es un regalo distinto.\n\nNo te adelantes, que las futuras están bloqueadas. Empieza ya." } },

  2: { titulo: "Jardín que florece", tipo: "jardin", datos: {
    intro: "Toca cada brote para verlo florecer.",
    items: [
      { etiqueta: "Peonía",  texto: "Como la peonía, llegas y llenas todo de color." },
      { etiqueta: "Tulipán", texto: "Como el tulipán, siempre vuelves a florecer, incluso después del frío." },
      { etiqueta: "Nenúfar", texto: "Como el nenúfar, sigues brillando aunque el agua se mueva." }
    ] } },

  3: { titulo: "¿Qué flor eres?", tipo: "quiz", datos: {
    preguntas: [
      { texto: "Un día libre perfecto es...", opciones: [
        { texto: "Leyendo mientras llueve afuera", da: "nenufar" },
        { texto: "Arreglándome bonito para lucirme", da: "peonia" },
        { texto: "Viendo un anime sin parar", da: "tulipan" } ] },
      { texto: "Tu superpoder sería...", opciones: [
        { texto: "Hacer reír a cualquiera", da: "tulipan" },
        { texto: "Calmar cualquier tormenta", da: "nenufar" },
        { texto: "Brillar con solo entrar a un lugar", da: "peonia" } ] },
      { texto: "Si fueras un clima, serías...", opciones: [
        { texto: "Una lluvia suave", da: "nenufar" },
        { texto: "Un sol de primavera", da: "tulipan" },
        { texto: "Un atardecer de otoño", da: "peonia" } ] }
    ],
    resultados: {
      peonia:  { titulo: "Eres una peonía", texto: "Elegante, con presencia, de las que llenan todo de color." },
      tulipan: { titulo: "Eres un tulipán", texto: "Alegre, divertida, de las que contagian buen humor." },
      nenufar: { titulo: "Eres un nenúfar", texto: "Tranquila, profunda, de las que flotan sin perder su belleza." }
    } } },

  4: { titulo: "Carta de personaje", tipo: "ficha", datos: {
    lineas: [
      "Nombre: Mey",
      "Elemento: Brillo",
      "Arma: sarcasmo afilado",
      "Talento: hacer reír en el peor momento",
      "Constelación: la Luna y la Estrella",
      "Habilidad definitiva: abrazo a distancia"
    ],
    pie: "Rareza: 5 estrellas." } },

  5: { titulo: "Lluvia rosa", tipo: "tarjetas", datos: {
    intro: "Toca una gota.",
    items: [
      { etiqueta: "Gota 1", texto: "Admiro que sigas adelante aun en los días difíciles." },
      { etiqueta: "Gota 2", texto: "Me haces reír como casi nadie." },
      { etiqueta: "Gota 3", texto: "Haces que me sienta acompañada." },
      { etiqueta: "Gota 4", texto: "Hay cosas que solo tú y yo entendemos." },
      { etiqueta: "Gota 5", texto: "Me alegra poder ser yo contigo." }
    ] } },

  6: { titulo: "Rasca y descubre", tipo: "rasca", datos: {
    pista: "Rasca aquí",
    texto: "Eres de mis cosas favoritas en el mundo." } },

  7: { titulo: "Frasco de papelitos", tipo: "tarjetas", datos: {
    aleatorio: true,
    boton: "Sacar un papelito",
    intro: "Hay seis papelitos en el frasco.",
    items: [
      "Me gusta mucho que existas.",
      "Puedes contarme lo que sea.",
      "Reto de hoy: di una cosa bonita de ti.",
      "Contigo aprendí que la distancia no borra el cariño.",
      "Hoy toma agüita y descansa un rato.",
      "Abrazo apretado, de los que duran. Ya llegó."
    ] } },

  8: { titulo: "Ábrelo cuando...", tipo: "tarjetas", datos: {
    intro: "Elige el sobre que necesites hoy.",
    items: [
      { etiqueta: "Cuando estés triste",       texto: "Está bien no estar bien. Esto va a pasar, y mientras tanto aquí estoy." },
      { etiqueta: "Cuando no puedas dormir",   texto: "Respira despacio. Imagina lluvia suave. Lo de mañana puede esperar a mañana." },
      { etiqueta: "Cuando necesites reír",     texto: "¿Qué le dice un árbol de Navidad a otro? Oye, se te fundió el foquito." }
    ] } },

  9: { titulo: "Atrapa estrellas", tipo: "estrellas", datos: {
    intro: "Atrapa cada estrella, Mey.",
    mensajes: ["Una para tu risa.", "Una para tu paciencia.", "Una para tus ideas.", "Una para tu forma de querer.", "Y una para que nunca te falte luz."],
    final: "Las cinco son tuyas." } },

  10: { titulo: "Memorama de nosotras", tipo: "memorama", datos: {
    intro: "Encuentra las parejas. Cada una esconde algo que me recuerda a ti.",
    final: "Las encontraste todas. Todo esto me recuerda a ti.",
    pares: [
      { simbolo: "Luna",     texto: "La luna de nuestra pulsera: aunque estemos lejos, es la misma luna para las dos." },
      { simbolo: "Estrella", texto: "La estrella: brilla incluso en los días nublados, como tú." },
      { simbolo: "Peonía",   texto: "La peonía: tu flor. Cada vez que veo una, pienso en ti." },
      { simbolo: "Lluvia",   texto: "La lluvia: sé que te encanta, y ahora a mí también me recuerda a ti." },
      { simbolo: "Libro",    texto: "Los libros: tus mundos favoritos para escaparte un rato." },
      { simbolo: "Pulsera",  texto: "La pulsera: nuestra promesa de seguir cerca." }
    ] } },

  11: { titulo: "Constelación", tipo: "constelacion", datos: {
    intro: "Une las estrellas en orden, del 1 al 10.",
    puntos: [[50,12],[60,38],[88,40],[66,58],[76,86],[50,70],[24,86],[34,58],[12,40],[40,38]],
    final: "Es tu estrella, Mey. La encontraste." } },

  12: { titulo: "Certificado oficial", tipo: "ficha", datos: {
    lineas: [
      "Se otorga a: la mejor amiga del mundo",
      "Por: ser como eres y no cambiar nunca",
      "Válido: de por vida y a cualquier distancia",
      "Folio: 0001-2026"
    ],
    pie: "Firmado y sellado con mucho cariño." } },

  13: { titulo: "Cielo de deseos", tipo: "deseos", datos: {
    intro: "Cada farolito lleva un deseo para ti.",
    deseos: ["Que duermas tranquila.", "Que encuentres un libro que te encante.", "Que te salga bien eso que te preocupa.", "Que te rías hasta que te duela la panza.", "Que siempre sepas cuánto te quiero."] } },

  14: { titulo: "La foto juntas", tipo: "foto", datos: {
    src: "img/foto-juntas.jpg",
    pie: "Una de mis fotos favoritas." } },

  15: { titulo: "Libro de páginas", tipo: "libro", datos: {
    paginas: [
      "Había una vez una chica que no sabía cuánto brillaba.",
      "Algunos días el cielo se le nublaba y creía que su luz se había apagado.",
      "Pero las estrellas no se apagan por estar detrás de las nubes.",
      "Ella seguía ahí, haciendo más bonito todo lo que tocaba.",
      "La chica se llama Mey. Y este libro todavía no termina."
    ] } },

  16: { titulo: "Mapa de la distancia", tipo: "distancia", datos: {
    intro: "Aunque no podamos vernos seguido, hay cosas que sí llegan.",
    boton: "Mandar un abrazo",
    final: "Abrazo entregado. Puedes pedir otro cuando quieras." } },

  17: { titulo: "Galleta de la fortuna", tipo: "tarjetas", datos: {
    aleatorio: true,
    boton: "Abrir la galleta",
    intro: "Rompe la galleta para leer tu fortuna.",
    items: [
      "Pronto recibirás un mensaje que te hará sonreír.",
      "Alguien muy lejos está pensando en ti ahora mismo.",
      "Este año vas a lograr algo que hoy te parece imposible.",
      "Una amiga te va a mandar un meme a la hora menos pensada.",
      "Tu brillo no se apaga, aunque haya días nublados.",
      "En el futuro hay un abrazo esperándote."
    ] } },

  18: { titulo: "Sopa de letras", tipo: "sopa", datos: {
    intro: "Toca la primera y la última letra de cada palabra.",
    palabras: ["MEY", "LUNA", "ESTRELLA", "PEONIA", "LLUVIA", "LIBRO"],
    final: "Encontraste todo lo que me recuerda a ti." } },

  19: { titulo: "Cofre con candados", tipo: "cofre", datos: {
    candados: [
      { texto: "¿Qué flor eres para mí?", opciones: ["Girasol", "Peonía", "Margarita"], correcta: 1 },
      { texto: "¿Qué dos figuras tiene nuestra pulsera?", opciones: ["Luna y estrella", "Sol y nube", "Corazón y llave"], correcta: 0 },
      { texto: "¿Cuánto te quiero?", opciones: ["Poquito", "Más o menos", "Muchísimo"], correcta: 2 }
    ],
    final: "Adentro hay un vale que no caduca: cuando necesites que te escuche, aquí estoy." } },

  20: { titulo: "Tu año según yo", tipo: "diapositivas", datos: {
    laminas: [
      { grande: "Top 1",       texto: "Lo mejor de mi año: haberte tenido cerca, aunque sea a distancia." },
      { grande: "Infinito",    texto: "Veces que me hiciste reír sin proponértelo." },
      { grande: "5 estrellas", texto: "Calificación de tu amistad. Cero reseñas negativas." },
      { grande: "0 km",        texto: "Distancia entre tú y mis ganas de que te vaya bien. Cualquier otro kilometraje no cuenta." },
      { grande: "Peonía",      texto: "Tu flor del año: floreciendo en pleno invierno." },
      { grande: "2027",        texto: "Lo que viene: más mensajes, más risas y un año entero para seguir brillando." }
    ] } },

  21: { titulo: "Árbol de Navidad", tipo: "arbol", datos: {
    intro: "Decora el árbol. Cada esfera dice algo de ti.",
    mensajes: ["Eres divertida.", "Eres valiente.", "Eres creativa.", "Eres tierna.", "Eres inteligente.", "Eres única.", "Eres importante para mí.", "Eres luz."],
    final: "¡Árbol encendido!" } },

  22: { titulo: "Historia interactiva", tipo: "historia", datos: {
    escenas: {
      inicio:  { texto: "Es Nochebuena y la estrella de la punta del árbol desapareció. ¿Dónde buscas, Mey?", opciones: [ { texto: "En el jardín nevado", va: "jardin" }, { texto: "En la biblioteca", va: "libros" } ] },
      jardin:  { texto: "Entre la nieve hay una peonía abierta. Brilla un poquito.", opciones: [ { texto: "Mirar dentro de la flor", va: "final" }, { texto: "Volver adentro", va: "libros" } ] },
      libros:  { texto: "Un libro se abre solo. Dice: la luz no se busca lejos.", opciones: [ { texto: "Mirarte en la ventana", va: "final" }, { texto: "Salir al jardín", va: "jardin" } ] },
      final:   { texto: "Ahí estaba la estrella: reflejada en ti. Nunca se había perdido.\n\nFin." }
    } } },

  23: { titulo: "Vístete para Navidad", tipo: "vestir", datos: {
    intro: "Arma tu look navideño.",
    final: "Preciosa. Como siempre." } },

  24: { titulo: "La carta larga", tipo: "carta", datos: {
    texto: "Mey,\n\nLlegaste al día 24, y quiero que esta carta sea la más sincera de todas.\n\nLa distancia a veces pesa. Hay días en que quisiera estar ahí, tomando algo contigo o solo haciendo ruido en la misma habitación. Pero también aprendí que lo nuestro no se rompe por los kilómetros: se queda en lo que nos decimos, en lo que nos reímos y en lo que nos guardamos.\n\nGracias por escucharme. Gracias por quedarte. Y gracias por ser tú, con tu forma de vestirte bonito, de perderte en un libro y de hacerme reír cuando menos lo espero.\n\nLa luna y la estrella de nuestra pulsera son mi recordatorio favorito: aunque estén lejos en el cielo, forman la misma noche.\n\nNo dejes que nada apague tu brillo. Ni los días grises, ni los malos ratos, ni nadie que no sepa verlo.\n\nFeliz Navidad.\n\nCon todo mi cariño,\nZaira" } },

  25: { titulo: "El gran final", tipo: "final", datos: {
    intro: "Llegaste, Mey.",
    boton: "Abrir mi último regalo",
    frases: ["Fueron veinticinco días.", "Y en todos pensé en ti.", "Gracias por ser mi persona.", "Feliz Navidad, Mey.\nTe quiero mucho. ♥"] } }

};