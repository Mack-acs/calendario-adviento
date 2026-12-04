// Casillas 4, 5, 7, 8, 9, 10 y 11. Se carga al final y reemplaza las versiones sencillas.

const azar = (a, b) => a + Math.random() * (b - a);
function repetirAnimacion(e, clase) {
  e.classList.remove(clase);
  void e.getBoundingClientRect();
  e.classList.add(clase);
}

// Mey, el personaje de "La misión de la estrella", con cabello negro y traje rosa
const DIBUJO_MEY = `<svg viewBox="0 0 60 92" role="img" aria-label="Mey">
<path d="M11,34C6,6 54,6 49,34C52,52 56,64 47,74C40,67 20,67 13,74C4,64 8,52 11,34Z" fill="#141015" stroke="#0f0b11" stroke-width="1.5"/>
<g fill="#f8d9c4"><rect x="23" y="80" width="5" height="7" rx="2"/><rect x="32" y="80" width="5" height="7" rx="2"/></g>
<g fill="#d9628c"><ellipse cx="25.5" cy="87.5" rx="4.5" ry="2.5"/><ellipse cx="34.5" cy="87.5" rx="4.5" ry="2.5"/></g>
<path d="M20,52H40L49,82H11Z" fill="#f7a8c4" stroke="#c9648a" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M15,72Q30,77 45,72" fill="none" stroke="#fcd3e1" stroke-width="4"/>
<path d="M11,82Q17,87 23,82Q29,87 35,82Q41,87 49,82" fill="none" stroke="#fff4e4" stroke-width="2.2" stroke-linecap="round"/>
<rect x="20" y="52" width="20" height="5" rx="2" fill="#fff0f5" stroke="#c9648a"/>
<path d="M30,60l1.8,3.8 4.2,.5-3,2.9 .8,4.1-3.8-2-3.8,2 .8-4.1-3-2.9 4.2-.5Z" fill="#ffe08a"/>
<g fill="#f8d9c4" stroke="#c9967f"><ellipse cx="17" cy="62" rx="3.2" ry="7" transform="rotate(12 17 62)"/><ellipse cx="43" cy="62" rx="3.2" ry="7" transform="rotate(-12 43 62)"/></g>
<circle cx="30" cy="34" r="16" fill="#f8d9c4" stroke="#c9967f" stroke-width="1.5"/>
<path d="M13,33C13,12 47,12 47,33C42,25 36,22 30,25C24,22 18,25 13,33Z" fill="#1a141d" stroke="#0f0b11" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M19,21Q25,15 33,16" fill="none" stroke="#8d7896" stroke-width="1.4" stroke-linecap="round"/>
<g fill="#3a222c"><ellipse cx="23.5" cy="36" rx="2.6" ry="3.6"/><ellipse cx="36.5" cy="36" rx="2.6" ry="3.6"/></g>
<g fill="#fff"><circle cx="24.3" cy="34.6" r="1"/><circle cx="37.3" cy="34.6" r="1"/></g>
<g fill="#f5a9b8" opacity=".6"><circle cx="19" cy="42" r="3"/><circle cx="41" cy="42" r="3"/></g>
<path d="M27.5,43Q30,45.5 32.5,43" fill="none" stroke="#a8606f" stroke-width="1.2" stroke-linecap="round"/>
<path d="M43,17L53,11V23ZM43,17L35,11V23Z" fill="#f7a8c4" stroke="#c9648a" stroke-linejoin="round"/>
<circle cx="43" cy="17" r="2.6" fill="#fff0f5" stroke="#c9648a"/></svg>`;

// ---------- 4. Carta holográfica: se mueve y brilla ----------
RENDERERS.holo = function (cont, datos) {
  const zona = el("div", "holo-zona");
  const carta = el("div", "holo");
  carta.innerHTML =
    `<div class="holo-cab"><strong>${datos.nombre}</strong><span>${datos.vida}</span></div>` +
    `<div class="holo-arte">${DIBUJO_MEY}</div>` +
    `<dl>${datos.rasgos.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>` +
    `<div class="holo-pie">${datos.pie}</div><div class="holo-brillo"></div>`;
  zona.appendChild(carta);

  function mover(e) {
    const r = zona.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    carta.classList.add("tocando");
    carta.style.setProperty("--rx", (0.5 - y) * 26 + "deg");
    carta.style.setProperty("--ry", (x - 0.5) * 32 + "deg");
    carta.style.setProperty("--x", x * 100 + "%");
    carta.style.setProperty("--y", y * 100 + "%");
  }
  const soltar = () => carta.classList.remove("tocando");
  zona.addEventListener("pointerdown", mover);
  zona.addEventListener("pointermove", mover);
  ["pointerleave", "pointerup", "pointercancel"].forEach((t) => zona.addEventListener(t, soltar));

  cont.append(zona, el("p", "revelado centrado-texto-chico", "Desliza el dedo sobre la carta."));
};

