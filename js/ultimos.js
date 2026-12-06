// Casillas 9, 12, 13, 15 a 25. Usa el(), crearBoton(), mostrarTexto(), azar(), repetirAnimacion(),
// marco(), ICONOS y DIBUJO_MEY de los archivos anteriores.

const dibujo = (vista, contenido, clase) => `<svg viewBox="${vista}" class="${clase || ""}" aria-hidden="true">${contenido}</svg>`;
const ESTRELLA = "M0-10L2.9-3.1 10-2.6 4.6 2.2 6.2 9.4 0 5.4-6.2 9.4-4.6 2.2-10-2.6-2.9-3.1Z";
const estrellita = (x, y, s, color) => `<path d="${ESTRELLA}" transform="translate(${x} ${y}) scale(${s})" fill="${color || "#ffe08a"}"/>`;

// Lleva la cuenta de los temporizadores para detenerlos al cerrar
function relojes() {
  const lista = [];
  const despues = (f, ms) => lista.push(setTimeout(f, ms));
  despues.parar = () => lista.splice(0).forEach(clearTimeout);
  return despues;
}

function llover(donde, simbolos, cuantos) {
  for (let i = 0; i < cuantos; i++) {
    const p = el("span", "cae", simbolos[i % simbolos.length]);
    p.style.cssText = `left:${azar(2, 94)}%;animation-delay:${azar(0, 1.2)}s;font-size:${azar(0.8, 1.6)}rem`;
    p.addEventListener("animationend", () => p.remove());
    donde.appendChild(p);
  }
}

// Atrapa el objeto más cercano al dedo o al mouse, aunque no se le atine exacto
function tocarCerca(zona, selector, accion) {
  zona.addEventListener("pointerdown", (e) => {
    let mejor = null, distancia = 62;
    zona.querySelectorAll(selector).forEach((x) => {
      const r = x.getBoundingClientRect();
      const d = Math.hypot(e.clientX - r.x - r.width / 2, e.clientY - r.y - r.height / 2);
      if (d < distancia) { mejor = x; distancia = d; }
    });
    // Las estrellas tienen preferencia sobre las nubes cercanas
    if (mejor) accion(mejor);
  });
}

// ---------- 9. Atrapa estrellas: una frase por cada estrella ----------
RENDERERS.estrellas = function (cont, datos) {
  const meta = datos.mensajes.length;
  const cielo = el("div", "cielo caceria");
  const marcador = el("p", "marcador");
  const salida = el("p", "revelado centrado-texto-chico", datos.intro);
  const empezar = crearBoton("Empezar", "btn");
  let puntos = 0, reloj = null;
  const pintar = () => (marcador.textContent = "★ " + puntos + " / " + meta);

  function lanzar() {
    const nube = Math.random() < 0.28;
    const b = crearBoton(nube ? "☁" : "★", nube ? "volador nube-gris" : "volador");
    b.setAttribute("aria-label", nube ? "Nube" : "Estrella");
    b.style.cssText = `top:${azar(4, 80)}%;animation-duration:${Math.max(3.2, 4.8 - puntos * 0.11)}s;` +
      `animation-name:${Math.random() < 0.5 ? "cruzar-der" : "cruzar-izq"};--sube:${azar(-70, 70)}px`;
    b.addEventListener("animationend", () => b.remove());
    b.atrapar = () => {
      if (puntos >= meta || !b.isConnected) return;
      b.remove();
      if (nube) {
        puntos = Math.max(0, puntos - 2);
        pintar();
        return mostrarTexto(salida, "¡Una nube! Pierdes dos estrellas.");
      }
      mostrarTexto(salida, datos.mensajes[puntos]);
      puntos++;
      pintar();
      if (puntos === meta) {
        clearInterval(reloj);
        cielo.innerHTML = '<span class="gran-estrella">★</span>';
        salida.textContent += "\n\n" + datos.final;
      }
    };
    b.addEventListener("click", (e) => { if (e.detail === 0) b.atrapar(); }); // teclado
    cielo.appendChild(b);
  }

  tocarCerca(cielo, ".volador", (b) => b.atrapar());
  empezar.addEventListener("click", () => {
    empezar.remove();
    mostrarTexto(salida, "Atrapa las estrellas y esquiva las nubes.");
    lanzar();
    reloj = setInterval(lanzar, 800);
  });
  pintar();
  cont.append(marcador, cielo, empezar, salida);
  return () => clearInterval(reloj);
};

// ---------- 12. Certificado ----------
RENDERERS.certificado = function (cont, datos) {
  const d = el("div", "diploma");
  d.innerHTML = `<span class="esquina a">❀</span><span class="esquina b">❀</span><span class="esquina c">❀</span><span class="esquina d">❀</span>
    <p class="d-sobre">Certificado oficial</p><p class="d-titulo">${datos.titulo}</p>
    <p class="d-chico">se otorga con orgullo a</p><p class="d-nombre">${datos.nombre}</p>
    <p class="d-texto">${datos.texto}</p>
    <div class="d-pie"><span><b>${datos.firma}</b>Firma</span>
    <span class="sello-oro">★</span><span><b>${datos.folio}</b>Folio</span></div>`;
  const boton = crearBoton("Sellar certificado", "btn");
  boton.addEventListener("click", () => {
    d.classList.add("sellado");
    llover(cont.closest(".modal"), ["✦", "❀", "♥"], 30);
    boton.textContent = "¡Sellado!";
    boton.disabled = true;
  });
  cont.append(d, boton);
};

// ---------- 13. Farolitos: cada uno con su deseo, sin repetir ----------
const FAROL = dibujo("0 0 40 56",
  '<path d="M9 8Q20 0 31 8L36 40Q20 48 4 40Z" fill="#ffb25e"/><path d="M15 6Q20 3 25 6L27 43Q20 45 13 43Z" fill="#ffd98a"/>' +
  '<ellipse cx="20" cy="42" rx="13" ry="4" fill="#fff3b0"/><path d="M20 38q5 6 0 10q-5-4 0-10Z" fill="#ff7a45"/>' +
  '<path d="M9 8Q20 13 31 8" fill="none" stroke="#c9703a" stroke-width="1.5"/>');

