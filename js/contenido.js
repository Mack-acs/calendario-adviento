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
      peonia:  { titulo: "Eres una peonía", texto: "Elegante y con presencia, de las que llegan y llenan todo de color. No necesitas hacer ruido para que se note que estás." },
      tulipan: { titulo: "Eres un tulipán", texto: "Alegre y luminosa, de las que florecen incluso después del frío y le contagian el buen humor a todos los que las rodean." },
      nenufar: { titulo: "Eres un nenúfar", texto: "Tranquila y profunda. El agua se mueve y tú sigues flotando, hermosa, sin perder tu calma." }
    } } },

  4: { titulo: "Carta de personaje", tipo: "holo", datos: {
    nombre: "Mey", vida: "PV ∞",
    rasgos: [
      ["Elemento", "Luz de luna"],
      ["Arma", "Una sonrisa que desarma"],
      ["Talento", "Hacer sentir en casa a quien la rodea"],
      ["Constelación", "La Luna y la Estrella"],
      ["Habilidad", "Un abrazo que cruza cualquier distancia"]
    ],
    pie: "★★★★★ Edición única" } },

  5: { titulo: "Lluvia rosa", tipo: "lluvia", datos: {
    intro: "Atrapa las gotas que caen para que florezca la peonía.",
    razones: [
      "Admiro que sigas adelante aun en los días difíciles.",
      "Me haces reír como casi nadie.",
      "Haces que me sienta acompañada.",
      "Hay cosas que solo tú y yo entendemos.",
      "Contigo puedo ser yo.",
      "Tienes una forma muy bonita de querer.",
      "Haces más suaves los días pesados."
    ],
    final: "Mira: floreció. Así floreces tú, incluso después de la lluvia." } },

  6: { titulo: "Rasca y descubre", tipo: "rasca", datos: {
    pista: "Rasca aquí",
    texto: "Hay personas que son como la primera nevada: llegan sin avisar y hacen que todo se vea más bonito. Tú eres esa persona para mí." } },

  7: { titulo: "Frasco de papelitos", tipo: "frasco", datos: {
    etiqueta: "10 razones por las que te amo",
    razones: [
      "Porque contigo puedo ser yo, sin fingir nada.",
      "Porque tu risa me arregla el día.",
      "Porque me escuchas, hasta cuando ni yo me entiendo.",
      "Porque eres fuerte, aunque a veces no lo notes.",
      "Porque tienes un corazón muy tierno.",
      "Porque haces especial lo más sencillo.",
      "Porque aun lejos, te siento cerca.",
      "Porque tus ocurrencias son de mis cosas favoritas.",
      "Porque me inspiras a ser mejor.",
      "Porque eres tú, y no hay nadie igual."
    ],
    final: "El frasco quedó vacío, pero razones me sobran." } },

  8: { titulo: "Ábrelo cuando...", tipo: "sobres", datos: {
    firma: "Con amor, Zaira ♥",
    cartas: [
      { titulo: "Cuando estés triste", texto: "Mey:\nNo tienes que sonreír a la fuerza. Llora si lo necesitas; las lágrimas no te quitan ni un poquito de brillo. Este día gris no es toda tu historia. Aquí estoy, y me quedo." },
      { titulo: "Cuando tengas miedo", texto: "Mey:\nTener miedo no te hace débil. Respira y ve paso a pasito. Ya has pasado por cosas que parecían imposibles, y aquí sigues. No estás sola en esta." },
      { titulo: "Cuando dudes de ti", texto: "Mey:\nOjalá pudieras verte como te veo yo: capaz, bonita por dentro y por fuera, y mucho más valiente de lo que crees. No le creas a esa vocecita." },
      { titulo: "Cuando no puedas dormir", texto: "Mey:\nCierra los ojos e imagina lluvia suave en la ventana. Lo de mañana puede esperar a mañana. Ya hiciste suficiente por hoy. Descansa bonito." },
      { titulo: "Cuando me extrañes", texto: "Mey:\nYo también te extraño. Mira la luna: es la misma para las dos. Mándame aunque sea un sticker; siempre me alegra saber de ti." },
      { titulo: "Cuando todo salga bien", texto: "Mey:\n¡Celébralo en grande y sin culpa! Te lo mereces. Y luego cuéntame todo con detalles, porque tus alegrías también me hacen feliz." }
    ] } },

  9: { titulo: "Atrapa estrellas", tipo: "estrellas", datos: {
    intro: "Junta 15 estrellas. Cada una trae algo para ti. Cuidado con las nubes.",
    mensajes: [
      "Una por tu risa.", "Otra por tu paciencia.", "Una por tus ideas.", "Otra por tu forma de querer.", "Una por tu ternura.",
      "Otra por tu valentía.", "Una por tus ocurrencias.", "Otra por tu manera de escuchar.", "Una por tu estilo.", "Otra por tus sueños.",
      "Una por los días en que no te rendiste.", "Otra por hacerme reír.", "Una por tu corazón bonito.", "Otra por ser tan tú.", "Y la última para que nunca te falte luz."
    ],
    final: "¡Juntaste un cielo entero! Y aun así tú brillas más." } },

  10: { titulo: "Memorama de nosotras", tipo: "memorama", datos: {
    intro: "Encuentra las parejas.",
    final: "Las encontraste todas. Qué bonito es tener tantas cosas que me llevan a ti.",
    pares: [
      { icono: "luna",     texto: "Aunque estemos lejos, miramos la misma luna." },
      { icono: "estrella", texto: "Brillas incluso en tus días nublados." },
      { icono: "peonia",   texto: "Tu flor: delicada y a la vez imposible de ignorar." },
      { icono: "lluvia",   texto: "Desde que sé que te encanta, la lluvia me parece más bonita." },
      { icono: "libro",    texto: "Entre todas las historias, me alegra estar en la tuya." },
      { icono: "corazon",  texto: "Tienes un lugar en mi corazón que nadie más puede ocupar." }
    ] } },

  11: { titulo: "Constelación", tipo: "constelacion", datos: {
    intro: "Sigue la estrella que parpadea.",
    puntos: [[50,30],[64,16],[82,17],[91,34],[78,59],[50,86],[22,59],[9,34],[18,17],[36,16]],
    versos: [
      "Antes de ti, el cielo era solo cielo.",
      "Luego llegó una estrella distinta.",
      "No hacía ruido, pero lo iluminaba todo.",
      "Brillaba incluso cuando ella no se daba cuenta.",
      "Me acompañó en noches muy oscuras.",
      "Y aunque a veces quede lejos,",
      "nunca he dejado de encontrarla.",
      "Porque basta con mirar arriba",
      "para saber que sigue ahí."
    ],
    final: "Esa estrella eres tú, Mey. Y mi cielo es más bonito desde que estás en él." } },

  12: { titulo: "Certificado oficial", tipo: "certificado", datos: {
    titulo: "A la niña más preciosa del mundo",
    nombre: "Mey",
    texto: "Por ser como eres, por quedarte y por hacer más bonitos los días. Válido de por vida y a cualquier distancia.",
    firma: "Zaira",
    folio: "0001-2026" } },

  13: { titulo: "Cielo de deseos", tipo: "deseos", datos: {
    intro: "Cada farolito lleva un deseo para ti.",
    deseos: ["Que duermas tranquila.", "Que encuentres un libro que te encante.", "Que te salga bien eso que te preocupa.", "Que te rías hasta que te duela la panza.", "Que te traten con el cariño que mereces.", "Que nunca dudes de lo que vales.", "Que se te cumpla un sueño bonito.", "Que siempre sepas cuánto te quiero."],
    final: "Todos van por ti." } },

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

  17: { titulo: "Galletas de la fortuna", tipo: "galletas", datos: {
    intro: "Elige una galleta y rómpela.",
    fortunas: [
      "Pronto recibirás un mensaje que te hará sonreír.",
      "Alguien lejos está pensando en ti ahora mismo.",
      "Vas a lograr algo que hoy te parece imposible.",
      "Un día muy bonito viene en camino.",
      "En tu futuro hay un abrazo esperándote."
    ],
    final: "Ya no quedan galletas. Que todas se cumplan." } },

  18: { titulo: "Sopa de letras", tipo: "sopa", datos: {
    intro: "Toca las letras una por una, o desliza el dedo.",
    palabras: ["MEY", "LUNA", "ESTRELLA", "PEONIA", "LLUVIA", "LIBRO"],
    final: "¡Las encontraste todas! Cada palabra me lleva a ti, pero mi favorita siempre va a ser Mey. ♥" } },

  19: { titulo: "Cofre con candados", tipo: "cofre", datos: {
    candados: [
      { texto: "¿Qué flor eres para mí?", opciones: ["Girasol", "Peonía", "Margarita"], correcta: 1 },
      { texto: "¿Qué había desaparecido en tu misión?", opciones: ["La luna", "La estrella", "La llave"], correcta: 1 },
      { texto: "¿Cuánto te quiero?", opciones: ["Poquito", "Más o menos", "Muchísimo"], correcta: 2 }
    ],
    final: "Adentro hay un vale que no caduca: cuando necesites que te escuche, aquí estoy." } },

  20: { titulo: "Tu año según yo", tipo: "resumen", datos: {
    laminas: [
      { arriba: "Mey, esto fue", grande: "tu 2026", texto: "Un resumen nada objetivo, hecho por tu fan número uno." },
      { arriba: "Lo mejor de mi año", grande: "Tú", texto: "Haberte tenido cerca, aunque fuera a la distancia." },
      { arriba: "Veces que me hiciste reír", grande: "∞", texto: "Perdí la cuenta. Muchas sin que te lo propusieras." },
      { arriba: "Tu flor del año", grande: "Peonía", texto: "Floreciendo hasta en pleno invierno." },
      { arriba: "Calificación de tu amistad", grande: "★★★★★", texto: "Cero reseñas negativas." },
      { arriba: "Lo que viene", grande: "2027", texto: "Más mensajes, más risas y un año entero para seguir brillando." }
    ] } },

  21: { titulo: "Árbol de Navidad", tipo: "arbol", datos: {
    intro: "Decora el árbol. Cada esfera dice algo de ti.",
    mensajes: ["Eres divertida.", "Eres valiente.", "Eres creativa.", "Eres tierna.", "Eres inteligente.", "Eres única.", "Eres importante para mí.", "Eres luz."],
    final: "¡Árbol encendido!" } },

  22: { titulo: "El regalo sin nombre", tipo: "historia", datos: {
    escenas: {
      inicio: { arte: "puerta", texto: "Es Nochebuena. Mey abre la puerta y encuentra un regalo con una nota: \"Se me cayó la etiqueta. Ayúdame a llegar con mi dueña antes de medianoche\".", opciones: [ { texto: "Preguntar en la casa de las galletas", va: "cocina" }, { texto: "Seguir las huellas en la nieve", va: "nieve" } ] },
      cocina: { arte: "cocina", texto: "En la casa huele a galletas. Un gatito blanco olfatea el regalo, maúlla y sale corriendo, como si quisiera que lo siguieras.", opciones: [ { texto: "Seguir al gatito", va: "gato" } ] },
      nieve:  { arte: "nieve", texto: "Las huellas son pequeñitas. Terminan junto a un pino, donde un gatito blanco tiembla de frío.", opciones: [ { texto: "Abrigarlo con tu bufanda", va: "gato" } ] },
      gato:   { arte: "gato", texto: "El gatito trae en el collar la etiqueta perdida. Está al revés y llena de nieve.", opciones: [ { texto: "Limpiar la etiqueta y leerla", va: "final" } ] },
      final:  { arte: "fin", texto: "La etiqueta dice: \"Para Mey, que siempre se preocupa por los demás. Este regalo es para que recuerdes que también mereces que te cuiden\".\n\nEl regalo era para ti desde el principio. Fin." }
    } } },

  23: { titulo: "Vístete para Navidad", tipo: "vestir", datos: {
    intro: "Arma el look de Mey.",
    final: "¡Preciosa! Ya estás lista para la foto." } },

  24: { titulo: "Carta de Nochebuena", tipo: "nochebuena", datos: {
    texto: "Mey,\n\nLlegaste al día 24, y quiero que esta carta sea la más sincera de todas.\n\nLa distancia a veces pesa. Hay días en que quisiera estar ahí, tomando algo contigo o solo haciendo ruido en la misma habitación. Pero también aprendí que lo nuestro no se rompe por los kilómetros: se queda en lo que nos decimos, en lo que nos reímos y en lo que nos guardamos.\n\nGracias por escucharme. Gracias por quedarte. Y gracias por ser tú, con tu forma de vestirte bonito, de perderte en un libro y de hacerme reír cuando menos lo espero.\n\nLa luna y la estrella son mi recordatorio favorito: aunque estén lejos en el cielo, comparten la misma noche.\n\nNo dejes que nada apague tu brillo. Ni los días grises, ni los malos ratos, ni nadie que no sepa verlo.\n\nFeliz Nochebuena.\n\nCon todo mi cariño,\nZaira" } },

  25: { titulo: "El gran final", tipo: "final", datos: {
    intro: "Llegaste, Mey.",
    boton: "Abrir mi último regalo",
    frases: [
      "Fueron veinticinco días.",
      "Y en todos pensé en ti.",
      "Cada uno fue una estrella\npara que nunca te falte luz.",
      "Gracias por ser mi persona.",
      "Feliz Navidad, Mey.\nTe quiero mucho. ♥"
    ],
    carta: "Mey:\n\nLlegaste hasta aquí, hasta el último regalo, y eso ya me hace feliz.\n\nNo tenemos muchos recuerdos juntas. Casi no podemos vernos, y aun así te volviste una de las personas más importantes de mi año. A veces pienso que eso lo hace todavía más especial: lo nuestro no necesitó mil planes para ser real.\n\nHice cada una de estas casillas pensando en ti: en tu risa, en tus flores, en la lluvia que tanto te gusta y en la luna y la estrella que nos recuerdan que, aunque estemos lejos, miramos el mismo cielo.\n\nGracias por quedarte. Gracias por ser tan tú.\n\nQue el año que viene te abrace tan bonito como tú abrazas a los demás, y que nunca se te acabe la luz.",
    firma: "Con todo mi cariño,\nZaira ♥" } }

};