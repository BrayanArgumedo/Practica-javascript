/*Existen momentos en los cuales querremos ejecutar una porción de codigo mas de una vez 
cuando esto ocurre es cuando vamos a utilizar los loops los cuales existe 5 tipos*/
//todos realizan la misma taria pero tienensutiles diferencias:
// while
// do while
// for
// for in
// for of

//cuales son los numeros pares
//Estructura del bucle while
// while (condicion) { 
    // Si la condición se cumple se ejecuta el codigo que se encuentra dentro del parentesis de llaves
    //antes de escribir logica, tenemos que indicar algo que ocurra para poder salir del bucle
// }

/* queremos aumentar el valor de i cada vez que se itere el loop, cosa que cuando llegue a valer 10 
ya no se ejecute el codigo */

// let i = 0;
//     while (i < 10) { 
//         console.log(i);
//         i++;
//     }
//     console.log('Fuera del While');

    /*el codigo primero evalua si la variable "i" es menor a 10 como en este caso "i" vale 0 si se cumple
    la condición entonces se imprime el numero 0 en pantalla y seguido de esto se le suma 1 y vuelve a
    evaluar, si 1 en este caso porque a 0 se le sumo 1 y quedo 1 
    es menor a 10 y si, si es menor lo imprime en pantalla y asi sucesivamente evalua la 
    condición hasta que llegue a 9 porque recordemos que la condición es que el valor sea menor a 10 
    y asi se rompa el bucle*/

    let i = 0;
    while (i < 10) { 
        if(i % 2 == 0) { //condición que permite imprimir solamente los numeros pares // si el modulo de i en base a 2 es igual a 0 significa que el numero es par
            console.log('Numero par', i);
        }
        i++; // esta condición debe ir siempre fuera de los if porque si no entraria en un bucle infinito
    }
    
    console.log('Fuera del While');

        