RENDERERS.deseos = function (cont, datos) {
  const total = datos.deseos.length;
  const cielo = el("div", "cielo noche-faroles");
  cielo.innerHTML = '<span class="luna-fija"></span>' + dibujo("0 0 100 20",
    '<path d="M0 20V12Q20 2 42 12T75 9T100 11V20Z" fill="#1b0f2e"/><g fill="#ffd98a"><rect x="18" y="12" width="2" height="2"/><rect x="63" y="13" width="2" height="2"/><rect x="82" y="12" width="2" height="2"/></g>', "colinas");
  for (let i = 0; i < 35; i++) {
    const s = el("span", "chispa");
    s.style.cssText = `left:${azar(0, 100)}%;top:${azar(0, 70)}%;animation-delay:-${azar(0, 3)}s`;
    cielo.appendChild(s);
  }
  const salida = el("p", "deseo", datos.intro);
  const cuenta = el("p", "marcador");
  const boton = crearBoton("Soltar un farolito", "btn");
  let n = 0;
  const pintar = () => (cuenta.textContent = n < total ? "Te quedan " + (total - n) + " farolitos" : "Ya volaron todos ✨");

  boton.addEventListener("click", () => {
    if (n >= total) return;
    const f = el("span", "farol-nuevo");
    f.innerHTML = FAROL;
    // Cada farolito termina en su propio lugar del cielo
    f.style.cssText = `left:${6 + (n % 4) * 23 + azar(-3, 6)}%;--alto:-${230 - Math.floor(n / 4) * 62 + azar(-10, 10)}px`;
    cielo.appendChild(f);
    mostrarTexto(salida, datos.deseos[n]);
    n++;
    pintar();
    if (n === total) {
      boton.remove();
      salida.textContent += "\n" + datos.final;
    }
  });
  pintar();
  cont.append(cielo, salida, cuenta, boton);
};

