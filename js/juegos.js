// Las casillas 9, 11, 13, 15, 16, 18, 19, 21, 22, 23 y 25.
// Se carga al final porque usa RENDERERS (main.js) y crearBoton / mostrarTexto (regalos.js).

function el(tag, clase, texto) {
  const e = document.createElement(tag);
  if (clase) e.className = clase;
  if (texto !== undefined) e.textContent = texto;
  return e;
}

// ---------- 9. Atrapa estrellas ----------
RENDERERS.estrellas = function (cont, datos) {
  const cielo = el("div", "cielo");
  const salida = el("p", "revelado", datos.intro);
  let n = 0;
  let espera;

  function nueva() {
    const b = crearBoton("★", "estrella");
    b.setAttribute("aria-label", "Atrapar estrella");
    b.style.left = 5 + Math.random() * 80 + "%";
    b.style.top = 5 + Math.random() * 75 + "%";
    b.addEventListener("click", () => {
      b.disabled = true;
      b.classList.add("atrapada");
      mostrarTexto(salida, datos.mensajes[n]);
      n++;
      espera = setTimeout(() => {
        b.remove();
        if (n < datos.mensajes.length) nueva();
        else mostrarTexto(salida, datos.mensajes[n - 1] + "\n\n" + datos.final);
      }, 600);
    });
    cielo.appendChild(b);
  }

  nueva();
  cont.append(cielo, salida);
  return () => clearTimeout(espera);
};

// ---------- 11. Constelación: tocar las estrellas en orden ----------
RENDERERS.constelacion = function (cont, datos) {
  const NS = "http://www.w3.org/2000/svg";
  const cielo = el("div", "cielo");
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("preserveAspectRatio", "none");
  const linea = document.createElementNS(NS, "polyline");
  svg.appendChild(linea);
  cielo.appendChild(svg);
  const salida = el("p", "revelado", datos.intro);
  const puntos = [];

  datos.puntos.forEach(([x, y], i) => {
    const b = crearBoton(String(i + 1), "punto");
    b.style.left = x + "%";
    b.style.top = y + "%";
    b.addEventListener("click", () => {
      if (i !== puntos.length) return;
      puntos.push(x + "," + y);
      b.classList.add("on");
      if (puntos.length === datos.puntos.length) {
        puntos.push(puntos[0]);
        cielo.classList.add("completa");
        mostrarTexto(salida, datos.final);
      }
      linea.setAttribute("points", puntos.join(" "));
    });
    cielo.appendChild(b);
  });

  cont.append(cielo, salida);
};

// ---------- 13. Cielo de deseos: soltar farolitos ----------
RENDERERS.deseos = function (cont, datos) {
  const cielo = el("div", "cielo");
  const salida = el("p", "revelado", datos.intro);
  let i = 0;
  const boton = crearBoton("Soltar un farolito", "btn");
  boton.addEventListener("click", () => {
    const f = el("span", "farol");
    f.style.left = 8 + Math.random() * 78 + "%";
    cielo.appendChild(f);
    mostrarTexto(salida, datos.deseos[i % datos.deseos.length]);
    i++;
  });
  cont.append(cielo, boton, salida);
};

// ---------- 15. Libro de páginas ----------
RENDERERS.libro = function (cont, datos) {
  let i = 0;
  const hoja = el("div", "hoja");
  const barra = el("div", "opciones centrado");
  const atras = crearBoton("Anterior", "btn");
  const sigue = crearBoton("Pasar página", "btn");
  function pintar() {
    hoja.textContent = datos.paginas[i];
    hoja.dataset.num = i + 1 + " / " + datos.paginas.length;
    hoja.classList.remove("voltear");
    void hoja.offsetWidth;
    hoja.classList.add("voltear");
    atras.disabled = i === 0;
    sigue.disabled = i === datos.paginas.length - 1;
  }
  atras.addEventListener("click", () => { i--; pintar(); });
  sigue.addEventListener("click", () => { i++; pintar(); });
  barra.append(atras, sigue);
  cont.append(hoja, barra);
  pintar();
};

