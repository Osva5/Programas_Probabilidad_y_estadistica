# Reporte - Simulación de Lanzamientos de Varios Dados

---

## Introducción

Aplicación web interactiva que simula el lanzamiento simultáneo de múltiples dados (hasta 10) durante una cantidad determinada de tiros (hasta 1000), analizando estadísticamente todos los resultados generados. El usuario especifica cuántos dados lanzar y cuántos tiros realizar, y el programa ejecuta la simulación mostrando una animación de los dados girando, los resultados visuales de hasta 3 dados, y una tabla detallada con frecuencias absolutas, frecuencias absolutas acumuladas, frecuencias relativas y frecuencias relativas acumuladas, organizadas por cada dado y cada cara.

Incluye una funcionalidad adicional para exportar los resultados a un archivo de Excel (.xlsx) mediante la librería SheetJS (XLSX).

---

## Entorno y requisitos

- **Navegador web:** Cualquier navegador moderno (Chrome, Firefox, Edge, Safari)
- **Editor:** VS Code, Notepad++ o cualquier editor de texto
- **Ejecución:** Abrir el archivo `index.html` directamente en el navegador (no requiere servidor web)
- **Dependencia externa:** Librería SheetJS (XLSX) cargada desde CDN para exportar a Excel
- **Conexión a internet:** Requerida solo para cargar la librería XLSX desde CDN

---

## Archivos del programa

| Archivo | Descripción |
|---|---|
| `index.html` | Página principal con interfaz de usuario: controles, dado visual, tabla de resultados y botón de exportación |
| `script1.js` | Lógica de simulación: generación de números aleatorios, matriz de frecuencias, renderizado de tabla y exportación a Excel |
| `styles.css` | Hoja de estilos para el diseño visual: layout, colores, animación, scroll y presentación de la tabla |

---

## Estructura de la interfaz

La página se divide en dos secciones principales:

**Panel izquierdo (controles y dados):** Contiene dos campos numéricos para ingresar la cantidad de dados y la cantidad de tiros, un botón "Lanzar" para ejecutar la simulación, una representación visual de hasta 3 dados con emojis y animación de giro, y un mensaje de estado con el resumen de la simulación.

**Panel derecho (tabla de resultados):** Muestra una tabla detallada con scroll vertical y horizontal, encabezados fijos (sticky), y columnas: Dado (con rowspan), Cara, Frecuencia, Frecuencia Absoluta Acumulada, Frecuencia Relativa y Frecuencia Relativa Acumulada. Incluye una fila de totales al final. Debajo de la tabla hay un botón verde para exportar los resultados a Excel.

---

## index.html

### Encabezado y metaetiquetas (líneas 1-8)

Define HTML5, idioma español, UTF-8, título "Programa de Dado" y vincula `styles.css`.

### Título principal (línea 11)

`<h1>Simulación de Lanzamientos de Dado 🎲</h1>`

### Panel izquierdo (líneas 16-34)

- **Campo de número de dados:** `<label>¿Cuántos dados quieres lanzar?</label>` con `<input type="number" id="dadosInput">`. Permite al usuario especificar cuántos dados lanzar simultáneamente (máximo 10).
- **Campo de número de tiros:** `<label>¿Cuántos tiros quieres?</label>` con `<input type="number" id="tirosInput">`. Permite especificar cuántas veces lanzar el conjunto de dados (máximo 1000).
- **Botón:** `<button onclick="simular()">Lanzar</button>` que ejecuta la función `simular()`.
- **Dado visual:** `<div id="dado">🎲</div>` muestra los emojis de los dados (hasta 3) durante y después de la simulación.
- **Estado:** `<p id="status"></p>` muestra el resumen de la simulación.

### Panel derecho (líneas 36-71)

