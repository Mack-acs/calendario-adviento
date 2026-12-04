// Las casillas 9, 11, 13, 15, 16, 18, 19, 21, 22, 23 y 25.
// Se carga al final porque usa RENDERERS (main.js) y crearBoton / mostrarTexto (regalos.js).

function el(tag, clase, texto) {
  const e = document.createElement(tag);
  if (clase) e.className = clase;
  if (texto !== undefined) e.textContent = texto;
  return e;
}

// ---------- 2. Jardín que florece ----------
RENDERERS.jardin = function (cont, datos) {
  // Un anillo de pétalos alrededor del centro (0,0); cada pétalo se abre con un pequeño retraso
  let orden = 0;
  const petalo = (giro, forma, color) =>
    `<g transform="rotate(${giro})"><path class="hoja-flor" style="animation-delay:${(0.5 + orden++ * 0.05).toFixed(2)}s" d="${forma}" fill="${color}"/></g>`;
  const anillo = (n, largo, ancho, color, desfase, punta) => {
    const forma = punta
      ? `M0 0C${ancho} ${-largo * 0.3} ${ancho * 0.6} ${-largo * 0.8} 0 ${-largo}C${-ancho * 0.6} ${-largo * 0.8} ${-ancho} ${-largo * 0.3} 0 0Z`
      : `M0 0C${ancho * 1.4} ${-largo * 0.3} ${ancho} ${-largo * 1.2} 0 ${-largo * 0.88}C${-ancho} ${-largo * 1.2} ${-ancho * 1.4} ${-largo * 0.3} 0 0Z`;
    return Array.from({ length: n }, (_, i) => petalo(desfase + (360 / n) * i, forma, color)).join("");
  };

  const FLORES = [
    () => anillo(8, 36, 17, "#f48fb1", 0) + anillo(7, 27, 14, "#f8aeca", 22) +
          anillo(6, 18, 10, "#fcd0df", 0) + '<circle r="5" fill="#ffd36e"/>',
    () => '<g transform="translate(0 18)">' +
          petalo(0, "M0 0C-22 -8 -20 -38 -12 -50C-4 -40 6 -20 0 0Z", "#d9486e") +
          petalo(0, "M0 0C22 -8 20 -38 12 -50C4 -40 -6 -20 0 0Z", "#d9486e") +
          petalo(0, "M0 0C-18 -10 -14 -40 0 -54C14 -40 18 -10 0 0Z", "#f06c8f") + "</g>",
    () => '<g transform="translate(0 10) scale(1 .7)">' + anillo(10, 40, 10, "#e9d5f7", 0, true) +
          anillo(8, 29, 9, "#f7ecff", 18, true) + anillo(6, 17, 6, "#fff", 0, true) +
          '<circle r="7" fill="#ffd36e"/></g>'
  ];

  const jardin = el("div", "cielo jardin");
  const salida = el("p", "revelado", datos.intro);

  datos.items.forEach((item, i) => {
    const b = crearBoton("", "maceta");
    const tallo = i === 2
      ? '<ellipse class="agua" cx="50" cy="132" rx="46" ry="11" fill="#5f8fb0"/><ellipse cx="50" cy="130" rx="30" ry="7" fill="#5e9c77"/>'
      : '<path class="tallo" pathLength="1" d="M50 150C46 120 54 95 50 62"/><path class="follaje" d="M50 125C30 122 22 105 20 92C38 98 48 108 50 125ZM50 112C68 108 76 94 80 82C62 86 52 96 50 112Z"/>';
    const y = i === 2 ? 112 : 55;
    b.innerHTML = `<svg viewBox="0 0 100 150" aria-hidden="true">${tallo}` +
      `<g transform="translate(50 ${y})"><circle class="brote" r="7"/><g class="flor">${(orden = 0, FLORES[i]())}</g></g></svg>` +
      `<span>${item.etiqueta}</span>`;
    b.addEventListener("click", () => {
      b.classList.remove("abierta-flor");
      void b.offsetWidth;
      b.classList.add("abierta-flor");
      mostrarTexto(salida, item.texto);
    });
    jardin.appendChild(b);
  });

  cont.append(jardin, salida);
};
