// Plantillas nuevas. Se carga después de main.js porque usa RENDERERS.

function crearBoton(texto, clase) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = texto;
  if (clase) b.className = clase;
  return b;
}

function mostrarTexto(salida, texto) {
  salida.textContent = texto;
  salida.classList.remove("pop");
  void salida.offsetWidth; // fuerza a reiniciar la animación
  salida.classList.add("pop");
}

// ---------- Tarjetas: botones que revelan un mensaje (o uno al azar) ----------
RENDERERS.tarjetas = function (cont, datos) {
  const fila = document.createElement("div");
  fila.className = "opciones";
  const salida = document.createElement("p");
  salida.className = "revelado";
  salida.textContent = datos.intro || "";

  if (datos.aleatorio) {
    const b = crearBoton(datos.boton || "Sacar uno");
    b.addEventListener("click", () => {
      const i = Math.floor(Math.random() * datos.items.length);
      mostrarTexto(salida, datos.items[i]);
    });
    fila.appendChild(b);
  } else {
    datos.items.forEach((item) => {
      const b = crearBoton(item.etiqueta);
      b.addEventListener("click", () => mostrarTexto(salida, item.texto));
      fila.appendChild(b);
    });
  }
  cont.append(fila, salida);
};

// ---------- Ficha: lista de líneas (con opción de tacharlas al tocar) ----------
RENDERERS.ficha = function (cont, datos) {
  const ul = document.createElement("ul");
  ul.className = "ficha" + (datos.marcable ? " marcable" : "");
  datos.lineas.forEach((linea) => {
    const li = document.createElement("li");
    li.textContent = linea;
    if (datos.marcable) li.addEventListener("click", () => li.classList.toggle("hecha"));
    ul.appendChild(li);
  });
  cont.appendChild(ul);
  if (datos.pie) {
    const p = document.createElement("p");
    p.className = "revelado";
    p.textContent = datos.pie;
    cont.appendChild(p);
  }
};

// ---------- Foto: polaroid que se "revela" ----------
RENDERERS.foto = function (cont, datos) {
  const fig = document.createElement("figure");
  fig.className = "polaroid";
  const img = document.createElement("img");
  img.src = datos.src;
  img.alt = datos.pie || "Nuestra foto";
  const pie = document.createElement("figcaption");
  pie.textContent = datos.pie || "";
  fig.append(img, pie);
  cont.appendChild(fig);

  const espera = setTimeout(() => fig.classList.add("revelada"), 300);
  return () => clearTimeout(espera);
};

// ---------- Quiz: ¿qué flor eres? ----------
const FLORES_QUIZ = {
  peonia: () => ICONOS.peonia,
  tulipan: () => marco('<path d="M24 46V26" stroke="#5fae7e" stroke-width="3" stroke-linecap="round"/><path d="M24 40q-10-2-12-12 8 1 12 8Z" fill="#7fc096"/><path d="M24 40q10-2 12-12-8 1-12 8Z" fill="#7fc096"/><path d="M13 8q1 17 11 20 10-3 11-20-5 5-11 4-6 1-11-4Z" fill="#ee6c93"/><path d="M24 5q-4 9 0 23 4-14 0-23Z" fill="#f79db8"/>'),
  nenufar: () => marco('<ellipse cx="24" cy="38" rx="20" ry="6" fill="#8ecfcf"/><g fill="#fbc4d6" stroke="#e48aa9" stroke-width="1.5"><path d="M24 36q-9-4-9-16 9 3 9 16Z"/><path d="M24 36q9-4 9-16-9 3-9 16Z"/><path d="M24 36q-14-1-17-11 11-1 17 11Z"/><path d="M24 36q14-1 17-11-11-1-17 11Z"/><path d="M24 36q-4-12 0-22 4 10 0 22Z" fill="#fde3ec"/></g><ellipse cx="24" cy="36" rx="3.5" ry="2" fill="#ffd36e"/>')
};

RENDERERS.quiz = function (cont, datos) {
  const puntos = {};
  const total = datos.preguntas.length;
  let paso = 0;
  const caja = document.createElement("div");
  caja.className = "quiz";
  cont.appendChild(caja);

  function pregunta() {
    caja.innerHTML = "";
    const q = datos.preguntas[paso];

    const pasos = document.createElement("div");
    pasos.className = "quiz-pasos";
    for (let i = 0; i < total; i++) {
      const punto = document.createElement("i");
      if (i <= paso) punto.className = "on";
      pasos.appendChild(punto);
    }

    const texto = document.createElement("p");
    texto.className = "quiz-pregunta pop";
    texto.textContent = q.texto;

    const fila = document.createElement("div");
    fila.className = "quiz-opciones";
    q.opciones.forEach((op, i) => {
      const b = crearBoton("", "quiz-op");
      b.innerHTML = '<span class="quiz-letra">' + "ABC"[i] + "</span><span></span>";
      b.lastChild.textContent = op.texto;
      b.addEventListener("click", () => {
        puntos[op.da] = (puntos[op.da] || 0) + 1;
        paso++;
        if (paso < total) pregunta();
        else resultado();
      });
      fila.appendChild(b);
    });
    caja.append(pasos, texto, fila);
  }

  function resultado() {
    const ganador = Object.keys(puntos).sort((a, b) => puntos[b] - puntos[a])[0];
    const r = datos.resultados[ganador];
    caja.innerHTML = "";

    const flor = document.createElement("div");
    flor.className = "quiz-flor";
    flor.innerHTML = FLORES_QUIZ[ganador]();
    const titulo = document.createElement("p");
    titulo.className = "resultado-titulo pop";
    titulo.textContent = r.titulo;
    const texto = document.createElement("p");
    texto.className = "revelado pop";
    texto.textContent = r.texto;
    const otra = crearBoton("Descubrirlo otra vez", "btn");
    otra.addEventListener("click", () => {
      paso = 0;
      Object.keys(puntos).forEach((k) => delete puntos[k]);
      pregunta();
    });
    caja.append(flor, titulo, texto, otra);
    llover(cont.closest(".modal"), ["❀", "✿", "♥"], 26);
  }

  pregunta();
};