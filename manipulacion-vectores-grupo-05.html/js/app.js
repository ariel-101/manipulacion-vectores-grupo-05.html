const selecDimencion = document.getElementById('select-dimension-arreglo')
const btnCargarvector = document.getElementById('btn-cargar-vector')
const btnVaciarvector = document.getElementById('btn-vaciar-vector')
const tabletbody = document.querySelector('#id-table-vector-numerico > tbody')
const btnpresentarvector = document.getElementById('btn-presentar-vector')
const btnNumeroMenor = document.getElementById('btn-numero-menor')
const btnNumeroMayor = document.getElementById('btn-numero-mayor')
const btnSumarValores = document.getElementById('btn-sumar-valores')
const btnProductoVector = document.getElementById('btn-producto-vector')
const btnCalcularMedia = document.getElementById('btn-calcular-media')
const btnCalcularMediana = document.getElementById('btn-calcular-mediana')
const btnCalcularModa = document.getElementById('btn-calcular-moda')
const btnSeleccion = document.getElementById('btn-seleccion')
const btnBurbuja = document.getElementById('btn-burbuja')
const btnAscendente = document.getElementById('btn-ascendente')
const btnDescendente = document.getElementById('btn-descendente')
const txtRespuesta = document.getElementById('id-txt-respuesta')

const NUM_MAXIMO_RANDOM = 1000
let vector =[]
let vectorOrdenado = []
let tipoOrdenamiento = 'ascendente'

btnCargarvector.addEventListener('click' , function (e){
    const dimension = selecDimencion.value
    vaciarvector()
    cargarvector(dimension)
    console.log(vector)
})

btnpresentarvector.addEventListener('click' , function(e){
    presentarvector()
})

btnNumeroMenor.addEventListener('click' , function(e){
    let valor = numeroMenor()
    let posicion = vector.indexOf(valor)
    txtRespuesta.value = 'Numero menor: ' + valor + ' (encontrado en posicion ' + posicion + ')'
})

btnNumeroMayor.addEventListener('click' , function(e){
    let valor = numeroMayor()
    let posicion = vector.indexOf(valor)
    txtRespuesta.value = 'Numero mayor: ' + valor + ' (encontrado en posicion ' + posicion + ')'
})

btnSumarValores.addEventListener('click' , function(e){
    txtRespuesta.value = 'Suma de valores es: ' + sumarValores()
})

btnProductoVector.addEventListener('click' , function(e){
    txtRespuesta.value = 'Multiplicacion de valores: ' + productoValores()
})

btnCalcularMedia.addEventListener('click' , function(e){
    txtRespuesta.value = 'Media: ' + calcularMedia()
})

btnCalcularMediana.addEventListener('click' , function(e){
    txtRespuesta.value = 'Mediana: ' + calcularMediana()
})

btnCalcularModa.addEventListener('click' , function(e){
    txtRespuesta.value = 'Moda: ' + calcularModa()
})

btnAscendente.addEventListener('click' , function(e){
    tipoOrdenamiento = 'ascendente'
})

btnDescendente.addEventListener('click' , function(e){
    tipoOrdenamiento = 'descendente'
})

btnSeleccion.addEventListener('click' , function(e){
    txtRespuesta.value = 'Metodo Seleccion: ' + ordenamientoSeleccion()
})

btnBurbuja.addEventListener('click' , function(e){
    txtRespuesta.value = 'Metodo Burbuja: ' + ordenamientoBurbuja()
})

function cargarvector(dimension){
    for( let i = 0; i< dimension ; i++){
        const numero = Math.ceil(Math.random() * NUM_MAXIMO_RANDOM)
        vector[i] = numero
    }

}

function vaciarvector (){
    vector = []
}

function presentarvector(){
    let contador = 0
    let filas = vectorOrdenado.length > 0 ? 3 : 2
    let str = ""
    while(contador < filas){

       str +='<tr>'

        for(let i = 0 ; i< vector.length; i++){
            if( contador == 0 ){
           str +=`<td>${i}</td>` 
            } else if( contador == 1 ){
                str += `<td bgcolor="#ff4800">${vector[i]}</td>`
            } else {
                str += `<td bgcolor="#00cc00">${vectorOrdenado[i]}</td>`
            }
        }
        str += '</tr>'
        contador ++
    }
    tabletbody.innerHTML = str

}

