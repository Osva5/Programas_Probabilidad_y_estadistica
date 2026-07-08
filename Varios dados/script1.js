function simular(){

    //Leer valores de las entradas
    const tiros = parseInt(document.getElementById("tirosInput").value)         
    const numDados = parseInt(document.getElementById("dadosInput").value)

    if(isNaN(tiros) || isNaN(numDados)){
        alert("Por favor, ingresa valores válidos.")        //Para valores no numericos o vacios   
        return
    }

    if(tiros > 1000 || numDados > 10){
        alert("Por favor, ingresa un número de tiros menor o igual a 1000 y un número de dados menor o igual a 10.")
        return

    }else if(tiros < 1 || numDados < 1){
        alert("Por favor, ingresa un número de tiros y dados mayor o igual a 1.")
        return
    }

    //Obtener los elementos que se modificaran
    const diceDisplay = document.getElementById("dado")
    const cuerpo = document.getElementById("cuerpoTabla")

    const carasEmoji = ['⚀','⚁','⚂','⚃','⚄','⚅']

    diceDisplay.classList.add("rolling")        //Activar la animacion de giro del dado

    setTimeout(()=>{        //Esperar 600ms para mostrar el resultado 

        diceDisplay.classList.remove("rolling")     //Detener la animacion de giro del dado 

        // Mostrar máximo 3 dados en pantalla
        let dadosMostrados = Math.min(numDados, 3)

        let visual = ""

        for(let i=0;i<dadosMostrados;i++){

            let cara = Math.floor(Math.random()*6)          

            visual += carasEmoji[cara] + " "        //Concatena el emoji del dado 
        }

        // Math.random() genera un decimal entre 0 y 5.999...
        // Math.floor() elimina los decimales y redondea hacia abajo

        diceDisplay.innerText = visual.trim()       //Mostrar los dados en pantalla


        // MATRIZ DE FRECUENCIAS
        let frecuencia = []

        // Crear una fila por cada dado
        for(let d=0; d<numDados; d++){

            frecuencia[d] = [0,0,0,0,0,0]
        }


        // Total de resultados (cardinalidad)
        let totalResultados = tiros * numDados


        // Simulación
        for(let i=0;i<tiros;i++){

            for(let d=0; d<numDados; d++){

                let resultado = Math.floor(Math.random()*6) // 0 a 5

                frecuencia[d][resultado]++

            }
        }


        // Tabla
        cuerpo.innerHTML = ""       //Limpia la tabla antes de llenarla 


        // Recorrer cada dado
        for(let d=0; d<numDados; d++){

            let frecAbsAcum = 0
            let frecRelAcum = 0

            // Recorrer cada cara
            for(let cara=0; cara<6; cara++){

                let frec = frecuencia[d][cara]

                frecAbsAcum += frec        // Frecuencia absoluta acumulada

                let frecRel = frec / tiros   // Frecuencia relativa

                frecRelAcum += frecRel      // Frecuencia relativa acumulada


                // Crear fila de la tabla con las frecuencias
                let fila = ""

                // SOLO en la primera fila del dado
                if(cara == 0){

                    // rowspan="6" para que el nombre del dado ocupe 6 filas (una por cada cara)
                    fila = `
                        <tr>

                            <td rowspan="6"><strong>Dado ${d+1}</strong></td>

                            <td>Cara ${cara+1}</td>

                            <td>${frec}</td>

                            <td>${frecAbsAcum}</td>

                            <td>${frecRel.toFixed(4)}</td>

                            <td>${frecRelAcum.toFixed(4)}</td>

                        </tr>
                    `

                }else{
                    // Filas normales para las demás caras del dado
                    fila = `
                        <tr>

                            <td>Cara ${cara+1}</td>

                            <td>${frec}</td>

                            <td>${frecAbsAcum}</td>

                            <td>${frecRel.toFixed(4)}</td>

                            <td>${frecRelAcum.toFixed(4)}</td>

                        </tr>
                    `
                }

                cuerpo.innerHTML += fila        //Agrega la fila a la tabla
            }
        }


        // Crear fila TOTAL con los resultados finales
        let filaTotal = `
            <tr style="font-weight:bold; background:#f3f4f6;">
                <td colspan="2">TOTAL</td>
                <td>${totalResultados}</td>
                <td>${totalResultados}</td>
                <td>1.0000</td>
                <td></td>
            </tr>
        `

        cuerpo.innerHTML += filaTotal


        // Mostrar el estado de la simulación
        document.getElementById("status").innerText =
            `Simulación: ${tiros} tiros con ${numDados} dado(s). Total resultados = ${totalResultados}.`

    },600)
}

function exportarExcel(){

    // Obtener la tabla
    const tabla = document.getElementById("tablaResultados")

    // Convertir tabla HTML a hoja de Excel
    const workbook = XLSX.utils.table_to_book(tabla, {sheet:"Resultados"})

    // Descargar archivo Excel
    XLSX.writeFile(workbook, "Simulacion_Dados.xlsx")
}