// ---------- 16. Mapa de la distancia ----------
RENDERERS.distancia = function (cont, datos) {
  const cielo = el("div", "cielo mapa");
  cielo.innerHTML =
    '<svg viewBox="0 0 100 60" preserveAspectRatio="none"><path pathLength="1" d="M16 44 Q50 2 84 44"/></svg>' +
    '<span class="lugar uno">Tú</span><span class="lugar dos">Yo</span><span class="viajera">♥</span>';
  const salida = el("p", "revelado", datos.intro);
  let espera;
  const boton = crearBoton(datos.boton, "btn");
  boton.addEventListener("click", () => {
    boton.disabled = true;
    cielo.classList.remove("enviado");
    void cielo.offsetWidth;
    cielo.classList.add("enviado");
    espera = setTimeout(() => {
      mostrarTexto(salida, datos.final);
      boton.disabled = false;
    }, 2400);
  });
  cont.append(cielo, boton, salida);
  return () => clearTimeout(espera);
};

// ---------- 18. Sopa de letras: tocar la primera y la última letra ----------
RENDERERS.sopa = function (cont, datos) {
  const N = 9;
  const celdas = Array(N * N).fill("");
  const DIRS = [[1, 0], [0, 1], [1, 1]];

  // Colocar cada palabra en un hueco al azar; si no cabe, empezar de nuevo
  function colocar() {
    celdas.fill("");
    return datos.palabras.every((palabra) => {
      for (let intento = 0; intento < 300; intento++) {
        const [dx, dy] = DIRS[Math.floor(Math.random() * DIRS.length)];
        const x = Math.floor(Math.random() * (N - (palabra.length - 1) * dx));
        const y = Math.floor(Math.random() * (N - (palabra.length - 1) * dy));
        if (x < 0 || y < 0) continue;
        const idx = [...palabra].map((_, k) => (y + k * dy) * N + x + k * dx);
        if (idx.every((c, k) => !celdas[c] || celdas[c] === palabra[k])) {
          idx.forEach((c, k) => (celdas[c] = palabra[k]));
          return true;
        }
      }
      return false;
    });
  }
  while (!colocar());

  const tablero = el("div", "sopa");
  const lista = el("div", "opciones centrado");
  const etiquetas = {};
  datos.palabras.forEach((p) => lista.appendChild((etiquetas[p] = el("span", "chip", p))));
  const salida = el("p", "revelado", datos.intro);
  const halladas = new Set();
  const botones = [];
  let inicio = null;

  celdas.forEach((letra, i) => {
    const b = crearBoton(letra || "ABCDEFGHIJLMNOPRSTUV"[Math.floor(Math.random() * 20)]);
    b.addEventListener("click", () => {
      if (inicio === null) {
        inicio = i;
        b.classList.add("inicio");
        return;
      }
      botones[inicio].classList.remove("inicio");
      const x1 = inicio % N, y1 = Math.floor(inicio / N);
      const x2 = i % N, y2 = Math.floor(i / N);
      inicio = null;
      const largo = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
      const recta = x1 === x2 || y1 === y2 || Math.abs(x2 - x1) === Math.abs(y2 - y1);
      if (!recta || !largo) return;
      const idx = Array.from({ length: largo + 1 }, (_, k) =>
        (y1 + k * Math.sign(y2 - y1)) * N + x1 + k * Math.sign(x2 - x1));
      const texto = idx.map((c) => botones[c].textContent).join("");
      const palabra = datos.palabras.find((p) => p === texto || p === [...texto].reverse().join(""));
      if (!palabra || halladas.has(palabra)) return;
      halladas.add(palabra);
      idx.forEach((c) => botones[c].classList.add("ok"));
      etiquetas[palabra].classList.add("ok");
      if (halladas.size === datos.palabras.length) mostrarTexto(salida, datos.final);
    });
    botones.push(b);
    tablero.appendChild(b);
  });

  cont.append(tablero, lista, salida);
};

// ---------- 19. Cofre con candados ----------
RENDERERS.cofre = function (cont, datos) {
  let paso = 0;
  const candados = el("div", "candados");
  datos.candados.forEach(() => candados.appendChild(el("span", "", "🔒")));
  const caja = el("div");
  const aviso = el("p", "revelado");

  function pintar() {
    caja.innerHTML = "";
    aviso.textContent = "";
    if (paso === datos.candados.length) {
      caja.append(el("p", "resultado-titulo pop", "¡Cofre abierto!"), el("p", "revelado pop", datos.final));
      return;
    }
    const q = datos.candados[paso];
    const fila = el("div", "opciones opciones-col");
    q.opciones.forEach((op, i) => {
      const b = crearBoton(op);
      b.addEventListener("click", () => {
        if (i !== q.correcta) return mostrarTexto(aviso, "Casi. Prueba otra vez.");
        candados.children[paso].textContent = "🔓";
        paso++;
        pintar();
      });
      fila.appendChild(b);
    });
    caja.append(el("p", "revelado", q.texto), fila);
  }

  cont.append(candados, caja, aviso);
  pintar();
};

