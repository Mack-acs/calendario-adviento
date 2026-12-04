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

  3: { titulo: "Ruleta de vales", tipo: "ruleta", datos: {
    intro: "Gira la ruleta y reclama tu vale.",
    premios: [
      "Vale por una videollamada de dos horas, sin prisas.",
      "Vale por una película vista juntas a distancia.",
      "Vale por una carta escrita a mano (te la mando).",
      "Vale por elegir tú lo que hacemos en la próxima llamada.",
      "Vale por un dibujo hecho por mí, aunque me salga feo.",
      "Vale por un día entero de mensajes sin parar."
    ] } },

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
    intro: "Encuentra las parejas.",
    final: "Las encontraste todas. Gracias por cada recuerdo.",
    pares: [
      { simbolo: "Luna",     texto: "La luna: lo que nos une aunque estemos lejos." },
      { simbolo: "Estrella", texto: "La estrella: lo que brilla cuando estamos juntas." },
      { simbolo: "Peonía",   texto: "La peonía: tu flor, siempre tuya." },
      { simbolo: "Lluvia",   texto: "La lluvia: los días tranquilos que te gustan." },
      { simbolo: "Libro",    texto: "El libro: las historias que compartimos." },
      { simbolo: "Pulsera",  texto: "La pulsera: la promesa de que seguimos cerca." }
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

  20: { titulo: "Lista de planes", tipo: "ficha", datos: {
    marcable: true,
    lineas: [
      "Ver una película juntas, las dos en el mismo cuarto",
      "Caminar bajo la lluvia",
      "Ir a una librería y elegir un libro cada una",
      "Comer algo rico sin prisa",
      "Sacarnos muchas fotos",
      "Escribir nuestra próxima lista de planes"
    ],
    pie: "Toca cada plan para tacharlo cuando lo cumplamos." } },

  21: { titulo: "Árbol de Navidad",      tipo: "pendiente" },
  22: { titulo: "Historia interactiva",  tipo: "pendiente" },
  23: { titulo: "Vístete para Navidad",  tipo: "pendiente" },

  24: { titulo: "La carta larga", tipo: "carta", datos: {
    texto: "[Nombre],\n\nLlegaste al día 24, y quiero que esta carta sea la más sincera de todas.\n\nLa distancia a veces pesa. Hay días en que quisiera estar ahí, tomando algo contigo o solo haciendo ruido en la misma habitación. Pero también aprendí que lo nuestro no se rompe por los kilómetros: se queda en lo que nos decimos, en lo que nos reímos y en lo que nos guardamos.\n\nGracias por [algo concreto que hizo por ti]. Gracias por [un recuerdo que te marcó]. Y gracias por ser tú, con tu forma de vestirte bonito, de perderte en un libro y de hacerme reír cuando menos lo espero.\n\nLa luna y la estrella de nuestra pulsera son mi recordatorio favorito: aunque estén lejos en el cielo, forman la misma noche.\n\nNo dejes que nada apague tu brillo. Ni los días grises, ni los malos ratos, ni nadie que no sepa verlo.\n\nFeliz Navidad.\n\nCon todo mi cariño,\n[Tu nombre]" } },

  25: { titulo: "El gran final",         tipo: "pendiente" }
};