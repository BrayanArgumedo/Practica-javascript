//Cuando referenciamos los valores dentro de las funciones se llaman parametros
function suma(a, b){ /*podemos pasar parametros para utilizarlos despues en la función, el valor de "a y b"
    que se encuentran dentro del parentesis se van a comportar como si fueran una variable*/

    console.log(arguments)//Permite acceder a todos los argumentos de la función(no es la forma recomendad) 

    return a + b; //return puede calcular el valor asignado a la derecha y asignarlo a una variable que definamos

    //Dato importante es que las funciones pueden recibir multiples argumentos y multiples parametros
}

//los valores que les pasaos a las funciones cuando las llamamamos se conocen como "Argumentos"
let resultado = suma(5, 6, 1, 2, 3); //le pasamos  multiples argumento a la función
console.log(resultado); // imprimimos el resultado de la suma

console.log(typeof suma);