function numeroMenor(){
    let menor = vector[0]
    for( let i = 0; i< vector.length; i++){
        if( vector[i] < menor ){
            menor = vector[i]
        }
    }
    return menor
}

function numeroMayor(){
    let mayor = vector[0]
    for( let i = 0; i< vector.length; i++){
        if( vector[i] > mayor ){
            mayor = vector[i]
        }
    }
    return mayor
}

function sumarValores(){
    let suma = 0
    for( let i = 0; i< vector.length; i++){
        suma = suma + vector[i]
    }
    return suma
}

function productoValores(){
    let producto = 1
    for( let i = 0; i< vector.length; i++){
        producto = producto * vector[i]
    }
    return producto
}

function calcularMedia(){
    let suma = 0
    for( let i = 0; i< vector.length; i++){
        suma = suma + vector[i]
    }
    let media = suma / vector.length
    return media
}

function calcularMediana(){
    let vectorOrdenado = []
    for( let i = 0; i< vector.length; i++){
        vectorOrdenado[i] = vector[i]
    }
    for( let i = 0; i< vectorOrdenado.length; i++){
        for( let j = i + 1; j < vectorOrdenado.length; j++){
            if( vectorOrdenado[i] > vectorOrdenado[j] ){
                let resp = vectorOrdenado[i]
                vectorOrdenado[i] = vectorOrdenado[j]
                vectorOrdenado[j] = resp
            }
        }
    }
    let mediana = 0
    if( vectorOrdenado.length % 2 == 0 ){
        let medio = vectorOrdenado.length / 2
        mediana = (vectorOrdenado[medio - 1] + vectorOrdenado[medio]) / 2
    } else {
        let medio = vectorOrdenado.length / 2
        mediana = vectorOrdenado[medio - 1]
    }
    return mediana
}

function calcularModa(){
    let moda = 0
    let num  = 0
    for( let i = 0; i< vector.length; i++){
        let rep = 0
        for( let j = 0; j < vector.length; j++){
            if( vector[i] == vector[j] ){
                rep++
            }
        }
        if( rep > num ){
            num = rep
            moda = vector[i]
        }
    }
    if( num == 1 ){
        moda = 'no hay'
    }
    return moda
}

function ordenamientoSeleccion(){
    vectorOrdenado = []
    for( let i = 0; i< vector.length; i++){
        vectorOrdenado[i] = vector[i]
    }
    for( let i = 0; i< vectorOrdenado.length; i++){
        let posicionMenor = i
        for( let j = i + 1; j< vectorOrdenado.length; j++){
            if( tipoOrdenamiento == 'ascendente' ){
                if( vectorOrdenado[j] < vectorOrdenado[posicionMenor] ){
                    posicionMenor = j
                }
            } else {
                if( vectorOrdenado[j] > vectorOrdenado[posicionMenor] ){
                    posicionMenor = j
                }
            }
        }
        let temporal = vectorOrdenado[i]
        vectorOrdenado[i] = vectorOrdenado[posicionMenor]
        vectorOrdenado[posicionMenor] = temporal
    }
    presentarvector()
    return vectorOrdenado
}

function ordenamientoBurbuja(){
    vectorOrdenado = []
    for( let i = 0; i< vector.length; i++){
        vectorOrdenado[i] = vector[i]
    }
    for( let i = 0; i< vectorOrdenado.length; i++){
        for( let j = 0; j< vectorOrdenado.length - 1; j++){
            if( tipoOrdenamiento == 'ascendente' ){
                if( vectorOrdenado[j] > vectorOrdenado[j + 1] ){
                    let temporal = vectorOrdenado[j]
                    vectorOrdenado[j] = vectorOrdenado[j + 1]
                    vectorOrdenado[j + 1] = temporal
                }
            } else {
                if( vectorOrdenado[j] < vectorOrdenado[j + 1] ){
                    let temporal = vectorOrdenado[j]
                    vectorOrdenado[j] = vectorOrdenado[j + 1]
                    vectorOrdenado[j + 1] = temporal
                }
            }
        }
    }
    presentarvector()
    return vectorOrdenado
}