// ---------- 5. Lluvia: atrapar gotas hace florecer la peonía ----------
RENDERERS.lluvia = function (cont, datos) {
  const cielo = el("div", "cielo lluvia");
  cielo.innerHTML = '<span class="nube"></span><span class="planta"><i></i><b></b></span>';
  const planta = cielo.querySelector(".planta");
  planta.querySelector("b").innerHTML = ICONOS.peonia;
  const salida = el("p", "revelado", datos.intro);
  let n = 0;
  const gotas = [];

  // Gotas de adorno al fondo
  for (let i = 0; i < 24; i++) {
    const g = el("span", "llovizna");
    g.style.cssText = `left:${azar(0, 100)}%;animation-delay:-${azar(0, 2)}s;animation-duration:${azar(0.9, 1.8)}s`;
    cielo.appendChild(g);
  }
  // Gotas grandes que se pueden atrapar
  for (let i = 0; i < 3; i++) {
    const b = crearBoton("♥", "gota");
    b.setAttribute("aria-label", "Atrapar gota");
    b.style.cssText = `left:${12 + i * 30}%;animation-delay:${i * 1.1}s`;
    b.addEventListener("click", () => {
      if (n >= datos.razones.length || b.classList.contains("pof")) return;
      b.classList.add("pof");
      mostrarTexto(salida, datos.razones[n]);
      n++;
      planta.style.setProperty("--crece", n / datos.razones.length);
      setTimeout(() => b.classList.remove("pof"), 900);
      if (n === datos.razones.length) {
        cielo.classList.add("florecida");
        salida.textContent += "\n\n" + datos.final;
      }
    });
    gotas.push(b);
    cielo.appendChild(b);
  }
  cont.append(cielo, salida);
};

// ---------- 7. Frasco con 10 razones ----------
RENDERERS.frasco = function (cont, datos) {
  const zona = el("div", "frasco-zona");
  const frasco = crearBoton("", "frasco");
  frasco.setAttribute("aria-label", "Sacar un papelito del frasco");
  frasco.innerHTML = '<span class="tapon"></span><span class="vidrio"></span><span class="rotulo">' + datos.etiqueta + "</span>";
  const vidrio = frasco.querySelector(".vidrio");
  const nota = el("div", "nota oculto");
  const cuenta = el("p", "revelado centrado-texto-chico");
  const otra = crearBoton("Llenar el frasco otra vez", "btn oculto");
  const COLORES = ["#f8b8cd", "#fde3a7", "#c9e4c5", "#d9c7f5", "#bfe0f2"];
  let papeles, quedan, espera;

  function llenar() {
    vidrio.innerHTML = "";
    quedan = datos.razones.map((texto, i) => ({ texto, num: i + 1 }));
    papeles = quedan.map((_, i) => {
      const p = el("span", "rollito");
      p.style.cssText = `left:${6 + (i % 3) * 30 + azar(-3, 3)}%;bottom:${5 + Math.floor(i / 3) * 19}%;` +
        `rotate:${azar(-25, 25)}deg;background:${COLORES[i % COLORES.length]}`;
      vidrio.appendChild(p);
      return p;
    });
    cuenta.textContent = "Toca el frasco para sacar un papelito.";
    nota.classList.add("oculto");
    otra.classList.add("oculto");
  }

  frasco.addEventListener("click", () => {
    if (!quedan.length || frasco.classList.contains("abierto")) return;
    frasco.classList.add("abierto");
    nota.classList.add("oculto");
    const p = papeles.pop();
    p.classList.add("sale");
    espera = setTimeout(() => {
      const r = quedan.shift();
      p.remove();
      nota.textContent = r.num + ". " + r.texto;
      nota.classList.remove("oculto");
      repetirAnimacion(nota, "desdoblar");
      frasco.classList.remove("abierto");
      cuenta.textContent = quedan.length
        ? "Quedan " + quedan.length + (quedan.length === 1 ? " papelito." : " papelitos.")
        : datos.final;
      if (!quedan.length) otra.classList.remove("oculto");
    }, 900);
  });
  otra.addEventListener("click", llenar);

  zona.appendChild(frasco);
  cont.append(zona, nota, cuenta, otra);
  llenar();
  return () => clearTimeout(espera);
};

