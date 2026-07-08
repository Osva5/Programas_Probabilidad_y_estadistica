# Reporte - Simulación de Lanzamientos de un Dado

---

## Introducción

Aplicación web interactiva que simula el lanzamiento de un dado de 6 caras y analiza estadísticamente los resultados. El usuario especifica cuántos tiros desea realizar y el programa ejecuta la simulación, mostrando una animación del dado girando, la cara obtenida al final, y una tabla completa con la frecuencia absoluta, probabilidad (frecuencia relativa) y probabilidad acumulada para cada cara del dado.

El objetivo es demostrar experimentalmente la ley de los grandes números: a medida que aumenta la cantidad de lanzamientos, las frecuencias relativas de cada cara tienden a aproximarse a la probabilidad teórica de 1/6 ≈ 0.1667.

---

## Entorno y requisitos

- **Navegador web:** Cualquier navegador moderno (Chrome, Firefox, Edge, Safari)
- **Editor:** VS Code, Notepad++ o cualquier editor de texto
- **Ejecución:** Abrir el archivo `index.html` directamente en el navegador (no requiere servidor web)
- **Dependencias:** Ninguna externa (JavaScript puro, sin librerías)

---

## Archivos del programa

| Archivo | Descripción |
|---|---|
| `index.html` | Página principal con la interfaz de usuario: controles, dado visual y tabla de resultados |
| `script.js` | Lógica de simulación: generación de números aleatorios, cálculo de frecuencias y actualización de la interfaz |
| `styles.css` | Hoja de estilos para el diseño visual: layout, colores, animación del dado y presentación de la tabla |

---

## Estructura de la interfaz

La página se divide en dos secciones principales:

**Panel izquierdo (controles y dado):** Contiene un campo numérico para ingresar la cantidad de tiros, un botón "Lanzar" para ejecutar la simulación, una representación visual del dado con emoji y animación de giro, y un mensaje de estado que indica cuándo se completó la simulación.

**Panel derecho (tabla de resultados):** Muestra una tabla con cuatro columnas: Cara (1 a 6), Frecuencia absoluta (cantidad de veces que salió cada cara), Probabilidad (frecuencia relativa = frecuencia / total de tiros) y Probabilidad Acumulada (suma progresiva de las probabilidades).

---

## index.html

### Encabezado y metaetiquetas (líneas 1-8)

Define el tipo de documento HTML5, establece el idioma español, configura la codificación UTF-8, asigna el título "Programa de Dado" y vincula la hoja de estilos `styles.css`.

### Título principal (línea 11)

`<h1>Simulación de Lanzamientos de Dado 🎲</h1>` — Encabezado principal con el emoji del dado como elemento visual.

### Panel izquierdo (líneas 16-29)

- **Etiqueta y campo de entrada:** `<label>¿Cuántos tiros quieres?</label>` con un `<input type="number" id="tirosInput" value="20" min="1">` que permite al usuario especificar el número de lanzamientos. El valor predeterminado es 20.
- **Botón:** `<button onclick="simular()">Lanzar</button>` que ejecuta la función `simular()` de JavaScript al hacer clic.
- **Dado visual:** `<div id="dice">🎲</div>` muestra un emoji de dado estático inicialmente, que cambiará durante la simulación.
- **Estado:** `<p id="status"></p>` muestra mensajes de estado al usuario.

### Panel derecho (líneas 32-56)

Contiene una tabla HTML con:
- Encabezados: Cara, Frecuencia, Probabilidad, Prob. Acumulada.
- 6 filas predefinidas (una por cada cara del dado) con valores iniciales en 0.
- El cuerpo de la tabla (`<tbody id="cuerpoTabla">`) es modificado dinámicamente por JavaScript.

### Script (línea 60)

`<script src="script.js"></script>` — Carga el archivo JavaScript que contiene la lógica de simulación.

---

## script.js

### Función `simular()` (línea 1)

Es la función principal que orquesta toda la simulación. Se ejecuta cuando el usuario hace clic en el botón "Lanzar".

#### Lectura de entrada (línea 3)

```javascript
const n = parseInt(document.getElementById('tirosInput').value)
```

Obtiene el valor del campo de entrada y lo convierte a entero. La variable `n` representa la cantidad de lanzamientos a simular.

#### Animación del dado (líneas 11-15)

```javascript
diceDisplay.classList.add('rolling')

setTimeout(()=>{
    diceDisplay.classList.remove('rolling')
    // ... resto de la lógica
}, 600)
```

Agrega la clase CSS `rolling` al dado para activar la animación de giro (definida en `styles.css` con `@keyframes spin` que rota 360 grados). Después de 600 milisegundos (el tiempo de la animación), la quita y procede con la simulación.

#### Arreglo de emojis (línea 9)

```javascript
const carasEmoji = ['⚀','⚁','⚂','⚃','⚄','⚅']
```

Cada cara del dado se representa con su respectivo emoji Unicode de dado de texto.

#### Inicialización del arreglo de resultados (línea 17)

```javascript
let resultados = [0, 0, 0, 0, 0, 0]
```

Arreglo de 6 posiciones (una por cada cara del dado) donde se acumularán las frecuencias absolutas.

#### Bucle de simulación (líneas 19-22)

```javascript
for(let i = 0; i < n; i++){
    let resultado = Math.floor(Math.random() * 6)
    resultados[resultado]++
}
```

