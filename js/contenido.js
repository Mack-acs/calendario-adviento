// Aquí vive el contenido de cada casilla.
// "tipo" decide qué plantilla se usa (ver RENDERERS en main.js).
// "datos" son los textos o valores que usa esa plantilla.

const CONTENIDO = {
  1:  { titulo: "Sobre de bienvenida", tipo: "carta", datos: {
        texto: "Escribe aquí tu mensaje de bienvenida.\n\nCada día se abre una casilla nueva." } },
  2:  { titulo: "Jardín que florece",     tipo: "pendiente" },
  3:  { titulo: "Ruleta de vales",        tipo: "pendiente" },
  4:  { titulo: "Carta de personaje",     tipo: "pendiente" },
  5:  { titulo: "Lluvia rosa",            tipo: "pendiente" },
  6:  { titulo: "Rasca y descubre", tipo: "rasca", datos: {
      pista: "Rasca aquí",
      texto: "Escribe aquí tu mensaje secreto." } },
  7:  { titulo: "Frasco de papelitos",    tipo: "pendiente" },
  8:  { titulo: "Ábrelo cuando...",       tipo: "pendiente" },
  9:  { titulo: "Atrapa estrellas",       tipo: "pendiente" },
  10: { titulo: "Memorama de recuerdos",  tipo: "pendiente" },
  11: { titulo: "Constelación",           tipo: "pendiente" },
  12: { titulo: "Certificado oficial",    tipo: "pendiente" },
  13: { titulo: "Cielo de deseos",        tipo: "pendiente" },
  14: { titulo: "La foto juntas",         tipo: "pendiente" },
  15: { titulo: "Libro de páginas",       tipo: "pendiente" },
  16: { titulo: "Mapa de la distancia",   tipo: "pendiente" },
  17: { titulo: "Galleta de la fortuna",  tipo: "pendiente" },
  18: { titulo: "Sopa de letras",         tipo: "pendiente" },
  19: { titulo: "Cofre con candados",     tipo: "pendiente" },
  20: { titulo: "Lista de planes",        tipo: "pendiente" },
  21: { titulo: "Árbol de Navidad",       tipo: "pendiente" },
  22: { titulo: "Historia interactiva",   tipo: "pendiente" },
  23: { titulo: "Vístete para Navidad",   tipo: "pendiente" },
  24: { titulo: "La carta larga",         tipo: "pendiente" },
  25: { titulo: "El gran final",          tipo: "pendiente" }
};