// ---------- 8. Ábrelo cuando: sobres con carta ----------
RENDERERS.sobres = function (cont, datos) {
  const rejilla = el("div", "sobres");
  const lectura = el("div", "lectura oculto");
  let espera;

  datos.cartas.forEach((c) => {
    const b = crearBoton("", "sobre-carta");
    b.innerHTML = '<span class="papel"></span><span class="frente"></span><span class="solapa"></span><span class="sello">♥</span>' +
      `<span class="nombre">${c.titulo}</span>`;
    b.addEventListener("click", () => {
      clearTimeout(espera);
      b.classList.add("abierto");
      espera = setTimeout(() => {
        lectura.innerHTML = "";
        const hoja = el("div", "hoja-carta");
        hoja.append(el("h3", "", c.titulo), el("p", "", c.texto), el("p", "firma", datos.firma));
        const volver = crearBoton("Guardar la carta", "btn");
        volver.addEventListener("click", () => {
          lectura.classList.add("oculto");
          rejilla.classList.remove("oculto");
          b.classList.remove("abierto");
        });
        lectura.append(hoja, volver);
        rejilla.classList.add("oculto");
        lectura.classList.remove("oculto");
      }, 900);
    });
    rejilla.appendChild(b);
  });

  cont.append(rejilla, lectura);
  return () => clearTimeout(espera);
};

// ---------- 9. Atrapa estrellas: se mueven, y las nubes quitan puntos ----------
RENDERERS.estrellas = function (cont, datos) {
  const cielo = el("div", "cielo caceria");
  const marcador = el("p", "marcador");
  const salida = el("p", "revelado", datos.intro);
  const empezar = crearBoton("Empezar", "btn");
  let puntos = 0, reloj = null;

  const pintar = () => (marcador.textContent = "★ " + puntos + " / " + datos.meta);

  function lanzar() {
    const nube = Math.random() < 0.3;
    const b = crearBoton(nube ? "☁" : "★", nube ? "volador nube-gris" : "volador");
    b.setAttribute("aria-label", nube ? "Nube" : "Estrella");
    const dur = Math.max(1.7, 3.2 - puntos * 0.12);
    b.style.cssText = `top:${azar(4, 80)}%;animation-duration:${dur}s;animation-name:${Math.random() < 0.5 ? "cruzar-der" : "cruzar-izq"};--sube:${azar(-70, 70)}px`;
    b.addEventListener("animationend", () => b.remove());
    b.addEventListener("pointerdown", () => {
      if (b.disabled) return;
      b.disabled = true;
      b.remove();
      puntos = Math.max(0, puntos + (nube ? -2 : 1));
      pintar();
      if (nube) return mostrarTexto(salida, "¡Una nube! Pierdes dos estrellas.");
      if (puntos % 3 === 0) mostrarTexto(salida, datos.mensajes[(puntos / 3 - 1) % datos.mensajes.length]);
      if (puntos >= datos.meta) {
        clearInterval(reloj);
        cielo.innerHTML = '<span class="gran-estrella">★</span>';
        mostrarTexto(salida, datos.final);
      }
    });
    cielo.appendChild(b);
  }

  empezar.addEventListener("click", () => {
    empezar.remove();
    mostrarTexto(salida, "Atrapa las estrellas y esquiva las nubes.");
    lanzar();
    reloj = setInterval(lanzar, 600);
  });

  pintar();
  cont.append(marcador, cielo, empezar, salida);
  return () => clearInterval(reloj);
};