- **Contenedor con scroll:** `<div class="tabla-scroll">` permite desplazarse vertical y horizontalmente dentro de la tabla cuando hay muchos datos.
- **Tabla HTML:** Con encabezados para Dado, Cara, Frecuencia, Frecuencia Abs. Acumulada, Frecuencia Relativa y Frecuencia Rel. Acumulada. El cuerpo de la tabla (`<tbody id="cuerpoTabla">`) tiene 6 filas de relleno inicial que serán reemplazadas por JavaScript.
- **Botón de exportación:** `<button class="botonExcel" onclick="exportarExcel()">Exportar a Excel</button>` — Botón verde que descarga los resultados como archivo `.xlsx`.

### Scripts (líneas 73-75)

```html
<script src="https://cdn.jsdelivr.net/npm/xlsx/dist/xlsx.full.min.js"></script>
<script src="script1.js"></script>
```

Primero carga la librería SheetJS desde CDN, luego el archivo local de lógica.

---

## script1.js

### Función `simular()` (línea 1)

Función principal que orquesta toda la simulación con múltiples dados.

#### Lectura y validación de entradas (líneas 4-19)

```javascript
const tiros = parseInt(document.getElementById("tirosInput").value)
const numDados = parseInt(document.getElementById("dadosInput").value)
```

Obtiene ambos valores y los convierte a enteros. Realiza tres validaciones:
1. **Valores no numéricos o vacíos:** Muestra alerta "Por favor, ingresa valores válidos."
2. **Límites superiores:** Si `tiros > 1000` o `numDados > 10`, muestra alerta con el mensaje correspondiente.
3. **Límites inferiores:** Si `tiros < 1` o `numDados < 1`, muestra alerta.

En cualquier caso de error, la función retorna sin ejecutar la simulación.

#### Animación del dado (líneas 27-31)

```javascript
diceDisplay.classList.add("rolling")

setTimeout(() => {
    diceDisplay.classList.remove("rolling")
    // ... lógica
}, 600)
```

Agrega la clase CSS `rolling` para la animación de giro y espera 600ms antes de procesar los resultados.

#### Selección visual de hasta 3 dados (líneas 34-48)

```javascript
let dadosMostrados = Math.min(numDados, 3)

for(let i = 0; i < dadosMostrados; i++){
    let cara = Math.floor(Math.random() * 6)
    visual += carasEmoji[cara] + " "
}

diceDisplay.innerText = visual.trim()
```

Muestra visualmente hasta 3 dados con emojis, independientemente de cuántos se estén simulando. Esto evita saturar la interfaz si el usuario elige 10 dados.

#### Matriz de frecuencias (líneas 51-58)

```javascript
let frecuencia = []

for(let d = 0; d < numDados; d++){
    frecuencia[d] = [0, 0, 0, 0, 0, 0]
}
```

Crea una matriz bidimensional donde `frecuencia[d][c]` representa la frecuencia absoluta de la cara `c+1` en el dado `d+1`. La primera dimensión es el número de dados, la segunda dimensión son las 6 caras.

#### Cálculo del total de resultados (línea 62)

```javascript
let totalResultados = tiros * numDados
```

La cardinalidad total del experimento es el producto de tiros por número de dados.

#### Bucle de simulación (líneas 66-75)

```javascript
for(let i = 0; i < tiros; i++){
    for(let d = 0; d < numDados; d++){
        let resultado = Math.floor(Math.random() * 6)
        frecuencia[d][resultado]++
    }
}
```

Por cada tiro, lanza cada dado (bucle anidado), generando un número aleatorio entre 0 y 5 e incrementando la frecuencia correspondiente en la matriz.

#### Generación de la tabla (líneas 78-165)

Primero limpia la tabla con `cuerpo.innerHTML = ""`. Luego itera sobre cada dado (`d` de 0 a `numDados-1`) y dentro de cada dado, itera sobre cada cara (`cara` de 0 a 5):

- **Primera fila de cada dado (cara 0):** Usa `rowspan="6"` para que el identificador del dado (`Dado 1`, `Dado 2`, etc.) ocupe 6 filas (una por cada cara).
- **Filas siguientes (caras 1-5):** Solo muestran el número de cara y las frecuencias.

