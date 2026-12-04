// ---------- Configuración ----------
const ANIO = 2026;
const CLAVE_GUARDADO = "adviento-abiertas";
const ETIQUETA_FINAL = "Hecho por Zaira ♥";
// Para probar días futuros: index.html?prueba=mey-prueba&dia=10 (sin esta clave, el calendario usa solo la fecha real)
const CLAVE_PRUEBA = "mey-prueba";
const params = new URLSearchParams(location.search);

// Orden en que aparecen las casillas (desordenadas a propósito) y su forma
const ORDEN = [1, 7, 15, 25, 22, 10, 4, 9, 20, 18, 2, 13, 11, 5, 16, 23, 3, 6, 8, 12, 14, 17, 19, 21, 24];
const FORMAS = { 1: "ancha", 9: "ancha", 13: "alta", 22: "alta", 25: "grande" };

// ---------- Qué día es "hoy" para el calendario ----------
function diaActual() {
  // Modo prueba: solo funciona si la URL trae la clave secreta
  const forzado = params.get("prueba") === CLAVE_PRUEBA ? parseInt(params.get("dia"), 10) : NaN;
  if (!isNaN(forzado)) return forzado;

  const hoy = new Date();
  if (hoy.getFullYear() > ANIO) return 99; // ya pasó la Navidad: todo abierto
  if (hoy.getFullYear() < ANIO) return 0;  // aún no empieza
  if (hoy.getMonth() < 11) return 0;       // antes de diciembre (enero = 0)
  return hoy.getDate();
}

// ---------- Guardar qué casillas ya abrió ----------
function leerAbiertas() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_GUARDADO)) || [];
  } catch {
    return [];
  }
}

function guardarAbierta(n) {
  const abiertas = leerAbiertas();
  if (abiertas.includes(n)) return;
  abiertas.push(n);
  try {
    localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(abiertas));
  } catch {
    // Si el navegador no deja guardar, el calendario sigue funcionando
  }
}

// ---------- Plantillas de regalos ----------
// Cada plantilla recibe (contenedor, datos) y puede devolver una función de limpieza.
const RENDERERS = {
  carta(contenedor, datos) {
    const p = document.createElement("p");
    p.className = "carta";
    contenedor.appendChild(p);

    let i = 0;
    const reloj = setInterval(() => {
      i++;
      p.textContent = datos.texto.slice(0, i);
      if (i >= datos.texto.length) clearInterval(reloj);
    }, 35);

    return () => clearInterval(reloj);
  },

  pendiente(contenedor) {
    contenedor.innerHTML = "<p>Este regalo todavía se está preparando.</p>";
  }
};

// ---------- Elementos de la página ----------
const calendario = document.getElementById("calendario");
const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modal-titulo");
const modalContenido = document.getElementById("modal-contenido");
let limpiar = null;

// ---------- Dibujar el mosaico de regalos ----------
function dibujar() {
  calendario.innerHTML = "";
  const hoy = diaActual();
  const abiertas = leerAbiertas();

  ORDEN.forEach((n) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "casilla";
    boton.dataset.dia = n;
    if (FORMAS[n]) boton.dataset.forma = FORMAS[n];
    boton.setAttribute("aria-label", "Regalo del día " + n);

    if (n === 25) {
      boton.innerHTML = '<span class="sobre">El gran día</span>';
    }
    boton.insertAdjacentHTML("beforeend", '<span class="num">' + n + '</span><span class="lazo"></span>');
    if (n === 25) {
      boton.insertAdjacentHTML("beforeend", '<span class="etiqueta">' + ETIQUETA_FINAL + "</span>");
    }

    if (n > hoy) {
      boton.classList.add("bloqueada");
      boton.disabled = true;
    } else if (abiertas.includes(n)) {
      boton.classList.add("abierta");
    } else {
      boton.classList.add("lista");
    }

    boton.addEventListener("click", () => abrir(n, boton));
    calendario.appendChild(boton);
  });
}

// ---------- Rasgar el papel para descubrir la casilla ----------
let abriendo = false;

function abrir(n, boton) {
  if (n > diaActual() || abriendo) return;
  // Los regalos que ya abrió se vuelven a abrir directo, sin rasgar el papel otra vez
  if (leerAbiertas().includes(n)) {
    mostrar(n);
    return;
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    mostrar(n);
    return;
  }
  abriendo = true;

  // El papel toma el color y el dibujo de la casilla tocada
  const estilo = getComputedStyle(boton);
  const nombres = Object.keys(ICONOS);
  const escena = document.createElement("div");
  escena.className = "escena";
  escena.innerHTML =
    '<div class="sorpresa"><div class="premio">' + ICONOS[nombres[n % nombres.length]] +
    "<p></p></div>" +
    ["arriba", "abajo"].map((m) => '<div class="envoltura ' + m + '"><span>' + n + "</span></div>").join("") +
    "</div>";
  escena.querySelector("p").textContent = CONTENIDO[n].titulo;
  escena.querySelectorAll(".envoltura").forEach((papel) => {
    papel.style.backgroundColor = estilo.backgroundColor;
    papel.style.backgroundImage = estilo.backgroundImage;
    papel.style.backgroundSize = estilo.backgroundSize;
  });
  document.body.appendChild(escena);

  setTimeout(() => escena.classList.add("rasgando"), 600);
  setTimeout(() => {
    escena.remove();
    abriendo = false;
    mostrar(n);
  }, 2300);
}

function mostrar(n) {
  const item = CONTENIDO[n];
  modalTitulo.textContent = item.titulo;
  modalContenido.innerHTML = "";

  const render = RENDERERS[item.tipo] || RENDERERS.pendiente;
  limpiar = render(modalContenido, item.datos || {}) || null;

  modal.classList.remove("oculto");
  guardarAbierta(n);
  dibujar();
}

function cerrar() {
  if (limpiar) limpiar();
  limpiar = null;
  modal.classList.add("oculto");
  modal.querySelectorAll(".cae").forEach((x) => x.remove());
}

document.getElementById("cerrar").addEventListener("click", cerrar);
modal.addEventListener("click", (e) => { if (e.target === modal) cerrar(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrar(); });

// ---------- Nieve de fondo ----------
function nevar() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 40; i++) {
    const copo = document.createElement("span");
    const t = 3 + Math.random() * 5;
    copo.className = "copo";
    copo.style.cssText =
      "left:" + Math.random() * 100 + "%;width:" + t + "px;height:" + t + "px;" +
      "animation-duration:" + (8 + Math.random() * 10) + "s;" +
      "animation-delay:-" + Math.random() * 15 + "s;" +
      "--deriva:" + (Math.random() * 80 - 40) + "px";
    document.body.appendChild(copo);
  }
}

nevar();
document.addEventListener("DOMContentLoaded", dibujar);