// ---------- 10. Memorama con dibujos ----------
const marco = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;
const ICONOS = {
  luna: marco('<path d="M31 5a20 20 0 1 0 12 30A17 17 0 0 1 31 5Z" fill="#f2c968"/>'),
  estrella: marco('<path d="M24 4l6 13 14 2-10 10 2 15-12-7-12 7 2-15L4 19l14-2Z" fill="#ffd45e" stroke="#e0a83a" stroke-width="2" stroke-linejoin="round"/>'),
  peonia: marco('<g fill="#f48fb1"><circle cx="24" cy="12" r="10"/><circle cx="35" cy="21" r="10"/><circle cx="31" cy="34" r="10"/><circle cx="17" cy="34" r="10"/><circle cx="13" cy="21" r="10"/></g><circle cx="24" cy="24" r="11" fill="#fbc4d6"/><circle cx="24" cy="24" r="4" fill="#ffd36e"/>'),
  lluvia: marco('<path d="M13 27a9 9 0 0 1 1-18 12 12 0 0 1 22 2 8 8 0 0 1-1 16Z" fill="#b9c7ea"/><g stroke="#5f8fd0" stroke-width="3.5" stroke-linecap="round"><path d="M15 33l-3 8M26 33l-3 8M37 33l-3 8"/></g>'),
  libro: marco('<path d="M4 10q11-5 20 3 9-8 20-3v28q-11-4-20 3-9-7-20-3Z" fill="#fffaf1" stroke="#a8305c" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 13v28M10 18l9 2M10 25l9 2M38 18l-9 2M38 25l-9 2" stroke="#a8305c" stroke-width="2" fill="none"/>'),
  corazon: marco('<path d="M24 42C-6 22 8 2 24 15 40 2 54 22 24 42Z" fill="#e0527e"/>')
};

RENDERERS.memorama = function (cont, datos) {
  const cartas = datos.pares.flatMap((p) => [p, p]).sort(() => Math.random() - 0.5);
  const tablero = el("div", "memo iconos");
  const salida = el("p", "revelado", datos.intro);
  let volteada = null, bloqueado = false, aciertos = 0, espera;

  cartas.forEach((par) => {
    const b = crearBoton("", "memo-carta");
    b.setAttribute("aria-label", "Carta oculta");
    b.innerHTML = `<span class="dorso">✦</span><span class="cara">${ICONOS[par.icono]}</span>`;
    b.addEventListener("click", () => {
      if (bloqueado || b.classList.contains("up")) return;
      b.classList.add("up");
      b.setAttribute("aria-label", par.icono);
      if (!volteada) { volteada = { b, par }; return; }
      const primera = volteada;
      volteada = null;
      if (primera.par === par) {
        primera.b.classList.add("ok");
        b.classList.add("ok");
        aciertos++;
        mostrarTexto(salida, par.texto + (aciertos === datos.pares.length ? "\n\n" + datos.final : ""));
      } else {
        bloqueado = true;
        espera = setTimeout(() => {
          [primera.b, b].forEach((x) => { x.classList.remove("up"); x.setAttribute("aria-label", "Carta oculta"); });
          bloqueado = false;
        }, 850);
      }
    });
    tablero.appendChild(b);
  });

  cont.append(tablero, salida);
  return () => clearTimeout(espera);
};

// ---------- 11. Constelación en forma de corazón ----------
RENDERERS.constelacion = function (cont, datos) {
  const cielo = el("div", "cielo corazon");
  for (let i = 0; i < 45; i++) {
    const s = el("span", "chispa");
    s.style.cssText = `left:${azar(0, 100)}%;top:${azar(0, 100)}%;animation-delay:-${azar(0, 3)}s`;
    cielo.appendChild(s);
  }
  cielo.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline/></svg><span class="nombre-cielo">Mey</span>');
  const linea = cielo.querySelector("polyline");
  const salida = el("p", "revelado centrado-texto-chico", datos.intro);
  const unidos = [];
  const botones = datos.puntos.map(([x, y], i) => {
    const b = crearBoton("✦", "lucero");
    b.setAttribute("aria-label", "Estrella " + (i + 1));
    b.style.left = x + "%";
    b.style.top = y + "%";
    b.addEventListener("click", () => {
      if (i !== unidos.length) return;
      unidos.push(x + "," + y);
      b.classList.remove("sigue");
      b.classList.add("on");
      if (botones[i + 1]) {
        botones[i + 1].classList.add("sigue");
        mostrarTexto(salida, datos.versos[i]);
      } else {
        unidos.push(unidos[0]);
        cielo.classList.add("completa");
        mostrarTexto(salida, datos.final);
      }
      linea.setAttribute("points", unidos.join(" "));
    });
    cielo.appendChild(b);
    return b;
  });
  botones[0].classList.add("sigue");
  cont.append(cielo, salida);
};
