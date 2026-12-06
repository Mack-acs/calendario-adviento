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
