// Variable global
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento() {
    let numeroDelUsuario = parseInt(document.getElementById('valorDelUsuario').value);
    console.log(intentos);
    if (numeroDelUsuario == numeroSecreto) {
        asignarTextoElemento('p', `¡Acertaste! despues de ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //si el usuario no acertó
        if (numeroDelUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor');
        }
    }
    intentos ++;
    limpiarCaja()
   
}

function limpiarCaja() {
 document.querySelector('#valorDelUsuario').value = '';
}
function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
   //si ya sorteamos todos los números
if (listaNumerosSorteados.length == numeroMaximo){
    asignarTextoElemento('p', 'sorteaste todos los números posibles')
}else {
   
    //si el numero generado está en la lista
    if(listaNumerosSorteados.includes(numeroGenerado)){
       return generarNumeroSecreto(); 
    } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
    }
}
function condicionesInciales(){
// Inicialización de texto en la página
asignarTextoElemento('h1', 'El Juego del Número Secreto');
asignarTextoElemento('p', `Dime un número entre el 1 y ${numeroMaximo}`);
numeroSecreto = generarNumeroSecreto();
intentos = 1;
}
function reiniciarJuego(){
 //Limpia la caja donde se introducen los números
    limpiarCaja();
    //indicar mensaje de intervalos de números
    //generar el número aleatorio 
    //inicializar el número de intentos
condicionesInciales();
    //deshabilitar el botón de nuevo juego
    document.getElementById('reiniciar').setAttribute('disabled', 'true');
}
condicionesInciales();