const engine = Algoritmos;
const format = new Intl.NumberFormat("es-PE");
const decimal = n => n.toFixed(6).replace(".", ",");
const paginas = ["Inicio", "Avisos", "Guía"];
const letras = ["A", "B", "C"];
const htmlPasos = pasos => `<ol class="steps">${pasos.map(p => `<li>${p}</li>`).join("")}</ol>`;
const tabla = (titulo, encabezados, filas) => `<div class="scroll"><table><caption>${titulo}</caption>
  <thead><tr>${encabezados.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead>
  <tbody>${filas.map(f => `<tr>${f.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const entero = (nombre, id, valor, limites = "", ayuda = "") =>
  `<label for="${id}">${nombre}${ayuda ? `<span class="help">${ayuda}</span>` : ""}<input name="${id}" id="${id}" type="number" value="${valor}" ${limites} required></label>`;
const resumen = (respuesta, detalle) => `<p class="answer">${respuesta}</p>${detalle}`;
const nombreNodo = nodo => nodo === null ? "Inicio" : nodo;
const configuracion = [
  {
    id: "arbol", tab: "Árbol B+", contexto: "Catacaos, Piura · Actas de ayuda", titulo: "Buscar actas por intervalo",
    intro: "Los separadores 30 y 60 del índice llevan a la primera hoja. Desde allí se recorren las hojas enlazadas hasta superar el límite superior.",
    java: "ArbolBMas.java", pseudo: "1-árbol-b",
    campos: entero("Límite inferior", "desde", 42) + entero("Límite superior", "hasta", 68),
    calcular(d) {
      const r = engine.rango(Number(d.get("desde")), Number(d.get("hasta")));
      const diagrama = engine.hojas.map((hoja, i) =>
        `<span class="${r.visitadas.includes(i) ? "active" : ""}">H${i + 1} [${hoja.join(", ")}]</span>`).join("<b aria-hidden=\"true\">→</b>");
      const textos = { guardar: "Se guarda", omitir: "Se omite por estar por debajo del límite", detener: "Supera el límite y termina la búsqueda" };
      const pasos = [`El límite inferior lleva a la hoja H${r.inicio + 1}.`,
        ...r.pasos.map(p => `H${p.hoja + 1}, clave ${p.clave}. ${textos[p.accion]}.`)];
      return resumen(r.encontrados.length ? `Actas encontradas · ${r.encontrados.join(", ")}` : "El intervalo no contiene actas.",
        `<div class="diagram" aria-label="Hojas en orden">${diagrama}</div>` + htmlPasos(pasos));
    }
  },
  {
    id: "pagerank", tab: "PageRank", contexto: "Portal simulado · Prevención de estafas", titulo: "Ordenar páginas según sus enlaces",
    intro: "Inicio (A), Avisos (B) y Guía (C) comienzan con el mismo peso. Cambia sus enlaces y observa cómo evoluciona la clasificación.",
    java: "PageRank.java", pseudo: "2-pagerank",
    campos: letras.map((letra, i) => `<label for="enlace-${letra}">Salidas de ${letra} · ${paginas[i]}
      <input id="enlace-${letra}" name="${letra}" value="${["B,C", "C", "A"][i]}" placeholder="Ej. A,C" maxlength="15">
      ${i === 0 ? '<span class="help">Usa A, B y C separados por comas. Vacío significa sin salidas.</span>' : ""}</label>`).join("") +
      entero("Factor de amortiguación", "factor", 0.85, 'min="0" max="0.999" step="any"') +
      entero("Límite de rondas", "rondas", 200, 'min="1" max="500"'),
    calcular(d) {
      const enlaces = letras.map(letra => {
        const cadena = d.get(letra).trim().toUpperCase();
        const destinos = cadena ? cadena.split(",").map(x => x.trim()) : [];
        if (destinos.some(x => !letras.includes(x))) throw new Error("Usa A, B y C separados por comas para los enlaces.");
        return [...new Set(destinos)].map(x => letras.indexOf(x));
      });
      const r = engine.pageRank(enlaces, Number(d.get("factor")), Number(d.get("rondas")));
      const ultima = r.historial.at(-1);
      const visible = ultima.ronda > 8 ? [...r.historial.slice(0, 5), ultima] : r.historial;
      const filas = visible.map(h => [h.ronda, ...h.pesos.map(decimal)]);
      const puestos = r.orden.map(x => `${paginas[x.pagina]} (${decimal(x.peso)})`).join(" · ");
      return resumen(puestos, tabla("Pesos por ronda", ["Ronda", ...paginas], filas) +
        `<p>${r.convergio ? "Convergió" : "Alcanzó el límite configurado"} en la ronda ${ultima.ronda}.</p>` +
        "<p>En cada ronda se reparte el peso de cada página entre sus destinos. El peso de las páginas sin salidas se distribuye entre las tres.</p>");
    }
  },
  {
    id: "matrices", tab: "Matrices", contexto: "Piura · Procesamiento de lluvias", titulo: "Calcular la agrupación más barata",
    intro: "Cambia las dimensiones de la cadena. El método compara los cortes posibles y encuentra cuántas multiplicaciones escalares requiere la mejor agrupación.",
    java: "MatricesEncadenadas.java", pseudo: "3-matrices-encadenadas",
    campos: '<label for="dimensiones">Dimensiones consecutivas<input id="dimensiones" name="dimensiones" value="10, 30, 5, 20" maxlength="80" required><span class="help">10, 30, 5, 20 representa A de 10 × 30, B de 30 × 5 y C de 5 × 20.</span></label>',
    calcular(d) {
      const tokens = d.get("dimensiones").trim().split(/\s*,\s*|\s+/);
      if (tokens.some(t => !/^\d+$/.test(t))) throw new Error("Separa las dimensiones con comas o espacios. Usa solo enteros positivos.");
      const valores = tokens.map(Number);
      const r = engine.matrices(valores);
      const diagram = valores.slice(0, -1).map((d, i) => `<span>${r.nombre(i)} · ${format.format(d)} × ${format.format(valores[i + 1])}</span>`).join("");
      const costos = r.candidatos.map(c => [r.nombre(c.k), format.format(c.costo)]);
      return resumen(`${r.agrupacion} · ${format.format(r.minimo)} multiplicaciones`,
        `<div class="diagram">${diagram}</div>` + tabla("Cortes del producto completo", ["Corte después de", "Costo con los subtramos óptimos"], costos));
    }
  },
  {
    id: "skip", tab: "Skip List", contexto: "Cooperativa simulada · Expedientes", titulo: "Consultar un expediente por código",
    intro: "La lista empieza por arriba y usa atajos entre códigos ordenados. Prueba con 53 y 52 para comparar una coincidencia con una clave ausente.",
    java: "SkipList.java", pseudo: "4-skip-list",
    campos: entero("Código del expediente", "objetivo", 53),
    calcular(d) {
      const o = Number(d.get("objetivo"));
      const r = engine.buscar(o);
      const filas = [...engine.niveles].reverse().map((fila, i) =>
        [`N${2 - i}`, fila.map(n => n === o ? `<strong>${n}</strong>` : n).join(" · ")]);
      const pasos = r.pasos.map(p => p.accion === "avanzar"
        ? `N${p.nivel}. Avanza de ${nombreNodo(p.anterior)} a ${p.actual}.`
        : `N${p.nivel}. Baja desde ${nombreNodo(p.actual)}. ${p.siguiente === null ? "No quedan más claves en este nivel" : `La siguiente clave, ${p.siguiente}, es mayor o igual a ${o}`}.`);
      pasos.push(r.candidato === null ? "En la base no hay sucesor." :
        `En la base, el sucesor de ${nombreNodo(r.actual)} es ${r.candidato}. ${r.encontrado ? "Coincide con la búsqueda" : "La clave buscada está ausente"}.`);
      return resumen(r.encontrado ? `El expediente ${o} existe.` : `El expediente ${o} está ausente.`,
        tabla("Códigos por nivel", ["Nivel", "Códigos"], filas) + htmlPasos(pasos));
    }
  }
];

const opciones = letras.map((l, i) => `<option value="${l}">${paginas[i]}</option>`).join("");
const controlesEnlaces = `<div class="presets" aria-label="Casos de PageRank">
   <button type="button" data-preset="portal">Portal de la exposición</button>
   <button type="button" data-preset="sin-guia">Nadie enlaza a la Guía</button>
  </div>
  <div class="enlaces"><div><label>Desde<select name="origen">${opciones}</select></label></div>
  <div><label>Hacia<select name="destino">${opciones}</select></label></div>
  <button type="button" data-enlazar>Agregar enlace</button></div>`;
const simuladores = new Map();
const nav = document.querySelector("#navegacion");
const paneles = document.querySelector("#ejercicios");
nav.innerHTML = configuracion.map((c, i) => `<button type="button" data-tab="${c.id}" aria-controls="${c.id}" aria-pressed="${i === 0}">${c.tab}</button>`).join("");
paneles.innerHTML = configuracion.map((c, i) => `<section class="exercise" id="${c.id}" data-id="${c.id}" aria-labelledby="titulo-${c.id}" ${i ? "hidden" : ""}>
  <header><p class="eyebrow">${c.contexto}</p><h2 id="titulo-${c.id}">${c.titulo}</h2><p>${c.intro}</p></header>
  <div class="columns">
    <div class="visual" aria-label="Simulación"></div>
    <form class="panel"><h3>Datos del ejercicio</h3>${c.campos}${c.id === "pagerank" ? controlesEnlaces : ""}
      <div class="actions"><button type="submit">Ejecutar</button><button type="reset">Restablecer</button></div>
      <p class="links"><a href="https://github.com/CarlosDev20/cuatro-algoritmos-java/blob/main/PSEUDOCODIGO.md#${c.pseudo}">Pseudocódigo</a> · <a href="https://github.com/CarlosDev20/cuatro-algoritmos-java/blob/main/${c.java}">Código Java ↗</a></p>
    </form>
  </div>
  <details class="panel result"><summary>Ver resultado y explicación</summary><div class="salida" aria-live="polite"></div></details>
</section>`).join("");

function mostrar(id) {
  nav.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === id)));
  paneles.querySelectorAll(".exercise").forEach(s => { s.hidden = s.id !== id; if (s.hidden) simuladores.get(s.id)?.pausar(); });
}
nav.addEventListener("click", e => {
  const b = e.target.closest("button[data-tab]");
  if (b) mostrar(b.dataset.tab);
});
for (const c of configuracion) {
  const sec = document.getElementById(c.id);
  const form = sec.querySelector("form");
  const salida = sec.querySelector(".salida");
  const visor = Visualizador.montaje(sec.querySelector(".visual"), c.id);
  simuladores.set(c.id, visor);
  const ejecutar = () => {
    const datos = new FormData(form);
    visor.cargar(datos);
    try { salida.innerHTML = c.calcular(datos); }
    catch (error) {
      const aviso = document.createElement("p");
      aviso.className = "error";
      aviso.textContent = error.message;
      salida.replaceChildren(aviso);
    }
  };
  if (c.id === "pagerank") {
    const presets = { portal: ["B,C", "C", "A"], "sin-guia": ["B", "A", "A"] };
    form.addEventListener("click", e => {
      const preset = e.target.closest("[data-preset]");
      if (preset) {
        letras.forEach((l, i) => { form.elements.namedItem(l).value = presets[preset.dataset.preset][i]; });
        ejecutar();
      } else if (e.target.closest("[data-enlazar]")) {
        const origen = form.elements.namedItem("origen").value;
        const destino = form.elements.namedItem("destino").value;
        const input = form.elements.namedItem(origen);
        const previos = input.value.split(",").map(s => s.trim().toUpperCase()).filter(Boolean);
        input.value = [...new Set([...previos, destino])].join(",");
        ejecutar();
      }
    });
  }
  form.addEventListener("submit", e => { e.preventDefault(); ejecutar(); });
  form.addEventListener("reset", () => setTimeout(ejecutar, 0));
  ejecutar();
}
