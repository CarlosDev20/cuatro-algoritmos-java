# Pseudocódigo y resolución

## 1. Árbol B+

El almacén simulado de ayuda en Catacaos, Piura, necesita recuperar las actas con código del 42 al 68, inclusive. El índice tiene separadores 30 y 60. Las hojas enlazadas contienen H1 [12, 18, 26], H2 [30, 42, 55] y H3 [60, 68, 79].

```text
FUNCIÓN rango(desde, hasta)
    hoja ← localizarHoja(desde)
    salida ← lista vacía
    MIENTRAS hoja existe
        PARA CADA id EN hoja.claves
            SI id > hasta
                DEVOLVER salida
            SI id ≥ desde
                agregar id a salida
        hoja ← hoja.siguiente
    DEVOLVER salida
```

Como 30 ≤ 42 < 60, se empieza en H2. Se guardan 42 y 55, se avanza a H3 y se agregan 60 y 68. La clave 79 supera el máximo y termina el recorrido.

## 2. PageRank

Un portal simulado enlaza Inicio con Avisos y Guía. Avisos enlaza a Guía y Guía vuelve a Inicio. Determina las puntuaciones iniciales de las rondas y qué página queda primera al estabilizarse el cálculo.

```text
r ← [1/3, 1/3, 1/3]
d ← 0,85
REPETIR hasta 200 rondas
    nuevo ← vector con tres valores iguales a (1 − d) / 3
    PARA CADA enlace i → j
        nuevo[j] ← nuevo[j] + d × r[i] / gradoDeSalida(i)
    cambio ← suma de |nuevo[i] − r[i]| para cada i
    r ← nuevo
    SI cambio < 10⁻¹⁰
        SALIR
DEVOLVER r
```

| Ronda | Inicio | Avisos | Guía |
|---|---:|---:|---:|
| 1 | 0,333333 | 0,191667 | 0,475000 |
| 2 | 0,453750 | 0,191667 | 0,354583 |
| 45 | 0,387790 | 0,214811 | 0,397400 |

Cada ronda usa los pesos anteriores para calcular todos los aportes. La Guía termina primera. Los pesos están redondeados a seis decimales.

## 3. Matrices encadenadas

En una simulación de procesamiento de lluvias, A contiene los registros de diez estaciones durante treinta días, B agrupa los días en cinco bloques y C aplica veinte combinaciones de pesos. Sus dimensiones respectivas son 10 × 30, 30 × 5 y 5 × 20. Determina la agrupación que requiere menos multiplicaciones escalares.

```text
p ← [10, 30, 5, 20]
n ← longitud(p) − 1
m ← matriz n × n inicializada en cero
PARA largo DESDE 2 HASTA n
    PARA i DESDE 0 HASTA n − largo
        j ← i + largo − 1
        m[i,j] ← infinito
        PARA k DESDE i HASTA j − 1
            unir ← p[i] × p[k+1] × p[j+1]
            costo ← m[i,k] + m[k+1,j] + unir
            m[i,j] ← mínimo(m[i,j], costo)
DEVOLVER m[0,n−1]
```

- (AB)C cuesta 10 × 30 × 5 + 10 × 5 × 20 = 2 500.
- A(BC) cuesta 30 × 5 × 20 + 10 × 30 × 20 = 9 000.

El mínimo es 2 500. El ahorro frente a A(BC) es de aproximadamente 72,22 %. La tabla conserva el costo mínimo de cada tramo. El código Java imprime los costos de los cortes que compara.

## 4. Skip List

La mesa de ayuda de una cooperativa de Piura debe confirmar si existe un expediente simulado de suplantación. La base contiene [6, 13, 21, 28, 34, 47, 53, 66]. El nivel 1 contiene [13, 28, 47, 66] y el nivel 2 [28, 66].

```text
FUNCIÓN buscar(objetivo)
    actual ← inicio
    PARA nivel DESDE 2 HASTA 0 EN DESCENSO
        MIENTRAS actual.sig[nivel] existe
                  Y actual.sig[nivel].id < objetivo
            actual ← actual.sig[nivel]
    candidato ← actual.sig[0]
    DEVOLVER candidato existe Y candidato.id = objetivo
```

La búsqueda avanza a 28 en el nivel 2, desciende y avanza a 47 en el nivel 1. En el nivel base, el sucesor de 47 es 53. Buscar 53 devuelve verdadero. Buscar 52 devuelve falso porque el mismo sucesor no coincide con la clave solicitada. Las alturas son fijas para que la demostración se pueda repetir.
