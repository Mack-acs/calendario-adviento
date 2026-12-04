// Aquí vive el contenido de cada casilla. Edita los textos entre comillas.
// "tipo" decide qué plantilla se usa; "datos" son los textos de esa plantilla.
// \n dentro de un texto es un salto de línea.

const CONTENIDO = {
  1: { titulo: "Sobre de bienvenida", tipo: "carta", datos: {
    texto: "Hola.\n\nHice esto con mucho cariño para acompañarte hasta Navidad. Cada día se abre una casilla nueva, y cada una es un regalo distinto.\n\nNo te adelantes, que las futuras están bloqueadas. Empieza ya." } },

  2: { titulo: "Jardín que florece", tipo: "tarjetas", datos: {
    intro: "Toca una flor.",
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
      peonia:  { titulo: "Eres una peonía", texto: "Escribe aquí por qué ella es peonía: elegante, con presencia, de las que llenan todo de color." },
      tulipan: { titulo: "Eres un tulipán", texto: "Escribe aquí por qué ella es tulipán: alegre, divertida, de las que contagian buen humor." },
      nenufar: { titulo: "Eres un nenúfar", texto: "Escribe aquí por qué ella es nenúfar: tranquila, profunda, de las que flotan sin perder su belleza." }
    } } },

  4: { titulo: "Carta de personaje", tipo: "ficha", datos: {
    lineas: [
      "Nombre: escribe aquí su nombre",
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
      { etiqueta: "Gota 1", texto: "Razón 1: escribe aquí algo que admires de ella." },
      { etiqueta: "Gota 2", texto: "Razón 2: algo que te haga reír de ella." },
      { etiqueta: "Gota 3", texto: "Razón 3: algo que ella hizo por ti." },
      { etiqueta: "Gota 4", texto: "Razón 4: algo que solo ustedes entienden." },
      { etiqueta: "Gota 5", texto: "Razón 5: lo que más te alegra de tenerla." }
    ] } },

  6: { titulo: "Rasca y descubre", tipo: "rasca", datos: {
    pista: "Rasca aquí",
    texto: "Escribe aquí tu mensaje secreto." } },

  7: { titulo: "Frasco de papelitos", tipo: "tarjetas", datos: {
    aleatorio: true,
    boton: "Sacar un papelito",
    intro: "Hay seis papelitos en el frasco.",
    items: [
      "Papelito 1: un recuerdo que te hace sonreír.",
      "Papelito 2: algo que quieres que sepa.",
      "Papelito 3: un reto pequeño para hoy.",
      "Papelito 4: algo que aprendiste de ella.",
      "Papelito 5: un plan para cuando se vean.",
      "Papelito 6: un abrazo en forma de texto."
    ] } },

  8: { titulo: "Ábrelo cuando...", tipo: "tarjetas", datos: {
    intro: "Elige el sobre que necesites hoy.",
    items: [
      { etiqueta: "Cuando estés triste",       texto: "Escribe aquí lo que le dirías para animarla." },
      { etiqueta: "Cuando no puedas dormir",   texto: "Escribe aquí algo tranquilo para calmarla." },
      { etiqueta: "Cuando necesites reír",     texto: "Escribe aquí un chiste o un recuerdo gracioso." }
    ] } },

  9:  { titulo: "Atrapa estrellas",     tipo: "pendiente" },

  10: { titulo: "Memorama de recuerdos", tipo: "memorama", datos: {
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

  11: { titulo: "Constelación",          tipo: "pendiente" },

  12: { titulo: "Certificado oficial", tipo: "ficha", datos: {
    lineas: [
      "Se otorga a: la mejor amiga del mundo",
      "Por: ser como eres y no cambiar nunca",
      "Válido: de por vida y a cualquier distancia",
      "Folio: 0001-2026"
    ],
    pie: "Firmado y sellado con mucho cariño." } },

  13: { titulo: "Cielo de deseos",       tipo: "pendiente" },

  14: { titulo: "La foto juntas", tipo: "foto", datos: {
    src: "img/foto-juntas.jpg",
    pie: "Escribe aquí lo que recuerdas de ese día." } },

  15: { titulo: "Libro de páginas",      tipo: "pendiente" },
  16: { titulo: "Mapa de la distancia",  tipo: "pendiente" },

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

  18: { titulo: "Sopa de letras",        tipo: "pendiente" },
  19: { titulo: "Cofre con candados",    tipo: "pendiente" },

  20: { titulo: "Tu año según yo", tipo: "diapositivas", datos: {
    laminas: [
      { grande: "Top 1",       texto: "Lo mejor de mi año: haberte tenido cerca, aunque sea a distancia." },
      { grande: "Infinito",    texto: "Veces que me hiciste reír sin proponértelo." },
      { grande: "5 estrellas", texto: "Calificación de tu amistad. Cero reseñas negativas." },
      { grande: "0 km",        texto: "Distancia entre tú y mis ganas de que te vaya bien. Cualquier otro kilometraje no cuenta." },
      { grande: "Peonía",      texto: "Tu flor del año: floreciendo en pleno invierno." },
      { grande: "2027",        texto: "Lo que viene: más mensajes, más risas y un año entero para seguir brillando." }
    ] } },

  21: { titulo: "Árbol de Navidad",      tipo: "pendiente" },
  22: { titulo: "Historia interactiva",  tipo: "pendiente" },
  23: { titulo: "Vístete para Navidad",  tipo: "pendiente" },

  24: { titulo: "La carta larga", tipo: "carta", datos: {
    texto: "[Nombre],\n\nLlegaste al día 24, y quiero que esta carta sea la más sincera de todas.\n\nLa distancia a veces pesa. Hay días en que quisiera estar ahí, tomando algo contigo o solo haciendo ruido en la misma habitación. Pero también aprendí que lo nuestro no se rompe por los kilómetros: se queda en lo que nos decimos, en lo que nos reímos y en lo que nos guardamos.\n\nGracias por [algo concreto que hizo por ti]. Gracias por [un recuerdo que te marcó]. Y gracias por ser tú, con tu forma de vestirte bonito, de perderte en un libro y de hacerme reír cuando menos lo espero.\n\nLa luna y la estrella de nuestra pulsera son mi recordatorio favorito: aunque estén lejos en el cielo, forman la misma noche.\n\nNo dejes que nada apague tu brillo. Ni los días grises, ni los malos ratos, ni nadie que no sepa verlo.\n\nFeliz Navidad.\n\nCon todo mi cariño,\n[Tu nombre]" } },

  25: { titulo: "El gran final",         tipo: "pendiente" }
};