function simular(){

    const n = parseInt(document.getElementById('tirosInput').value)

    const diceDisplay = document.getElementById('dice')

    const cuerpo = document.getElementById('cuerpoTabla')

    const carasEmoji = ['⚀','⚁','⚂','⚃','⚄','⚅']

    diceDisplay.classList.add('rolling')

    setTimeout(()=>{

        diceDisplay.classList.remove('rolling')

        let resultados=[0,0,0,0,0,0]

        for(let i=0;i<n;i++){
            let resultado=Math.floor(Math.random()*6)
            resultados[resultado]++
        }

        let ultimo=Math.floor(Math.random()*6)
        diceDisplay.innerText=carasEmoji[ultimo]

        cuerpo.innerHTML=""

        let sumaProb=0

        resultados.forEach((frecuencia,index)=>{

            let prob=frecuencia/n
            sumaProb+=prob

            let fila=`<tr>
            <td>${index+1}</td>
            <td>${frecuencia}</td>
            <td>${prob.toFixed(4)}</td>
            <td>${sumaProb.toFixed(4)}</td>
            </tr>`

            cuerpo.innerHTML+=fila

        })

        document.getElementById('status').innerText=`Simulación de ${n} lanzamientos completada.`

    },600)

}