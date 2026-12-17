# Cuatro algoritmos aplicados al Perú

Trabajo individual de Carlos Alberto Calle Benites para Análisis de Algoritmos (SI3337), Universidad Nacional de Piura. Cada ejercicio incluye un enunciado, una resolución y su implementación en Java. Los casos utilizan datos simulados para reproducir los resultados.

## Probar en el navegador

Abre la [página interactiva](https://carlosdev20.github.io/cuatro-algoritmos-java/) para probar los cuatro ejercicios con sus datos de ejemplo. Puedes cambiar las entradas y reproducir, pausar o recorrer paso a paso la búsqueda y el cálculo. En PageRank puedes agregar enlaces y observar los cambios de peso por ronda. La página usa HTML, CSS y JavaScript. También puedes descargar el repositorio y abrir `index.html` en tu navegador.

## Ejercicios

| Ejercicio | Archivo Java | Caso de estudio | Resultado esperado |
|---|---|---|---|
| [Árbol B+](PSEUDOCODIGO.md#1-árbol-b) | [`ArbolBMas.java`](ArbolBMas.java) | Recuperar actas de ayuda en Piura en el intervalo inclusivo [42, 68] | 42, 55, 60 y 68 |
| [PageRank](PSEUDOCODIGO.md#2-pagerank) | [`PageRank.java`](PageRank.java) | Estimar la visibilidad de una guía contra estafas navideñas | Guía > Inicio > Avisos |
| [Matrices encadenadas](PSEUDOCODIGO.md#3-matrices-encadenadas) | [`MatricesEncadenadas.java`](MatricesEncadenadas.java) | Reducir el costo de procesar matrices de lluvias en Piura | 2 500 multiplicaciones con (AB)C |
| [Skip List](PSEUDOCODIGO.md#4-skip-list) | [`SkipList.java`](SkipList.java) | Consultar un expediente de suplantación | Existe el 53 y el 52 está ausente |

## Instalación y ejecución en tu computadora

### 1. Instala Java

Los ejercicios requieren el **JDK 17 o posterior**. En Windows puedes instalar el JDK 17 desde PowerShell con este comando:

```powershell
winget install --id Microsoft.OpenJDK.17 -e
```

Si tu equipo no tiene `winget`, usa el instalador para Windows. En macOS o Linux, elige el paquete que corresponda a tu sistema. [Instalación oficial de Microsoft Build of OpenJDK](https://learn.microsoft.com/java/openjdk/install)

Al terminar, abre una terminal nueva y comprueba que ambos comandos muestran una versión 17 o posterior.

```sh
java -version
javac -version
```

### 2. Descarga los ejercicios

En GitHub, pulsa **Code → Download ZIP**, extrae el ZIP y abre una terminal en la carpeta que contiene los cuatro archivos `.java`. En Windows puedes abrir la carpeta en el Explorador, hacer clic en la barra de direcciones, escribir `powershell` y pulsar Enter.

Si ya tienes Git instalado, también puedes descargar el repositorio desde la terminal.

```sh
git clone https://github.com/CarlosDev20/cuatro-algoritmos-java.git
cd cuatro-algoritmos-java
```

### 3. Ejecuta el ejercicio que quieras

Desde esa carpeta, usa uno de estos comandos. Cada archivo tiene su propio `main` e incluye los datos del ejercicio.

```sh
java ArbolBMas.java
java PageRank.java
java MatricesEncadenadas.java
java SkipList.java
```

Puedes ejecutar los archivos directamente con el JDK. Si quieres practicar la compilación explícita, prueba con el árbol B+.

```sh
javac -encoding UTF-8 ArbolBMas.java
java ArbolBMas
```

Si PowerShell indica que `java` no se reconoce, abre una terminal nueva y repite `java -version`. Si indica que no encuentra el archivo, comprueba que estás en la carpeta que contiene los `.java`.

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
