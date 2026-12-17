/* Renderiza el mismo recorrido que genera el motor de cada ejercicio. */
const Visualizador = (() => {
  const W = 760, H = 390;
  const muted = "#546877", edge = "#a6b9c1", dark = "#172634", paper = "#fbfaf5";
  const blue = "#075985", purple = "#6338a1", orange = "#975016", green = "#235b43";
  const rgba = (hex, opacity) => hex + Math.round(opacity * 255).toString(16).padStart(2, "0");
  const num = new Intl.NumberFormat("es-PE");
  const pct = peso => `${(100 * peso).toFixed(1).replace(".", ",")} %`;

  function texto(ctx, str, x, y, opts = {}) {
    const { size = 16, color = dark, align = "center", bold = true } = opts;
    ctx.fillStyle = color;
    ctx.font = `${bold ? 700 : 450} ${size}px "Segoe UI", sans-serif`;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillText(str, x, y);
  }

  function bloque(ctx, x, y, w, h, color, stroke, radio = 9) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radio);
    ctx.fillStyle = color;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
  }

  function flecha(ctx, puntos, color, ancho = 2) {
    const [x, y] = puntos.at(-1), [px, py] = puntos.at(-2);
    const ang = Math.atan2(y - py, x - px);
    ctx.beginPath();
    puntos.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b));
    ctx.strokeStyle = color;
    ctx.lineWidth = ancho;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 10 * Math.cos(ang - .48), y - 10 * Math.sin(ang - .48));
    ctx.lineTo(x - 10 * Math.cos(ang + .48), y - 10 * Math.sin(ang + .48));
    ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  }

  function arbol(d) {
    const desde = Number(d.get("desde")), hasta = Number(d.get("hasta"));
    const r = Algoritmos.rango(desde, hasta);
    const frames = [{ msg: `Busca la primera hoja donde podría aparecer ${desde}.`, hoja: r.inicio, claves: [] }];
    const claves = [];
    for (const p of r.pasos) {
      if (p.accion === "guardar") claves.push(p.clave);
      const msg = p.accion === "guardar" ? `H${p.hoja + 1}. La clave ${p.clave} está en el intervalo y se guarda.`
        : p.accion === "detener" ? `La clave ${p.clave} supera ${hasta}. El recorrido se detiene.`
        : `H${p.hoja + 1}. La clave ${p.clave} queda por debajo de ${desde}.`;
      frames.push({ msg, hoja: p.hoja, clave: p.clave, claves: [...claves], detener: p.accion === "detener" });
    }
    frames.push({ msg: r.encontrados.length ? `Resultado · ${r.encontrados.join(", ")}.` : "El intervalo no contiene actas.",
      hoja: r.visitadas.at(-1), claves: r.encontrados });
    return { frames, draw(ctx, f) {
      texto(ctx, `INTERVALO  [${desde}, ${hasta}]`, 42, 38, { align: "left", color: blue, size: 16 });
      bloque(ctx, 281, 75, 198, 57, "#173b53");
      texto(ctx, "Raíz     30  /  60", 380, 103, { color: "#fff", size: 19 });
      const x = [43, 289, 535];
      x.forEach((left, i) => {
        const center = left + 91, color = i === r.inicio ? blue : edge;
        flecha(ctx, [[380, 132], [380, 155], [center, 155], [center, 201]].filter((p,j,a)=>!j||p[0]!==a[j-1][0]||p[1]!==a[j-1][1]), color, i === r.inicio ? 3 : 2);
        bloque(ctx, left, 206, 182, 96, i === f.hoja ? "#dceefa" : "#eaf0f2", i === f.hoja ? blue : "#cfdbe1");
        texto(ctx, `Hoja H${i + 1}`, center, 227, { size: 15, color: blue });
        Algoritmos.hojas[i].forEach((n, j) => {
          const sx = left + 10 + j * 55, seleccionado = f.claves.includes(n);
          bloque(ctx, sx, 247, 50, 39, seleccionado ? blue : f.clave === n && f.detener ? "#fbded1" : "#fff",
            f.clave === n ? (f.detener ? "#ae411b" : blue) : null);
          texto(ctx, n, sx + 25, 267, { size: 17, color: seleccionado ? "#fff" : dark });
        });
        if (i < 2) flecha(ctx, [[left + 184, 253], [x[i+1] - 4, 253]], f.hoja > i && i >= r.inicio ? blue : edge, 2.2);
      });
      texto(ctx, f.claves.length ? `Actas guardadas   ${f.claves.join(" · ")}` : "Las hojas están enlazadas en orden", 380, 343, { color: blue, size: 18 });
    } };
  }

  function grafo(d) {
    const letras = ["A", "B", "C"], nombres = ["Inicio", "Avisos", "Guía"];
    const enlaces = letras.map(letra => {
      const campo = d.get(letra).trim().toUpperCase();
      const destinos = campo ? campo.split(",").map(s => s.trim()) : [];
      if (destinos.some(x => !letras.includes(x))) throw new Error("Usa A, B y C separados por comas.");
      return [...new Set(destinos)].map(x => letras.indexOf(x));
    });
    const r = Algoritmos.pageRank(enlaces, Number(d.get("factor")), Number(d.get("rondas")));
    const frames = r.historial.map(h => ({
      ...h, msg: h.ronda === 0 ? "Ronda inicial · Las tres páginas empiezan con el mismo peso."
        : `Ronda ${h.ronda} · ${nombres.map((n,i)=>`${n} ${pct(h.pesos[i])}`).join(" · ")}.`
    }));
    const final = frames.at(-1);
    final.msg += r.convergio ? " El reparto convergió." : " Se alcanzó el límite de rondas.";
    const puntos = [[171, 237], [382, 104], [598, 237]];
    return { frames, draw(ctx, f, anim) {
      const radios = f.pesos.map(p => 31 + 66 * Math.sqrt(p));
      const conexiones = [];
      texto(ctx, `RONDA ${f.ronda} DE ${final.ronda}`, 42, 34, { align: "left", color: purple, size: 16 });
      enlaces.forEach((destinos, i) => destinos.forEach(j => {
        const [x, y] = puntos[i], [sx, sy] = puntos[j];
        if (i === j) {
          ctx.beginPath();
          ctx.arc(x + radios[i] * .53, y - radios[i] * .61, 26, 3.3, 9, false);
          ctx.strokeStyle = "#9e83bf";
          ctx.lineWidth = 2;
          ctx.stroke();
          return;
        }
        const dist = Math.hypot(sx - x, sy - y), dx = (sx - x) / dist, dy = (sy - y) / dist;
        const offset = enlaces[j].includes(i) ? 14 : 0;
        const desde = [x + dx * (radios[i] + 4) - dy * offset, y + dy * (radios[i] + 4) + dx * offset];
        const hasta = [sx - dx * (radios[j] + 6) - dy * offset, sy - dy * (radios[j] + 6) + dx * offset];
        flecha(ctx, [desde, hasta], "#9e83bf", 2.6);
        conexiones.push({ desde, hasta });
      }));
      if (anim !== null && f.ronda > 0) {
        for (const { desde, hasta } of conexiones) {
          const avance = anim;
          ctx.beginPath();
          ctx.arc(desde[0] + (hasta[0] - desde[0]) * avance, desde[1] + (hasta[1] - desde[1]) * avance, 6, 0, Math.PI * 2);
          ctx.fillStyle = "#d78b21";
          ctx.fill();
        }
      }
      const mayor = Math.max(...f.pesos);
      puntos.forEach(([x, y], i) => {
        const radio = radios[i];
        const grad = ctx.createRadialGradient(x - radio * .3, y - radio * .35, 0, x, y, radio);
        const lider = f.ronda > 0 && f.pesos[i] >= mayor - 1e-9;
        grad.addColorStop(0, lider ? "#8859c9" : "#6c668f");
        grad.addColorStop(1, lider ? "#4e2a77" : "#403a5b");
        ctx.beginPath(); ctx.arc(x, y, radio, 0, Math.PI * 2); ctx.fillStyle = grad; ctx.fill();
        texto(ctx, letras[i], x, y - 14, { color: "#f0e7ff", size: 14 });
        texto(ctx, pct(f.pesos[i]), x, y + 12, { color: "#fff", size: 20 });
        texto(ctx, nombres[i], x, y + radio + 22, { color: purple, size: 17 });
      });
      texto(ctx, "El tamaño de cada nodo representa su peso en la ronda", 380, 366, { size: 15, color: muted });
    } };
  }

  function matrices(d) {
    const dims = d.get("dimensiones").trim().split(/\s*,\s*|\s+/).map(Number);
    const r = Algoritmos.matrices(dims);
    const n = dims.length - 1;
    const frames = [{ msg: `Las dimensiones definen ${n} matrices. Buscamos el costo mínimo para multiplicarlas.`, etapa: -1 }];
    r.candidatos.forEach((c, i) => frames.push({
      etapa: i, msg: `Corte después de ${r.nombre(c.k)}. Con los dos subtramos óptimos, el costo total es ${num.format(c.costo)}.`
    }));
    frames.push({ etapa: r.candidatos.length, msg: `Mínimo · ${num.format(r.minimo)} multiplicaciones con ${r.agrupacion}.` });
    const max = Math.max(...r.candidatos.map(c => c.costo));
    return { frames, draw(ctx, f) {
      const gap = 7, w = Math.min(126, (680 - gap * (n - 1)) / n);
      const start = (W - n * w - (n - 1) * gap) / 2;
      for (let i = 0; i < n; i++) {
        const x = start + i * (w + gap), grupo = f.etapa >= 0 && f.etapa < r.candidatos.length;
        bloque(ctx, x, 39, w, 71, grupo && i <= r.candidatos[f.etapa].k ? "#f4d9b2" : "#f8edde", "#dabb90");
        texto(ctx, r.nombre(i), x + w / 2, 61, { color: orange, size: 17 });
        texto(ctx, `${dims[i]}×${dims[i+1]}`, x + w / 2, 88, { size: n > 7 ? 11 : 14 });
      }
      texto(ctx, "Costo según el corte de la cadena completa", 42, 145, { align: "left", color: orange, size: 16 });
      const dy = Math.min(77, 201 / r.candidatos.length);
      r.candidatos.forEach(({ k, costo }, i) => {
        const y = 174 + i * dy, ganador = f.etapa >= r.candidatos.length && costo === r.minimo;
        texto(ctx, `Tras ${r.nombre(k)}`, 42, y + dy / 2, { align: "left", size: 14 });
        const activo = i === f.etapa || ganador;
        bloque(ctx, 112, y + 4, 475 * costo / max, Math.max(12, dy - 9),
          activo ? orange : i <= f.etapa ? "#ddb789" : "#ebdfd0", null, 5);
        if (i <= f.etapa) texto(ctx, num.format(costo), 604, y + dy / 2, { align: "left", color: activo ? orange : dark, size: 15 });
      });
    } };
  }

  function skip(d) {
    const objetivo = Number(d.get("objetivo"));
    const r = Algoritmos.buscar(objetivo);
    const frames = [{ nivel: 2, actual: null, msg: `Busca ${objetivo}. Empieza en el nodo Inicio del nivel 2.` }];
    for (const p of r.pasos) {
      const msg = p.accion === "avanzar" ? `N${p.nivel} · Avanza a ${p.actual}, que todavía es menor que ${objetivo}.`
        : `Baja de N${p.nivel} a N${p.nivel - 1} desde ${p.actual ?? "Inicio"}.`;
      frames.push({ ...p, nivel: p.accion === "bajar" ? p.nivel - 1 : p.nivel, msg });
    }
    frames.push({ nivel: 0, actual: r.actual, candidato: r.candidato, msg: r.encontrado
      ? `El sucesor es ${r.candidato}. El expediente existe.`
      : `El sucesor ${r.candidato ?? "no existe"}${r.candidato === null ? "." : " es distinto de " + objetivo + "."} El expediente está ausente.` });
    const posicion = n => n === null ? 99 : 179 + Algoritmos.niveles[0].indexOf(n) * 72;
    return { frames, draw(ctx, f) {
      texto(ctx, `EXPEDIENTE ${objetivo}`, 42, 37, { align: "left", color: green, size: 16 });
      for (const nivel of [2, 1, 0]) {
        const y = 114 + (2 - nivel) * 96, fila = [null, ...Algoritmos.niveles[nivel]];
        bloque(ctx, 24, y - 36, 711, 72, nivel === f.nivel ? "#e3f1e8" : "#f1f4ed");
        texto(ctx, `N${nivel}`, 48, y, { size: 16, color: green });
        fila.forEach((clave, i) => {
          const x = posicion(clave), color = nivel === f.nivel && clave === f.actual;
          if (i) flecha(ctx, [[posicion(fila[i-1]) + 26, y], [x - 26, y]],
            color && f.accion === "avanzar" ? green : "#9aafa5", color ? 3.2 : 1.8);
          if (nivel > 0) {
            const baja = f.accion === "bajar" && nivel === f.nivel + 1 && clave === f.actual;
            flecha(ctx, [[x, y + 20], [x, y + 75]], baja ? green : "#c5d6cd", baja ? 3 : 1.1);
          }
          const candidato = nivel === 0 && clave !== null && clave === f.candidato;
          bloque(ctx, x - 24, y - 19, 48, 38, color ? green : candidato ? "#ffedbc" : "#fff", candidato ? "#a46f17" : "#bfd5ca");
          texto(ctx, clave ?? "Inicio", x, y, { size: clave === null ? 12 : 17, color: color ? "#fff" : dark });
        });
      }
      texto(ctx, "La fila N0 contiene todos los códigos", 380, 361, { color: green, size: 16 });
    } };
  }

  const modelos = { arbol, pagerank: grafo, matrices, skip };

  function montaje(contenedor, id) {
    contenedor.innerHTML = `<div class="scene-canvas"><canvas role="img" aria-label="Visualización por pasos del algoritmo" width="${W}" height="${H}"></canvas></div>
      <div class="scene-caption"><p aria-live="polite"></p><span class="step-count"></span></div>
      <div class="scene-actions">
        <button type="button" data-control="play">Reproducir</button>
        <button type="button" data-control="back">Atrás</button>
        <button type="button" data-control="next">Siguiente</button>
        <button type="button" data-control="restart">Reiniciar</button>
        <label>Velocidad <select><option value="1800">Lenta</option><option value="1050" selected>Normal</option><option value="540">Rápida</option></select></label>
      </div>`;
    const canvas = contenedor.querySelector("canvas"), ctx = canvas.getContext("2d");
    const caption = contenedor.querySelector(".scene-caption p"), count = contenedor.querySelector(".step-count");
    const buttons = Object.fromEntries([...contenedor.querySelectorAll("button")].map(b => [b.dataset.control, b]));
    const speed = contenedor.querySelector("select");
    let modelo, indice = 0, timer = 0, raf = 0, inicio = 0;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * ratio; canvas.height = H * ratio;
    ctx.scale(ratio, ratio);
    function dibujar(progreso = null) {
      ctx.fillStyle = paper; ctx.fillRect(0, 0, W, H);
      if (modelo) modelo.draw(ctx, modelo.frames[indice], progreso);
    }
    function avanzar(t) {
      if (!timer || id !== "pagerank") return;
      dibujar(Math.min(1, (t - inicio) / Number(speed.value)));
      raf = requestAnimationFrame(avanzar);
    }
    function mostrarPaso() {
      cancelAnimationFrame(raf);
      dibujar();
      if (!modelo) return;
      caption.textContent = modelo.frames[indice].msg;
      count.textContent = `${indice + 1} / ${modelo.frames.length}`;
      buttons.back.disabled = indice === 0;
      buttons.next.disabled = indice >= modelo.frames.length - 1;
      if (timer && id === "pagerank") {
        inicio = performance.now();
        raf = requestAnimationFrame(avanzar);
      }
    }
    function pausar() {
      clearInterval(timer); timer = 0;
      cancelAnimationFrame(raf);
      buttons.play.textContent = "Reproducir";
      dibujar();
    }
    function reproducir() {
      if (!modelo) return;
      if (timer) { pausar(); return; }
      if (indice === modelo.frames.length - 1) indice = 0;
      buttons.play.textContent = "Pausar";
      timer = setInterval(() => {
        indice++;
        if (indice >= modelo.frames.length - 1) pausar();
        mostrarPaso();
      }, Number(speed.value));
      mostrarPaso();
    }
    buttons.play.addEventListener("click", reproducir);
    buttons.back.addEventListener("click", () => { pausar(); indice--; mostrarPaso(); });
    buttons.next.addEventListener("click", () => { pausar(); indice++; mostrarPaso(); });
    buttons.restart.addEventListener("click", () => { pausar(); indice = 0; mostrarPaso(); });
    speed.addEventListener("change", () => { if (timer) { pausar(); reproducir(); } });
    return {
      pausar,
      cargar(datos) {
        pausar(); indice = 0;
        try {
          modelo = modelos[id](datos);
          buttons.play.disabled = buttons.restart.disabled = false;
          mostrarPaso();
        } catch (error) {
          modelo = null; dibujar();
          caption.textContent = error.message; count.textContent = "";
          Object.values(buttons).forEach(b => { b.disabled = true; });
        }
      }
    };
  }
  return { montaje };
})();