// ---------- 21. Árbol de Navidad ----------
RENDERERS.arbol = function (cont, datos) {
  const arbol = el("div", "cielo arbol");
  arbol.innerHTML = '<span class="pino"></span><span class="punta">★</span>';
  const salida = el("p", "revelado", datos.intro);
  const lugares = [[50, 24], [43, 39], [58, 43], [36, 56], [52, 60], [66, 66], [30, 75], [47, 78]];
  let n = 0;
  const boton = crearBoton("Colgar una esfera", "btn");
  boton.addEventListener("click", () => {
    const e = el("span", "esfera c" + (n % 3));
    e.style.left = lugares[n][0] + "%";
    e.style.top = lugares[n][1] + "%";
    arbol.appendChild(e);
    mostrarTexto(salida, datos.mensajes[n]);
    n++;
    if (n === datos.mensajes.length) {
      arbol.classList.add("encendido");
      boton.disabled = true;
      salida.textContent += "\n\n" + datos.final;
    }
  });
  cont.append(arbol, boton, salida);
};

// ---------- 22. Historia interactiva ----------
RENDERERS.historia = function (cont, datos) {
  const caja = el("div");
  function ir(clave) {
    const escena = datos.escenas[clave];
    caja.innerHTML = "";
    const fila = el("div", "opciones opciones-col");
    (escena.opciones || [{ texto: "Volver a empezar", va: "inicio" }]).forEach((op) => {
      const b = crearBoton(op.texto);
      b.addEventListener("click", () => ir(op.va));
      fila.appendChild(b);
    });
    caja.append(el("p", "revelado pop", escena.texto), fila);
  }
  cont.appendChild(caja);
  ir("inicio");
};

// ---------- 23. Vístete para Navidad ----------
RENDERERS.vestir = function (cont, datos) {
  const figura = el("div", "cielo figura");
  figura.innerHTML = '<span class="p-gorro"></span><span class="p-cabeza">• ᴗ •</span>' +
    '<span class="p-bufanda"></span><span class="p-vestido"></span>';
  const salida = el("p", "revelado", datos.intro);
  const COLORES = ["#e66b93", "#8fae8b", "#e9c46a", "#b7a1e0", "#c8455f"];
  const barra = el("div", "opciones centrado");
  [["Gorro", "--gorro"], ["Bufanda", "--bufanda"], ["Vestido", "--vestido"]].forEach(([nombre, v]) => {
    let i = 0;
    const b = crearBoton("Cambiar " + nombre.toLowerCase());
    b.addEventListener("click", () => {
      i = (i + 1) % COLORES.length;
      figura.style.setProperty(v, COLORES[i]);
    });
    barra.appendChild(b);
  });
  const listo = crearBoton("¡Lista!", "btn");
  listo.addEventListener("click", () => mostrarTexto(salida, datos.final));
  cont.append(figura, barra, listo, salida);
};

// ---------- 25. El gran final ----------
RENDERERS.final = function (cont, datos) {
  const salida = el("p", "carta centrado-texto", datos.intro);
  let relojes = [];
  const boton = crearBoton(datos.boton, "btn");
  boton.addEventListener("click", () => {
    boton.remove();
    datos.frases.forEach((frase, i) => {
      relojes.push(setTimeout(() => {
        salida.textContent = frase;
        salida.classList.remove("pop");
        void salida.offsetWidth;
        salida.classList.add("pop");
        if (i === datos.frases.length - 1) lluvia(cont.closest(".modal"));
      }, i * 3200));
    });
  });
  function lluvia(donde) {
    for (let i = 0; i < 50; i++) {
      const p = el("span", "petalo");
      p.style.left = Math.random() * 100 + "%";
      p.style.animationDelay = Math.random() * 3 + "s";
      donde.appendChild(p);
      relojes.push(setTimeout(() => p.remove(), 8000));
    }
  }
  cont.append(salida, boton);
  return () => {
    relojes.forEach(clearTimeout);
    document.querySelectorAll(".modal .petalo").forEach((p) => p.remove());
  };
};