// ---------- 15. Cuento ilustrado ----------
const chica = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${DIBUJO_MEY.replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>`;
const nubeSVG = (x, y, s, color) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${color}"><circle cx="0" cy="0" r="14"/><circle cx="18" cy="-7" r="18"/><circle cx="38" cy="0" r="14"/><rect x="0" y="0" width="38" height="14"/></g>`;
const aparece = (t, contenido) => `<g class="aparece" style="animation-delay:${t}s">${contenido}</g>`;
const flor = (x, y, s, color) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V26" stroke="#5e9c77" stroke-width="3"/><g fill="${color}"><circle cy="-8" r="7"/><circle cx="8" cy="-2" r="7"/><circle cx="5" cy="7" r="7"/><circle cx="-5" cy="7" r="7"/><circle cx="-8" cy="-2" r="7"/></g><circle r="4" fill="#ffd36e"/></g>`;
const escenaSVG = (fondo, piezas) => dibujo("0 0 200 140", `<rect width="200" height="140" fill="${fondo}"/>` + piezas.map((p, i) => aparece(0.2 + i * 0.35, p)).join(""));

const LAMINAS_CUENTO = [
  escenaSVG("#2f1f52", ['<ellipse cx="100" cy="145" rx="130" ry="30" fill="#4b3a6e"/>', chica(70, 36, 1), estrellita(40, 34, 1.2) + estrellita(165, 26, 0.8), estrellita(140, 62, 1.8)]),
  escenaSVG("#6d6a86", ['<ellipse cx="100" cy="145" rx="130" ry="30" fill="#55506e"/>', chica(70, 36, 1), nubeSVG(24, 34, 1.1, "#c9c6d6"), nubeSVG(118, 40, 1.2, "#b3afc4"), '<g stroke="#bcd6ff" stroke-width="2" stroke-linecap="round"><path d="M35 62l-4 10M55 66l-4 10M140 70l-4 10M165 64l-4 10M155 88l-4 10M45 90l-4 10"/></g>']),
  escenaSVG("#3b2a60", [estrellita(100, 50, 3.2), estrellita(40, 30, 0.7) + estrellita(170, 90, 0.7), nubeSVG(30, 82, 1.2, "#d8d3ea"), nubeSVG(116, 88, 1.3, "#c6c0dd")]),
  escenaSVG("#ffd9c9", ['<circle cx="165" cy="32" r="18" fill="#ffe08a"/>', '<ellipse cx="100" cy="148" rx="130" ry="34" fill="#a9cf9c"/>', chica(70, 34, 1), flor(32, 100, 1, "#f48fb1"), flor(158, 96, 1.2, "#e9708f"), flor(180, 112, 0.8, "#c9b6f2"), flor(54, 114, 0.8, "#fff")]),
  escenaSVG("#241743", [estrellita(30, 28, 0.8) + estrellita(60, 55, 0.5) + estrellita(172, 70, 0.7), '<path d="M158 14a20 20 0 1 0 18 28 16 16 0 0 1-18-28Z" fill="#f2d6a0"/>', '<ellipse cx="100" cy="148" rx="130" ry="30" fill="#4b3a6e"/>', chica(66, 28, 1.15), estrellita(138, 62, 2.2)])
];

RENDERERS.libro = function (cont, datos) {
  let i = 0;
  const hoja = el("div", "cuento");
  const puntos = el("div", "puntitos");
  datos.paginas.forEach(() => puntos.appendChild(el("i")));
  const barra = el("div", "opciones centrado");
  const atras = crearBoton("Anterior", "btn");
  const sigue = crearBoton("Pasar página", "btn");
  function pintar() {
    hoja.innerHTML = `<div class="lamina-cuento">${LAMINAS_CUENTO[i]}</div><p>` +
      datos.paginas[i].split(" ").map((w, k) => `<span style="animation-delay:${0.5 + k * 0.1}s">${w}</span>`).join(" ") + "</p>";
    repetirAnimacion(hoja, "voltear");
    [...puntos.children].forEach((p, k) => p.classList.toggle("on", k === i));
    atras.disabled = i === 0;
    sigue.disabled = i === datos.paginas.length - 1;
  }
  atras.addEventListener("click", () => { i--; pintar(); });
  sigue.addEventListener("click", () => { i++; pintar(); });
  barra.append(atras, sigue);
  cont.append(hoja, puntos, barra);
  pintar();
};

// ---------- 16. Mandar un abrazo ----------
RENDERERS.distancia = function (cont, datos) {
  const casa = (x, color) => `<g transform="translate(${x} 128)"><rect x="-24" y="0" width="48" height="34" fill="${color}"/><path d="M-30 2L0-24 30 2Z" fill="#a8305c"/><rect x="-7" y="14" width="14" height="20" rx="7" fill="#6b3a4a"/><rect x="-19" y="8" width="9" height="9" fill="#ffe08a"/><rect x="10" y="8" width="9" height="9" fill="#ffe08a"/></g>`;
  const escena = el("div", "cielo abrazo");
  escena.innerHTML = dibujo("0 0 300 200",
    estrellita(30, 30, 0.6) + estrellita(105, 20, 0.4) + estrellita(212, 34, 0.5) + estrellita(275, 70, 0.4) +
    '<path d="M258 16a18 18 0 1 0 16 25 14 14 0 0 1-16-25Z" fill="#f2d6a0"/>' +
    '<ellipse cx="55" cy="200" rx="100" ry="44" fill="#5a3a72"/><ellipse cx="245" cy="200" rx="100" ry="44" fill="#4d3168"/>' +
    casa(55, "#f8b8cd") + casa(245, "#c9b6f2") +
    '<path class="ruta" d="M245 100Q150 0 55 100" fill="none" stroke="#ffd0e2" stroke-width="2.5" stroke-dasharray="3 7" stroke-linecap="round"/>' +
    '<g fill="#fff" font-size="12" font-weight="700" text-anchor="middle"><text x="55" y="184">Tu casa</text><text x="245" y="184">La mía</text></g>') +
    '<span class="carta-abrazo">💌</span><span class="corazon-grande">♥</span>';
  const salida = el("p", "revelado centrado-texto-chico", datos.intro);
  const boton = crearBoton(datos.boton, "btn");
  const despues = relojes();
  boton.addEventListener("click", () => {
    boton.disabled = true;
    escena.classList.remove("llego");
    repetirAnimacion(escena, "enviando");
    despues(() => {
      escena.classList.remove("enviando");
      escena.classList.add("llego");
      mostrarTexto(salida, datos.final);
      llover(cont.closest(".modal"), ["♥", "♡"], 24);
      boton.disabled = false;
    }, 2200);
  });
  cont.append(escena, boton, salida);
  return despues.parar;
};

// ---------- 17. Cinco galletas de la fortuna ----------
const MITAD = '<path d="M50 14C26 10 6 30 8 52C20 66 38 62 50 46Z" fill="#e9ae5c" stroke="#b9772f" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 14C36 26 34 38 50 46" fill="#f6c97f" stroke="#b9772f" stroke-width="2"/><g fill="#c98a3f"><circle cx="22" cy="40" r="1.5"/><circle cx="30" cy="52" r="1.5"/><circle cx="26" cy="28" r="1.5"/></g>';

RENDERERS.galletas = function (cont, datos) {
  const plato = el("div", "galletas");
  const papel = el("p", "tira", datos.intro);
  const cuenta = el("p", "revelado centrado-texto-chico");
  let rotas = 0;
  datos.fortunas.forEach((fortuna) => {
    const b = crearBoton("", "galleta");
    b.setAttribute("aria-label", "Romper galleta");
    b.innerHTML = dibujo("0 0 100 70", `<g class="izq">${MITAD}</g><g class="der"><g transform="matrix(-1 0 0 1 100 0)">${MITAD}</g></g>`) + '<span class="asoma"></span>';
    b.addEventListener("click", () => {
      mostrarTexto(papel, fortuna);
      if (b.classList.contains("rota")) return;
      b.classList.add("rota");
      rotas++;
      cuenta.textContent = rotas < datos.fortunas.length ? "Quedan " + (datos.fortunas.length - rotas) + " galletas." : datos.final;
    });
    plato.appendChild(b);
  });
  cont.append(plato, papel, cuenta);
};

// ---------- 18. Sopa de letras: cada letra tocada se queda marcada ----------
RENDERERS.sopa = function (cont, datos) {
  const N = 9;
  const celdas = Array(N * N).fill("");
  let lugares;
  function colocar() {
    celdas.fill("");
    lugares = [];
    return datos.palabras.every((palabra) => {
      for (let intento = 0; intento < 300; intento++) {
        const [dx, dy] = [[1, 0], [0, 1], [1, 1]][Math.floor(Math.random() * 3)];
        const x = Math.floor(Math.random() * (N - (palabra.length - 1) * dx));
        const y = Math.floor(Math.random() * (N - (palabra.length - 1) * dy));
        const idx = [...palabra].map((_, k) => (y + k * dy) * N + x + k * dx);
        if (idx.every((c, k) => !celdas[c] || celdas[c] === palabra[k])) {
          idx.forEach((c, k) => (celdas[c] = palabra[k]));
          lugares.push({ palabra, idx, hallada: false });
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
  const salida = el("p", "revelado centrado-texto-chico", datos.intro);
  const botones = celdas.map((letra, i) => {
    const b = crearBoton(letra || "ABCDFGHIJNOPSTUV"[Math.floor(Math.random() * 16)]);
    b.dataset.i = i;
    tablero.appendChild(b);
    return b;
  });

  function revisar() {
    lugares.forEach((l) => {
      if (l.hallada || !l.idx.every((c) => botones[c].matches(".sel, .ok"))) return;
      l.hallada = true;
      l.idx.forEach((c) => { botones[c].classList.remove("sel"); botones[c].classList.add("ok"); });
      etiquetas[l.palabra].classList.add("ok");
      mostrarTexto(salida, "¡Encontraste " + l.palabra + "!");
    });
    if (lugares.every((l) => l.hallada) && !tablero.classList.contains("lista")) {
      tablero.classList.add("lista");
      botones.forEach((b) => b.classList.remove("sel"));
      salida.className = "mensaje-final pop";
      salida.textContent = datos.final;
      llover(cont.closest(".modal"), ["♥", "✦", "❀"], 36);
    }
  }

  // Un toque marca o desmarca; deslizar el dedo marca varias
  let deslizando = false;
  tablero.addEventListener("pointerdown", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    deslizando = true;
    if (b.hasPointerCapture(e.pointerId)) b.releasePointerCapture(e.pointerId);
    if (!b.classList.contains("ok")) b.classList.toggle("sel");
    revisar();
  });
  tablero.addEventListener("pointermove", (e) => {
    if (!deslizando) return;
    const b = document.elementFromPoint(e.clientX, e.clientY);
    if (!b || b.parentNode !== tablero || b.matches(".sel, .ok")) return;
    b.classList.add("sel");
    revisar();
  });
  const soltar = () => (deslizando = false);
  window.addEventListener("pointerup", soltar);
  window.addEventListener("pointercancel", soltar);
  // Para quien use teclado
  tablero.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b && e.detail === 0 && !b.classList.contains("ok")) { b.classList.toggle("sel"); revisar(); }
  });

  const limpiarMarcas = crearBoton("Borrar marcas", "btn chico");
  limpiarMarcas.addEventListener("click", () => botones.forEach((b) => b.classList.remove("sel")));
  cont.append(lista, tablero, limpiarMarcas, salida);
  return () => {
    window.removeEventListener("pointerup", soltar);
    window.removeEventListener("pointercancel", soltar);
  };
};

// ---------- 19. Cofre ----------
const candadoSVG = (x) => `<g class="candado" transform="translate(${x} 118)"><path class="aro" d="M-8 0V-8a8 8 0 0 1 16 0V0" fill="none" stroke="#cfd3dc" stroke-width="4"/><rect x="-13" y="-1" width="26" height="22" rx="5" fill="#f2c968" stroke="#9a6b1f" stroke-width="2"/><circle cy="8" r="3" fill="#6b4410"/><path d="M0 9v6" stroke="#6b4410" stroke-width="2.5"/></g>`;
const COFRE = dibujo("0 0 220 170",
  '<ellipse cx="110" cy="160" rx="92" ry="8" fill="rgba(0,0,0,.35)"/>' +
  `<g class="tesoro"><ellipse cx="110" cy="84" rx="70" ry="24" fill="#ffe9a8"/>${estrellita(80, 74, 1.1)}${estrellita(140, 70, 1.4)}<path d="M110 90c-34-20-12-44 0-28 12-16 34 8 0 28Z" fill="#e0527e"/></g>` +
  '<g class="tapa-cofre"><path d="M30 84V66C30 22 190 22 190 66V84Z" fill="#9c5636" stroke="#5a2c18" stroke-width="3"/><path d="M62 84V42M158 84V42" stroke="#f2c968" stroke-width="10"/><path d="M30 80H190" stroke="#f2c968" stroke-width="8"/></g>' +
  '<rect x="30" y="84" width="160" height="72" rx="8" fill="#8a4a2e" stroke="#5a2c18" stroke-width="3"/><path d="M32 108H188M32 132H188" stroke="#6e381f" stroke-width="2"/><path d="M62 86V154M158 86V154" stroke="#f2c968" stroke-width="10"/><rect x="30" y="84" width="160" height="9" fill="#f2c968"/>' +
  candadoSVG(80) + candadoSVG(110) + candadoSVG(140));

RENDERERS.cofre = function (cont, datos) {
  let paso = 0;
  const escena = el("div", "cielo cofre");
  escena.innerHTML = COFRE;
  const candados = escena.querySelectorAll(".candado");
  const caja = el("div");
  const aviso = el("p", "revelado centrado-texto-chico");

  function pintar() {
    caja.innerHTML = "";
    aviso.textContent = "";
    if (paso === datos.candados.length) {
      escena.classList.add("abierto-cofre");
      caja.append(el("p", "resultado-titulo centrado-texto-chico pop", "¡Cofre abierto!"), el("p", "tira pop", datos.final));
      llover(cont.closest(".modal"), ["✦", "♥"], 30);
      return;
    }
    const q = datos.candados[paso];
    const fila = el("div", "opciones opciones-col");
    q.opciones.forEach((op, i) => {
      const b = crearBoton(op);
      b.addEventListener("click", () => {
        if (i !== q.correcta) {
          repetirAnimacion(escena, "temblar");
          return mostrarTexto(aviso, "Casi. Prueba otra vez.");
        }
        candados[paso].classList.add("libre");
        paso++;
        pintar();
      });
      fila.appendChild(b);
    });
    caja.append(el("p", "revelado", "Candado " + (paso + 1) + ": " + q.texto), fila);
  }
  cont.append(escena, caja, aviso);
  pintar();
};

// ---------- 20. Resumen del año en pantallas ----------
RENDERERS.resumen = function (cont, datos) {
  const despues = relojes();
  const DURA = 4500;
  const pantalla = el("div", "resumen");
  const barras = el("div", "barras");
  datos.laminas.forEach(() => barras.appendChild(el("i")));
  const centro = el("div", "r-centro");
  pantalla.append(barras, centro);
  let i = 0;

  function pintar() {
    despues.parar();
    const d = datos.laminas[i];
    pantalla.className = "resumen tono" + (i % 6);
    centro.innerHTML = "";
    centro.append(el("p", "r-arriba", d.arriba), el("p", "r-grande", d.grande), el("p", "r-texto", d.texto));
    repetirAnimacion(centro, "entra");
    [...barras.children].forEach((b, k) => {
      b.className = k < i ? "llena" : "";
      if (k === i) repetirAnimacion(b, "corriendo");
    });
    if (i < datos.laminas.length - 1) despues(() => { i++; pintar(); }, DURA);
  }
  pantalla.addEventListener("click", (e) => {
    const r = pantalla.getBoundingClientRect();
    const atras = e.clientX - r.left < r.width / 3;
    i = atras ? Math.max(0, i - 1) : (i + 1) % datos.laminas.length;
    pintar();
  });
  cont.append(pantalla, el("p", "revelado centrado-texto-chico", "Toca a la derecha para avanzar y a la izquierda para regresar."));
  pintar();
  return despues.parar;
};

// ---------- 21. Árbol: arrastrar las esferas ----------
RENDERERS.arbol = function (cont, datos) {
  const piso = (y, ancho, color) => `<path d="M150 ${y - 90}Q${150 + ancho * 0.45} ${y - 30} ${150 + ancho} ${y}Q150 ${y + 24} ${150 - ancho} ${y}Q${150 - ancho * 0.45} ${y - 30} 150 ${y - 90}Z" fill="${color}"/>`;
  const sala = el("div", "sala-arbol");
  sala.innerHTML = dibujo("0 0 300 330",
    '<rect y="292" width="300" height="38" fill="#8a5a44"/><rect x="136" y="260" width="28" height="36" fill="#7a4a2c"/>' +
    '<path d="M120 288h60l-8 28h-44Z" fill="#c8455f"/>' +
    piso(268, 112, "#2f6b4f") + piso(212, 94, "#3a7d5c") + piso(156, 76, "#46906a") + piso(108, 54, "#52a077") +
    '<g fill="none" stroke="#f2d6a0" stroke-width="2.5" stroke-linecap="round"><path d="M112 98Q150 118 188 96M92 164Q150 196 212 150M72 232Q155 266 232 214"/></g>' +
    `<path class="cima" d="${ESTRELLA}" transform="translate(150 20) scale(1.8)"/>` +
    '<g><rect x="30" y="272" width="42" height="34" fill="#f8b8cd"/><path d="M51 272v34M30 286h42" stroke="#a8305c" stroke-width="5"/><rect x="226" y="280" width="46" height="28" fill="#c9b6f2"/><path d="M249 280v28" stroke="#fff" stroke-width="5"/></g>');
  const repisa = el("div", "repisa");
  const salida = el("p", "revelado centrado-texto-chico", datos.intro);
  const COLORES = ["#e0527e", "#f2c968", "#8f7ae0", "#5fb7d4", "#f48fb1", "#d9455f", "#ffffff", "#f29b5f"];
  let puestas = 0;

  datos.mensajes.forEach((mensaje, i) => {
    const hueco = el("span", "hueco");
    const e = crearBoton("", "bola");
    e.setAttribute("aria-label", "Esfera " + (i + 1));
    e.style.setProperty("--color", COLORES[i % COLORES.length]);
    let inicio = null;
    e.addEventListener("pointerdown", (ev) => {
      if (e.classList.contains("colgada")) return mostrarTexto(salida, mensaje);
      inicio = { x: ev.clientX, y: ev.clientY };
      e.setPointerCapture(ev.pointerId);
      e.classList.add("llevando");
    });
    e.addEventListener("pointermove", (ev) => {
      if (inicio) e.style.translate = `${ev.clientX - inicio.x}px ${ev.clientY - inicio.y}px`;
    });
    const soltar = (ev) => {
      if (!inicio) return;
      inicio = null;
      e.classList.remove("llevando");
      e.style.translate = "";
      const r = sala.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width;
      const y = (ev.clientY - r.top) / r.height;
      // Solo se queda si cae dentro del triángulo del árbol
      if (ev.type !== "pointerup" || y < 0.08 || y > 0.85 || Math.abs(x - 0.5) > y * 0.45 + 0.02) {
        return mostrarTexto(salida, "Suéltala sobre el árbol.");
      }
      e.classList.add("colgada");
      e.style.left = x * 100 + "%";
      e.style.top = y * 100 + "%";
      sala.appendChild(e);
      puestas++;
      mostrarTexto(salida, mensaje);
      if (puestas === datos.mensajes.length) {
        sala.classList.add("encendido");
        salida.textContent += "\n\n" + datos.final;
      }
    };
    e.addEventListener("pointerup", soltar);
    e.addEventListener("pointercancel", soltar);
    hueco.appendChild(e);
    repisa.appendChild(hueco);
  });
  cont.append(sala, repisa, salida);
};

// ---------- 22. Historia con escenas ilustradas ----------
const regalito = '<g transform="translate(150 105)"><rect x="-16" y="-12" width="32" height="26" fill="#f48fb1"/><path d="M0-12v26M-16 0h32" stroke="#fff5dc" stroke-width="4"/></g>';
const gato = (x, y) => `<g transform="translate(${x} ${y})" fill="#f2f0f5"><ellipse cx="0" cy="10" rx="18" ry="13"/><circle cx="-12" cy="-4" r="11"/><path d="M-22-9l1-13 9 8ZM-2-9l-1-13-9 8Z"/><path d="M16 12q18-2 12-20" stroke="#f2f0f5" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="#3a2d48"><circle cx="-16" cy="-5" r="1.8"/><circle cx="-8" cy="-5" r="1.8"/></g></g>`;
const ESCENAS_ARTE = {
  puerta: escenaSVG("#35224f", ['<rect x="130" y="28" width="46" height="90" rx="4" fill="#8a5a44"/><circle cx="168" cy="76" r="3" fill="#f2c968"/>', '<ellipse cx="100" cy="146" rx="130" ry="30" fill="#eef0fa"/>', chica(45, 36, 1), regalito.replace("150 105", "112 108")]),
  cocina: escenaSVG("#ffe3c4", ['<rect y="105" width="200" height="35" fill="#c98f5f"/>', '<rect x="20" y="30" width="52" height="40" fill="#35224f" stroke="#fff" stroke-width="4"/>', chica(78, 22, 1), '<g fill="#a8693f"><circle cx="35" cy="100" r="10"/><circle cx="58" cy="102" r="10"/></g>', gato(160, 90)]),
  nieve: escenaSVG("#2b2a55", ['<ellipse cx="100" cy="146" rx="130" ry="34" fill="#eef0fa"/>', '<path d="M30 108l20-60 20 60Z" fill="#3a7d5c"/>', chica(75, 36, 1), '<g fill="#b9bfe0"><circle cx="135" cy="118" r="3"/><circle cx="147" cy="112" r="3"/><circle cx="159" cy="117" r="3"/><circle cx="171" cy="110" r="3"/></g>', gato(172, 88)]),
  gato: escenaSVG("#3d2b5e", ['<ellipse cx="100" cy="146" rx="130" ry="34" fill="#eef0fa"/>', chica(40, 36, 1), gato(135, 105), estrellita(160, 55, 1)]),
  fin: escenaSVG("#241743", [estrellita(30, 28, 0.8) + estrellita(170, 30, 1) + estrellita(100, 16, 1.4), '<ellipse cx="100" cy="146" rx="130" ry="34" fill="#eef0fa"/>', '<path d="M122 120l28-84 28 84Z" fill="#3a7d5c"/>' + estrellita(150, 36, 1.1), chica(38, 36, 1), gato(100, 112)])
};

RENDERERS.historia = function (cont, datos) {
  const caja = el("div", "historia");
  function ir(clave) {
    const escena = datos.escenas[clave];
    caja.innerHTML = `<div class="lamina-cuento">${ESCENAS_ARTE[escena.arte]}</div>`;
    const fila = el("div", "opciones opciones-col");
    (escena.opciones || [{ texto: "Leerla otra vez", va: "inicio" }]).forEach((op) => {
      const b = crearBoton(op.texto);
      b.addEventListener("click", () => ir(op.va));
      fila.appendChild(b);
    });
    caja.append(el("p", "narracion pop", escena.texto), fila);
  }
  cont.appendChild(caja);
  ir("inicio");
};

// ---------- 23. Vestir a Mey ----------
const traje = (color, borde, extra) => `<path d="M82 128Q100 136 118 128L124 168L150 236Q100 254 50 236L76 168Z" fill="${color}" stroke="${borde}" stroke-width="2.5" stroke-linejoin="round"/><path d="M76 168Q100 176 124 168" fill="none" stroke="${borde}" stroke-width="5"/>${extra}`;
const ROPA = {
  vestido: [
    ["Rosa de fiesta", traje("#f7a8c4", "#c9648a", '<path d="M52 230q12 12 24 4 12 12 24 4 12 8 24-4 12 8 24-4" fill="none" stroke="#fff4f8" stroke-width="5" stroke-linecap="round"/>' + estrellita(100, 150, 0.8))],
    ["Rojo navideño", traje("#c8374f", "#8f1f35", '<path d="M52 232Q100 252 148 232" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><circle cx="100" cy="144" r="4" fill="#fff"/><circle cx="100" cy="157" r="4" fill="#fff"/>')],
    ["Verde bosque", traje("#3f7d5f", "#27533e", estrellita(76, 214, 0.8) + estrellita(104, 194, 0.6) + estrellita(122, 222, 0.8) + estrellita(100, 150, 0.7))],
    ["Cielo de nieve", traje("#9fc4ee", "#5d86bd", '<g fill="#fff"><circle cx="76" cy="210" r="4"/><circle cx="100" cy="190" r="3"/><circle cx="122" cy="214" r="4"/><circle cx="96" cy="228" r="3"/><circle cx="100" cy="150" r="3"/></g>')]
  ],
  cabeza: [
    ["Moño rosa", '<path d="M128 44l24-14v28ZM128 44l-22-14v28Z" fill="#f7a8c4" stroke="#c9648a" stroke-width="2"/><circle cx="128" cy="44" r="7" fill="#fff0f5" stroke="#c9648a" stroke-width="2"/>'],
    ["Gorro navideño", '<path d="M58 54Q78-2 128 14Q154 24 160 62Q140 34 140 54Z" fill="#c8374f"/><rect x="54" y="46" width="92" height="16" rx="8" fill="#fff"/><circle cx="160" cy="64" r="10" fill="#fff"/>'],
    ["Corona de flores", flor(64, 52, 0.8, "#f48fb1") + flor(86, 40, 0.8, "#fff") + flor(110, 38, 0.9, "#e9708f") + flor(134, 50, 0.8, "#c9b6f2")],
    ["Astas de reno", '<path d="M76 40Q62 20 66 4M68 20l-14-8M124 40q14-20 10-36M132 20l14-8" stroke="#8a5a3c" stroke-width="7" fill="none" stroke-linecap="round"/>']
  ],
  accesorio: [
    ["Nada", ""],
    ["Bufanda", '<path d="M76 124Q100 142 124 124L126 136Q100 156 74 136Z" fill="#fff0c9" stroke="#c9a45c" stroke-width="2"/><path d="M112 142l10 36-14 3-8-36Z" fill="#fff0c9" stroke="#c9a45c" stroke-width="2"/>'],
    ["Regalo", '<g transform="translate(142 190)"><rect x="-15" y="-13" width="30" height="28" fill="#8f7ae0"/><path d="M0-13v28M-15 0h30" stroke="#ffe08a" stroke-width="5"/><path d="M0-14q-14-14-10 0M0-14q14-14 10 0" fill="none" stroke="#ffe08a" stroke-width="4"/></g>'],
    ["Bastón de dulce", '<path d="M146 224V164a11 11 0 0 1 22 0v6" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M146 224V164a11 11 0 0 1 22 0v6" fill="none" stroke="#d9374f" stroke-width="9" stroke-dasharray="7 9"/>']
  ]
};
const MUNECA = (eleccion) => dibujo("0 0 200 280",
  '<ellipse cx="100" cy="266" rx="62" ry="9" fill="rgba(60,20,60,.3)"/>' +
  '<path d="M52 82C42 12 158 12 148 82C156 130 168 158 142 172C120 154 80 154 58 172C32 158 44 130 52 82Z" fill="#17111b"/>' +
  '<g fill="#f8d9c4"><rect x="82" y="228" width="13" height="30" rx="5"/><rect x="105" y="228" width="13" height="30" rx="5"/></g>' +
  '<g fill="#a8305c"><ellipse cx="86" cy="260" rx="13" ry="7"/><ellipse cx="114" cy="260" rx="13" ry="7"/></g>' +
  '<g stroke="#f8d9c4" stroke-width="13" stroke-linecap="round" fill="none"><path d="M82 136Q62 156 56 188"/><path d="M118 136Q138 156 144 188"/></g>' +
  `<g class="prenda">${ROPA.vestido[eleccion.vestido][1]}</g>` +
  '<circle cx="100" cy="82" r="46" fill="#f8d9c4"/>' +
  '<path d="M53 80C50 22 150 22 147 80C132 56 116 50 100 60C84 50 68 56 53 80Z" fill="#1d1621"/><path d="M70 50Q84 36 106 38" fill="none" stroke="#7d6a86" stroke-width="3" stroke-linecap="round"/>' +
  '<g fill="#3a222c"><ellipse cx="82" cy="88" rx="7" ry="9.5"/><ellipse cx="118" cy="88" rx="7" ry="9.5"/></g><g fill="#fff"><circle cx="84.5" cy="84" r="2.8"/><circle cx="120.5" cy="84" r="2.8"/></g>' +
  '<path d="M72 76q8-6 17-2M128 76q-8-6-17-2" stroke="#3a222c" stroke-width="2" fill="none" stroke-linecap="round"/>' +
  '<g fill="#f5a9b8" opacity=".65"><ellipse cx="70" cy="104" rx="9" ry="6"/><ellipse cx="130" cy="104" rx="9" ry="6"/></g><path d="M91 107Q100 116 109 107" fill="none" stroke="#a8505f" stroke-width="3" stroke-linecap="round"/>' +
  `<g class="prenda">${ROPA.accesorio[eleccion.accesorio][1]}</g><g class="prenda">${ROPA.cabeza[eleccion.cabeza][1]}</g>`);

RENDERERS.vestir = function (cont, datos) {
  const eleccion = { vestido: 0, cabeza: 0, accesorio: 0 };
  const espejo = el("div", "espejo");
  const pestanas = el("div", "opciones centrado");
  const percha = el("div", "opciones centrado percha");
  const salida = el("p", "revelado centrado-texto-chico", datos.intro);
  const pintar = () => (espejo.innerHTML = MUNECA(eleccion));

  function ver(grupo) {
    [...pestanas.children].forEach((b) => b.classList.toggle("activa", b.dataset.grupo === grupo));
    percha.innerHTML = "";
    ROPA[grupo].forEach(([nombre], i) => {
      const b = crearBoton(nombre, eleccion[grupo] === i ? "activa" : "");
      b.addEventListener("click", () => { eleccion[grupo] = i; pintar(); ver(grupo); });
      percha.appendChild(b);
    });
  }
  [["vestido", "👗 Vestidos"], ["cabeza", "🎀 Cabeza"], ["accesorio", "🎁 Extras"]].forEach(([g, nombre]) => {
    const b = crearBoton(nombre);
    b.dataset.grupo = g;
    b.addEventListener("click", () => ver(g));
    pestanas.appendChild(b);
  });
  const listo = crearBoton("¡Lista!", "btn");
  listo.addEventListener("click", () => {
    mostrarTexto(salida, datos.final);
    llover(cont.closest(".modal"), ["✦", "♥"], 26);
  });
  pintar();
  ver("vestido");
  cont.append(espejo, pestanas, percha, listo, salida);
};

// ---------- 24. Carta de Nochebuena ----------
RENDERERS.nochebuena = function (cont, datos) {
  const pliego = el("div", "pliego");
  pliego.innerHTML = '<div class="guirnalda"></div><p class="p-titulo">Feliz Nochebuena</p><p class="carta"></p><div class="p-adorno">❀ ✦ ♥ ✦ ❀</div>';
  const p = pliego.querySelector(".carta");
  let i = 0;
  const reloj = setInterval(() => {
    i += 2;
    p.textContent = datos.texto.slice(0, i);
    if (i >= datos.texto.length) clearInterval(reloj);
  }, 40);
  p.addEventListener("click", () => { i = datos.texto.length; p.textContent = datos.texto; clearInterval(reloj); });
  cont.appendChild(pliego);
  return () => clearInterval(reloj);
};

// ---------- 25. El mejor regalo: una pequeña película ----------
RENDERERS.final = function (cont, datos) {
  const despues = relojes();
  let cine = null, i = 0;

  const inicio = el("div", "ultimo-regalo");
  inicio.innerHTML = dibujo("0 0 120 120",
    '<rect x="18" y="52" width="84" height="60" rx="8" fill="#e0527e"/><rect x="10" y="36" width="100" height="22" rx="7" fill="#f06c9b"/>' +
    '<path d="M60 36V112" stroke="#f2d6a0" stroke-width="14"/><path d="M60 36C34 4 18 34 60 36C102 34 86 4 60 36Z" fill="#fff0c9" stroke="#d9b072" stroke-width="3"/>');
  const boton = crearBoton(datos.boton, "btn");
  cont.append(inicio, boton);

  function escena() {
    despues.parar();
    const d = datos.escenas[i];
    const lienzo = cine.querySelector(".cine-centro");
    lienzo.innerHTML = "";
    cine.querySelectorAll(".cae").forEach((x) => x.remove());

    if (d.tipo === "luces") {
      const luces = el("div", "luces-dias");
      for (let k = 1; k <= 24; k++) {
        const l = el("span", "", String(k));
        l.style.animationDelay = k * 0.11 + "s";
        luces.appendChild(l);
      }
      lienzo.appendChild(luces);
    }
    if (d.tipo === "espejo") {
      const m = el("div", "cine-mey");
      m.innerHTML = DIBUJO_MEY;
      lienzo.appendChild(m);
    }
    if (d.tipo === "foto") {
      const f = el("figure", "cine-foto");
      const img = el("img");
      img.src = datos.foto;
      img.alt = "Nuestra foto";
      f.appendChild(img);
      lienzo.appendChild(f);
    }
    lienzo.appendChild(el("p", d.tipo === "carta" ? "cine-carta" : "cine-texto" + (d.tipo === "espejo" ? " enorme" : ""), d.texto));
    repetirAnimacion(lienzo, "entra");

    const ultima = i === datos.escenas.length - 1;
    cine.querySelector(".cine-sigue").textContent = ultima ? "Volver a verlo" : "Toca para continuar";
    if (d.tipo === "espejo" || d.tipo === "foto") llover(cine, ["❀", "♥", "✦"], 40);
    if (ultima) llover(cine, ["❀", "♥", "✦"], 70);
    else despues(() => { i++; escena(); }, d.tipo === "luces" ? 5500 : 4200);
  }

  boton.addEventListener("click", () => {
    i = 0;
    cine = el("div", "cine");
    for (let k = 0; k < 60; k++) {
      const s = el("span", "chispa");
      s.style.cssText = `left:${azar(0, 100)}%;top:${azar(0, 100)}%;animation-delay:-${azar(0, 3)}s`;
      cine.appendChild(s);
    }
    cine.append(el("div", "cine-centro"), el("p", "cine-sigue"));
    const salir = crearBoton("×", "cine-salir");
    salir.setAttribute("aria-label", "Cerrar");
    salir.addEventListener("click", (e) => { e.stopPropagation(); despues.parar(); cine.remove(); });
    cine.appendChild(salir);
    cine.addEventListener("click", () => {
      i = (i + 1) % datos.escenas.length;
      escena();
    });
    cont.closest(".modal").appendChild(cine);
    escena();
  });

  return () => {
    despues.parar();
    if (cine) cine.remove();
  };
};

// ---------- 3. ¿Qué flor eres? ----------
const FLOR_QUIZ = {
  peonia: marco('<g fill="#f48fb1"><circle cx="24" cy="11" r="10"/><circle cx="36" cy="20" r="10"/><circle cx="32" cy="35" r="10"/><circle cx="16" cy="35" r="10"/><circle cx="12" cy="20" r="10"/></g><circle cx="24" cy="24" r="12" fill="#fbc4d6"/><circle cx="24" cy="24" r="5" fill="#ffd36e"/>'),
  tulipan: marco('<path d="M24 46V26" stroke="#5e9c77" stroke-width="4"/><path d="M23 44Q8 40 8 26q13 3 15 18ZM25 44q15-4 15-18-13 3-15 18Z" fill="#6fae86"/><path d="M11 6l7 8 6-12 6 12 7-8c4 18-3 26-13 26S7 24 11 6Z" fill="#ec5f86"/>'),
  nenufar: marco('<ellipse cx="24" cy="37" rx="22" ry="8" fill="#6fae86"/><g fill="#e9d5f7" stroke="#b89ad8"><path d="M24 36C8 34 3 22 5 17c10 1 18 9 19 19ZM24 36c16-2 21-14 19-19-10 1-18 9-19 19Z"/><path d="M24 36C13 29 12 15 16 9c7 6 10 17 8 27ZM24 36c11-7 12-21 8-27-7 6-10 17-8 27Z"/><path d="M24 36c-8-9-7-23 0-31 7 8 8 22 0 31Z" fill="#fff"/></g><circle cx="24" cy="32" r="4" fill="#ffd36e"/>')
};

RENDERERS.quiz = function (cont, datos) {
  const caja = el("div", "quiz");
  cont.appendChild(caja);
  let paso, puntos;

  function empezar() { paso = 0; puntos = {}; pregunta(); }

  function pregunta() {
    const q = datos.preguntas[paso];
    caja.innerHTML = "";
    const avance = el("div", "avance");
    datos.preguntas.forEach((_, k) => {
      const f = el("span", k < paso ? "hecha" : k === paso ? "actual" : "");
      f.innerHTML = FLOR_QUIZ.peonia;
      avance.appendChild(f);
    });
    const opciones = el("div", "quiz-opciones");
    q.opciones.forEach((op, k) => {
      const b = crearBoton("");
      b.append(el("span", "quiz-icono", op.icono), el("span", "", op.texto));
      b.style.animationDelay = 0.15 + k * 0.12 + "s";
      b.addEventListener("click", () => {
        if (opciones.classList.contains("elegida")) return;
        opciones.classList.add("elegida");
        b.classList.add("si");
        puntos[op.da] = (puntos[op.da] || 0) + 1;
        setTimeout(() => {
          paso++;
          if (paso < datos.preguntas.length) pregunta();
          else resultado();
        }, 550);
      });
      opciones.appendChild(b);
    });
    caja.append(avance, el("p", "quiz-pregunta pop", q.texto), opciones);
  }

  function resultado() {
    const ganadora = Object.keys(puntos).sort((a, b) => puntos[b] - puntos[a])[0];
    const r = datos.resultados[ganadora];
    caja.innerHTML = "";
    const tarjeta = el("div", "quiz-resultado " + ganadora);
    const flor = el("div", "quiz-flor");
    flor.innerHTML = FLOR_QUIZ[ganadora];
    tarjeta.append(flor, el("p", "resultado-titulo", r.titulo), el("p", "", r.texto));
    const otra = crearBoton("Hacerlo otra vez", "btn");
    otra.addEventListener("click", empezar);
    caja.append(tarjeta, otra);
    llover(cont.closest(".modal"), ["❀", "✿"], 28);
  }

  empezar();
};
