// ---------- Configuración ----------
const ANIO = 2026;
const CLAVE_GUARDADO = "adviento-abiertas";
const ETIQUETA_FINAL = "Hecho por Zaira ♥";
const params = new URLSearchParams(location.search);

// Orden en que aparecen las casillas (desordenadas a propósito) y su forma
const ORDEN = [1, 7, 15, 25, 22, 10, 4, 9, 20, 18, 2, 13, 11, 5, 16, 23, 3, 6, 8, 12, 14, 17, 19, 21, 24];
const FORMAS = { 1: "ancha", 9: "ancha", 13: "alta", 22: "alta", 25: "grande" };

// ---------- Qué día es "hoy" para el calendario ----------
function diaActual() {
  // Modo prueba: index.html?dia=10 simula que hoy es 10 de diciembre
  const forzado = parseInt(params.get("dia"), 10);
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

// ---------- Abrir el regalo: primero se desenvuelve, luego aparece el contenido ----------
function abrir(n, boton) {
  if (n > diaActual()) return;

  const yaAbierta = leerAbiertas().includes(n);
  const sinAnimacion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (yaAbierta || sinAnimacion) {
    mostrar(n);
    return;
  }
  boton.classList.add("abriendo");
  setTimeout(() => mostrar(n), 650);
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
}

document.getElementById("cerrar").addEventListener("click", cerrar);
modal.addEventListener("click", (e) => { if (e.target === modal) cerrar(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrar(); });

dibujar();