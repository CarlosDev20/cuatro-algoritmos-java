/* Las funciones devuelven el resultado junto con los datos de su recorrido. */
const Algoritmos = (() => {
  const hojas = [[12, 18, 26], [30, 42, 55], [60, 68, 79]];
  const niveles = [[6, 13, 21, 28, 34, 47, 53, 66], [13, 28, 47, 66], [28, 66]];

  function rango(desde, hasta) {
    if (!Number.isSafeInteger(desde) || !Number.isSafeInteger(hasta) || desde > hasta) {
      throw new Error("Escribe dos enteros y asegúrate de que el límite inferior no supere al superior.");
    }
    const inicio = desde < 30 ? 0 : desde < 60 ? 1 : 2;
    const encontrados = [], pasos = [], visitadas = [];
    for (let i = inicio; i < hojas.length; i++) {
      visitadas.push(i);
      for (const clave of hojas[i]) {
        if (clave > hasta) {
          pasos.push({ hoja: i, clave, accion: "detener" });
          return { inicio, encontrados, pasos, visitadas };
        }
        const incluir = clave >= desde;
        if (incluir) encontrados.push(clave);
        pasos.push({ hoja: i, clave, accion: incluir ? "guardar" : "omitir" });
      }
    }
    return { inicio, encontrados, pasos, visitadas };
  }

  function pageRank(enlaces, factor, maxRondas = 200) {
    if (!Number.isFinite(factor) || factor < 0 || factor >= 1) {
      throw new Error("El factor debe ser mayor o igual a 0 y menor que 1.");
    }
    if (!Number.isInteger(maxRondas) || maxRondas < 1 || maxRondas > 500) {
      throw new Error("Escribe entre 1 y 500 rondas.");
    }
    const n = enlaces.length;
    if (n !== 3 || enlaces.some(fila => fila.some(j => !Number.isInteger(j) || j < 0 || j >= n))) {
      throw new Error("Usa las páginas A, B y C como destinos.");
    }
    let pesos = Array(n).fill(1 / n);
    const historial = [{ ronda: 0, pesos }];
    let cambio = Infinity;
    for (let ronda = 1; ronda <= maxRondas; ronda++) {
      const sinSalida = pesos.reduce((acum, peso, i) => acum + (enlaces[i].length ? 0 : peso), 0);
      const nuevo = Array(n).fill((1 - factor + factor * sinSalida) / n);
      enlaces.forEach((destinos, i) => {
        for (const j of destinos) nuevo[j] += factor * pesos[i] / destinos.length;
      });
      cambio = nuevo.reduce((suma, peso, i) => suma + Math.abs(peso - pesos[i]), 0);
      pesos = nuevo;
      historial.push({ ronda, pesos, cambio });
      if (cambio < 1e-10) break;
    }
    const orden = pesos.map((peso, pagina) => ({ peso, pagina })).sort((a, b) => b.peso - a.peso);
    return { historial, orden, convergio: cambio < 1e-10 };
  }

  function matrices(dimensiones) {
    if (dimensiones.length < 3 || dimensiones.length > 11 ||
        dimensiones.some(d => !Number.isInteger(d) || d < 1 || d > 10000)) {
      throw new Error("Escribe de 3 a 11 dimensiones enteras positivas, cada una como máximo 10 000.");
    }
    const n = dimensiones.length - 1;
    const costos = Array.from({ length: n }, () => Array(n).fill(0));
    const cortes = Array.from({ length: n }, () => Array(n).fill(-1));
    const candidatos = [];
    for (let largo = 2; largo <= n; largo++) {
      for (let i = 0; i + largo <= n; i++) {
        const j = i + largo - 1;
        costos[i][j] = Infinity;
        for (let k = i; k < j; k++) {
          const unir = dimensiones[i] * dimensiones[k + 1] * dimensiones[j + 1];
          const costo = costos[i][k] + costos[k + 1][j] + unir;
          if (i === 0 && j === n - 1) candidatos.push({ k, costo });
          if (costo < costos[i][j]) {
            costos[i][j] = costo;
            cortes[i][j] = k;
          }
        }
      }
    }
    const nombre = i => String.fromCharCode(65 + i);
    function agrupar(i, j) {
      if (i === j) return nombre(i);
      const k = cortes[i][j];
      return "(" + agrupar(i, k) + " × " + agrupar(k + 1, j) + ")";
    }
    return { minimo: costos[0][n - 1], agrupacion: agrupar(0, n - 1), candidatos, nombre };
  }

  function buscar(objetivo) {
    if (!Number.isSafeInteger(objetivo)) throw new Error("Escribe un código entero.");
    let actual = null; // null representa el nodo Inicio.
    const pasos = [];
    for (let nivel = niveles.length - 1; nivel >= 0; nivel--) {
      const fila = niveles[nivel];
      let siguiente = actual === null ? 0 : fila.indexOf(actual) + 1;
      while (siguiente < fila.length && fila[siguiente] < objetivo) {
        const anterior = actual;
        actual = fila[siguiente++];
        pasos.push({ nivel, accion: "avanzar", anterior, actual });
      }
      if (nivel > 0) pasos.push({ nivel, accion: "bajar", actual, siguiente: fila[siguiente] ?? null });
    }
    const candidato = niveles[0][actual === null ? 0 : niveles[0].indexOf(actual) + 1] ?? null;
    return { encontrado: candidato === objetivo, actual, candidato, pasos };
  }
  return { rango, pageRank, matrices, buscar, hojas, niveles };
})();

if (typeof module !== "undefined") module.exports = Algoritmos;