Por cada celda calcula:
- **Frecuencia absoluta acumulada:** `frecAbsAcum += frec` — suma progresiva de las frecuencias del dado actual.
- **Frecuencia relativa:** `frecRel = frec / tiros` — frecuencia absoluta dividida entre el número de tiros.
- **Frecuencia relativa acumulada:** `frecRelAcum += frecRel` — suma progresiva de las frecuencias relativas.

**Fila de totales (líneas 150-160):** Al final de la tabla, agrega una fila con:
- Total de resultados: `totalResultados` (tiros × dados).
- Total de frecuencia absoluta acumulada: `totalResultados`.
- Total de frecuencia relativa: `1.0000`.

#### Mensaje de estado (líneas 164-165)

```javascript
document.getElementById("status").innerText =
    `Simulación: ${tiros} tiros con ${numDados} dado(s). Total resultados = ${totalResultados}.`
```

### Función `exportarExcel()` (línea 170)

Permite descargar los resultados de la tabla como un archivo de Excel:

```javascript
function exportarExcel(){
    const tabla = document.getElementById("tablaResultados")
    const workbook = XLSX.utils.table_to_book(tabla, {sheet: "Resultados"})
    XLSX.writeFile(workbook, "Simulacion_Dados.xlsx")
}
```

Utiliza la función `table_to_book()` de SheetJS para convertir la tabla HTML directamente en un libro de Excel, conservando la estructura de filas, columnas y datos. Luego descarga el archivo con `writeFile()`. Esto permite al usuario guardar los resultados para análisis posteriores o incluirlos en reportes.

---

## styles.css

### Diseño general (líneas 1-5)

Fondo oscuro (`#1f2937`), fuente sans-serif, sin márgenes.

### Título (líneas 8-12)

Centrado, color blanco, margen superior de 20px.

### Contenedor principal (líneas 15-19)

Flexbox que ocupa 100% de ancho y 90% de alto, dividiendo en dos mitades.

### Panel izquierdo (líneas 22-29)

Fondo gris claro (`#f3f4f6`), 50% de ancho, flexbox en columna, elementos centrados.

### Panel derecho (líneas 32-42)

Fondo blanco, 50% de ancho, flexbox en columna, elementos centrados, padding superior.

### Estilo del dado visual (líneas 44-60)

- Tamaño de fuente de 90px (menor que en "Un dado" porque pueden aparecer hasta 3 dados).
- Contenedor de 250×200px con borde negro y bordes redondeados.
- Flexbox para centrar el contenido horizontal y verticalmente.
- `white-space: nowrap` para evitar que los emojis se dividan en múltiples líneas.
- Animación `rolling` con `@keyframes spin` que rota 360 grados.

### Estilo de la tabla (líneas 72-86)

Bordes colapsados, 70% de ancho, celdas con padding de 10px, encabezados azul oscuro con texto blanco.

### Contenedor con scroll (líneas 116-126)

```css
.tabla-scroll{
    width: 90%;
    max-height: 500px;
    overflow-y: auto;
    overflow-x: auto;
    border: 2px solid #ccc;
    border-radius: 10px;
}
```

Permite desplazarse dentro de la tabla cuando hay muchos dados (hasta 10) sin que la interfaz se desborde.

### Encabezado fijo (líneas 130-139)

```css
thead th{
    position: sticky;
    top: 0;
    background: #2563eb;
    color: white;
    z-index: 1;
}
```

Los encabezados de la tabla permanecen visibles al hacer scroll vertical, facilitando la lectura de los datos.

### Fila de totales (líneas 110-113)

```css
tr:last-child {
    font-weight: bold;
    background: #e5e7eb;
}
```

La última fila (totales) se muestra en negrita con fondo gris claro para diferenciarla.

### Botón de exportación (líneas 143-148)

```css
.botonExcel{ background: green; }
.botonExcel:hover{ background: darkgreen; }
```

Botón verde que se oscurece al pasar el mouse, diferenciándose visualmente del botón azul de "Lanzar".