Genera `n` números aleatorios entre 0 y 5 usando `Math.random()` (que genera un decimal entre 0 y 0.999...) y `Math.floor()` (que redondea hacia abajo). Cada resultado incrementa la posición correspondiente en el arreglo `resultados[]`.

#### Selección del último resultado visual (líneas 24-25)

```javascript
let ultimo = Math.floor(Math.random() * 6)
diceDisplay.innerText = carasEmoji[ultimo]
```

Genera un resultado aleatorio adicional para mostrar visualmente en el dado, independiente de los datos estadísticos. Esto permite que el dado muestre una cara distinta cada vez, incluso si se simula un solo tiro.

#### Generación de la tabla de resultados (líneas 27-45)

Primero limpia el contenido previo del cuerpo de la tabla con `cuerpo.innerHTML = ""`. Luego itera sobre el arreglo `resultados` usando `forEach((frecuencia, index) => {...})`:

- `frecuencia`: la cantidad de veces que salió esa cara.
- `index`: el índice de la cara (0 a 5), que se muestra como `index + 1` (1 a 6).
- `prob = frecuencia / n`: cálculo de la frecuencia relativa (probabilidad experimental).
- `sumaProb += prob`: acumulador para la probabilidad acumulada.

Por cada cara genera una fila HTML con:
- El número de cara (1-6).
- La frecuencia absoluta.
- La probabilidad con 4 decimales (`toFixed(4)`).
- La probabilidad acumulada también con 4 decimales.

#### Mensaje de estado (línea 47)

```javascript
document.getElementById('status').innerText = `Simulación de ${n} lanzamientos completada.`
```

Actualiza el párrafo de estado para informar al usuario que la simulación terminó exitosamente.

---

## styles.css

### Diseño general (líneas 1-5)

Fondo de la página en color oscuro (`#1f2937`) con fuente sans-serif sin márgenes.

### Título (líneas 8-12)

Centrado, color blanco con margen superior de 20px.

### Contenedor principal (líneas 15-19)

Flexbox que ocupa el 100% del ancho y 90% de la altura de la ventana, dividiendo la pantalla en dos mitades.

### Panel izquierdo (líneas 22-29)

Fondo gris claro (`#f3f4f6`), ocupa el 50% del ancho, usa flexbox en columna para centrar vertical y horizontalmente los controles y el dado.

### Panel derecho (líneas 32-38)

Fondo blanco, ocupa el 50% del ancho, con padding superior para separar la tabla del borde.

### Estilo del dado visual (líneas 42-60)

- Tamaño de fuente de 120px para el emoji.
- Contenedor de 150×150px con borde negro de 4px y bordes redondeados de 20px.
- Fondo blanco para resaltar sobre el panel gris.
- Animación `rolling`: cuando se activa la clase CSS, aplica `animation: spin 0.2s infinite` que rota el dado 360 grados en 0.2 segundos de forma infinita hasta que se detiene.

### Estilo de la tabla (líneas 63-77)

- Bordes colapsados con `border-collapse: collapse`.
- Ocupa el 70% del ancho del panel derecho.
- Celdas con borde gris claro, padding de 10px y texto centrado.
- Encabezados con fondo azul (`#2563eb`) y texto blanco.

### Botón e input (líneas 80-98)

- Input: padding de 8px, ancho de 80px, bordes redondeados de 5px.
- Botón: fondo azul, texto blanco sin bordes, cursor en forma de mano. Al pasar el mouse cambia a un tono azul más oscuro (`#1d4ed8`).

---

## Funcionamiento detallado del programa

### Flujo de ejecución

1. El usuario carga la página y ve la interfaz dividida en dos paneles.
2. Ingresa la cantidad de lanzamientos en el campo numérico (por defecto 20).
3. Hace clic en el botón "Lanzar".
4. El dado comienza a girar visualmente durante 600ms.
5. La simulación genera `n` números aleatorios y cuenta las frecuencias.
6. El dado se detiene mostrando una cara aleatoria.
7. La tabla se actualiza con los resultados: frecuencia absoluta, probabilidad y probabilidad acumulada.
8. Se muestra un mensaje de confirmación.

### Conceptos estadísticos aplicados

- **Frecuencia absoluta:** Número de veces que ocurre un resultado específico.
- **Frecuencia relativa (probabilidad experimental):** Frecuencia absoluta dividida entre el total de lanzamientos. Según la ley de los grandes números, al aumentar `n`, este valor tiende a 1/6 ≈ 0.1667.
- **Frecuencia relativa acumulada:** Suma progresiva de las frecuencias relativas, que al final debe sumar 1.0.

### Generación de números aleatorios

`Math.random()` genera un número pseudoaleatorio en JavaScript con distribución uniforme en el intervalo [0, 1). Multiplicando por 6 y aplicando `Math.floor()` se obtienen enteros uniformemente distribuidos entre 0 y 5, garantizando que cada cara del dado tenga la misma probabilidad teórica de ocurrencia.

---

## Conclusión

Esta aplicación web demuestra de forma interactiva y visual los conceptos fundamentales de probabilidad y estadística: frecuencia absoluta, frecuencia relativa, probabilidad acumulada y la ley de los grandes números. La implementación en JavaScript puro (sin librerías externas) la hace ligera y portable, funcionando en cualquier navegador sin necesidad de servidor web. La animación del dado mejora la experiencia del usuario, y la tabla actualizada en tiempo real permite observar cómo los resultados experimentales se aproximan a las probabilidades teóricas al aumentar la cantidad de lanzamientos.
