// short-circuit (corto circuito, como en un cableado electrico)

//Todos estos valores son conocidos como Falsy
// Valores que devuelven Falso
// false
// 0
// ''
// undefined
// NaN (el valor que devuelve al intentar realizar una operación matematica y no logra calcular un numero valido)
let nombre = ' Brayan Argumedo';
let username = nombre || 'anonimo';
console.log(username);

//nos sirve para cuando escribimos una logica, pero necesitamos que una logica anterior alla devuelto true podemos hacer uso del operador and al ejecutar funciones
function fn1() {
    console.log('Soy funcion 1')
    return false;
}

function fn2() {
    console.log('Soy funcion 2')
    return true;
}

let x = fn1() && fn2();