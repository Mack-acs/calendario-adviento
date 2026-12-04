// Plantilla "rasca y descubre": una capa rosa que se borra con el dedo o el mouse.
// Se registra en RENDERERS (definido en main.js), por eso se carga después de main.js.

RENDERERS.rasca = function (contenedor, datos) {
  const ANCHO = 440;
  const ALTO = 220;

  const caja = document.createElement("div");
  caja.className = "rasca";

  const mensaje = document.createElement("p");
  mensaje.className = "rasca-mensaje";
  mensaje.textContent = datos.texto;

  const lienzo = document.createElement("canvas");
  lienzo.className = "rasca-capa";
  lienzo.width = ANCHO;
  lienzo.height = ALTO;
  const ctx = lienzo.getContext("2d");

  // Pintar la capa que se va a rascar
  ctx.fillStyle = "#e0527e";
  ctx.fillRect(0, 0, ANCHO, ALTO);
  ctx.fillStyle = "#f4b6c8";
  ctx.font = "600 28px Quicksand, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(datos.pista || "Rasca aquí", ANCHO / 2, ALTO / 2 + 10);

  let rascando = false;
  let revelado = false;

  // Convertir la posición del dedo (pantalla) a la del lienzo (440x220)
  function posicion(e) {
    const r = lienzo.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (ANCHO / r.width),
      y: (e.clientY - r.top) * (ALTO / r.height)
    };
  }

  // Borrar un círculo donde está el dedo
  function rascar(e) {
    if (!rascando || revelado) return;
    const { x, y } = posicion(e);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  // Qué fracción de la capa ya quedó transparente
  function fraccionLimpia() {
    const pixeles = ctx.getImageData(0, 0, ANCHO, ALTO).data;
    let limpios = 0;
    let total = 0;
    for (let i = 3; i < pixeles.length; i += 16) { // canal alfa de 1 de cada 4 píxeles
      total++;
      if (pixeles[i] === 0) limpios++;
    }
    return limpios / total;
  }

  function terminar() {
    rascando = false;
    if (!revelado && fraccionLimpia() > 0.5) {
      revelado = true;
      lienzo.classList.add("revelada");
    }
  }

  lienzo.addEventListener("pointerdown", (e) => {
    rascando = true;
    lienzo.setPointerCapture(e.pointerId);
    rascar(e);
  });
  lienzo.addEventListener("pointermove", rascar);
  lienzo.addEventListener("pointerup", terminar);
  lienzo.addEventListener("pointercancel", terminar);

  caja.appendChild(mensaje);
  caja.appendChild(lienzo);
  contenedor.appendChild(caja);
};