# Cuatro algoritmos aplicados al Perú

Trabajo individual de Carlos Alberto Calle Benites para Análisis de Algoritmos (SI3337), Universidad Nacional de Piura. Cada ejercicio incluye un enunciado, una resolución y su implementación en Java. Los casos utilizan datos simulados para reproducir los resultados.

## Ejercicios

| Ejercicio | Caso de estudio | Resultado esperado |
|---|---|---|
| [Árbol B+](PSEUDOCODIGO.md#1-árbol-b) | Recuperar actas de ayuda en Piura en el intervalo inclusivo [42, 68] | 42, 55, 60 y 68 |
| [PageRank](PSEUDOCODIGO.md#2-pagerank) | Estimar la visibilidad de una guía contra estafas navideñas | Guía > Inicio > Avisos |
| [Matrices encadenadas](PSEUDOCODIGO.md#3-matrices-encadenadas) | Reducir el costo de procesar matrices de lluvias en Piura | 2 500 multiplicaciones con (AB)C |
| [Skip List](PSEUDOCODIGO.md#4-skip-list) | Consultar un expediente de suplantación | Existe el 53 y el 52 está ausente |

## Ejecutar en Java

Requisito JDK 17 o posterior. Desde la raíz del repositorio, ejecuta:

```sh
java CuatroAlgoritmos.java
```

El programa imprime el recorrido y los resultados de los cuatro ejercicios. También comprueba el intervalo inclusivo del árbol B+, el orden final de PageRank, el mínimo de matrices y la presencia del expediente 53 y la ausencia del 52. El [código fuente](CuatroAlgoritmos.java) reúne los cuatro métodos en una clase y no requiere dependencias externas.

## Guía visual

### Árbol B+ y PageRank

El archivo ilustrado representa una raíz que dirige la consulta hacia las hojas. La red de páginas ilustra cómo varios enlaces aportan peso a la guía.

| Índice del árbol B+ | Enlaces de PageRank |
|---|---|
| ![Un índice indica cuál de tres archivadores contiene el documento buscado](imagenes/arbol-b.png) | ![Tres páginas enlazadas y una guía que recibe aportes de otras páginas](imagenes/pagerank.png) |

### Matrices encadenadas

Agrupar primero AB requiere 2 500 multiplicaciones escalares frente a 9 000 si se empieza por BC.

![Comparación visual de 2 500 y 9 000 multiplicaciones](imagenes/matrices.png)

### Skip List

Para encontrar 53, el recorrido pasa por 28 en el nivel 2 y por 47 en el nivel 1. En la base comprueba el sucesor de 47.

![Recorrido por niveles hasta verificar el expediente 53](imagenes/skip-list.png)

## Alcance de la implementación

El árbol B+ y la Skip List usan estructuras construidas para reproducir el recorrido. PageRank utiliza un grafo donde todas las páginas tienen salidas. El ejercicio de matrices calcula el costo mínimo teórico de una agrupación con multiplicación convencional. Para los detalles y los pasos manuales, consulta el [pseudocódigo](PSEUDOCODIGO.md).

Las dos ilustraciones conceptuales se generaron para la exposición. Las figuras de matrices y Skip List proceden de la presentación del trabajo. Las fotografías de esas figuras proceden de Wikimedia Commons y se ajustaron al encuadre de las láminas. Créditos del [pluviómetro de Michael L. Umbricht](https://commons.wikimedia.org/wiki/File:Weather_station_rain_gauge.JPG) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)) y de la [fotografía de Kristin Hardwick](https://commons.wikimedia.org/wiki/File:Woman_texting_on_a_smartphone.jpg) ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)).