---

## Funcionamiento detallado del programa

### Flujo de ejecución

1. El usuario carga la página y ve la interfaz dividida.
2. Ingresa el número de dados (1-10) y el número de tiros (1-1000).
3. Si los valores son inválidos (vacíos, no numéricos, fuera de rango), se muestra una alerta.
4. Hace clic en "Lanzar" y los dados comienzan a girar visualmente.
5. La simulación genera `numDados × tiros` números aleatorios, distribuyéndolos en una matriz de frecuencias.
6. Los dados se detienen mostrando hasta 3 dados con caras aleatorias.
7. La tabla se genera dinámicamente con todos los resultados organizados por dado y cara.
8. Se muestra el resumen de la simulación.
9. Opcionalmente, el usuario puede hacer clic en "Exportar a Excel" para descargar los resultados.

### Matriz de frecuencias

El programa utiliza una matriz bidimensional `frecuencia[d][c]` donde:
- `d` es el índice del dado (0 a `numDados-1`).
- `c` es el índice de la cara (0 a 5).

Cada celda contiene la frecuencia absoluta de esa combinación dado-cara.

### Columnas de la tabla de resultados

| Columna | Cálculo | Descripción |
|---|---|---|
| Dado | `Dado ${d+1}` | Identificador del dado (con rowspan=6) |
| Cara | `Cara ${c+1}` | Número de cara del 1 al 6 |
| Frecuencia | `frecuencia[d][c]` | Frecuencia absoluta de esa cara en ese dado |
| Frecuencia Abs. Acumulada | Suma progresiva por dado | Frecuencia acumulada del dado actual |
| Frecuencia Relativa | `frec / tiros` | Proporción de esa cara respecto a los tiros |
| Frecuencia Rel. Acumulada | Suma progresiva por dado | Proporción acumulada del dado actual |

### Exportación a Excel

El botón "Exportar a Excel" convierte la tabla HTML en un archivo `.xlsx` usando SheetJS. La función `XLSX.utils.table_to_book()` detecta automáticamente la estructura de la tabla (incluyendo rowspan) y la convierte en una hoja de cálculo. El archivo descargado se llama `Simulacion_Dados.xlsx`.

### Validaciones y límites

El programa impone límites para evitar sobrecarga del navegador:
- **Máximo 1000 tiros:** Para evitar bucles excesivamente largos.
- **Máximo 10 dados:** Para mantener la tabla de resultados manejable.
- **Visualización de máximo 3 dados:** Para no saturar la interfaz visual.
- **Scroll en la tabla:** Para cuando hay más dados de los que caben en pantalla.

---

## Diferencias con la versión de un solo dado

| Característica | Un dado | Varios dados |
|---|---|---|
| Cantidad de dados | 1 | 1 a 10 |
| Límite de tiros | Sin límite explícito | Máximo 1000 |
| Validación de entrada | Mínima | Completa (rangos, nulos, vacíos) |
| Tabla | 4 columnas | 6 columnas (incluye frecuencias acumuladas) |
| Visualización de dados | 1 dado grande | Hasta 3 dados medianos |
| Scroll en tabla | No | Sí (horizontal y vertical) |
| Encabezado fijo | No | Sí (sticky) |
| Exportación a Excel | No | Sí (SheetJS) |
| Fila de totales | No | Sí |

---

## Conclusión

Esta aplicación web representa una evolución significativa respecto a la versión de un solo dado, incorporando simulaciones con múltiples dados simultáneos, un análisis estadístico más completo con frecuencias acumuladas, validación exhaustiva de entrada, manejo de interfaces con scroll y encabezados fijos, y exportación de resultados a Excel. La arquitectura basada en una matriz bidimensional de frecuencias permite escalar la simulación de manera eficiente hasta 10 dados, y la tabla generada dinámicamente con rowspan organiza la información de forma clara y estructurada. La funcionalidad de exportación a Excel añade valor práctico al permitir el análisis posterior de los datos en herramientas de hoja de cálculo.
