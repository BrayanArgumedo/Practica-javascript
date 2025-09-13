/*el do while a diferencia del while lo que hace es en vez de evaluar la condición al comienzo
lo hace al final del loop*/

//cuales son los numeros pares

//Cuando ejecutamos el while lo primero que se ejecuta es la condición, en este caso si i es menor a 2

 let i = 2;
//     while (i < 2) { // evalua si se cumple la condición.
//         if(i % 2 == 0) { //ejecuta la porción de codigo.
//             console.log('Numero par', i);
//         }
//         i++; 
//     }
    
    //Estructura del do while:
    /* Cuando estamos realizando un do while significa que la condición se va a ejecutar al final 
    lo que significa que ambos codigos van a tener comportamientos distintos tanto el while como el do while*/

    do { //ejecuta la porción de codigo.
        if(i % 2 == 0) { 
            console.log('Numero par', i);
        }
        i++;
    } while (i < 2); // evalua si se cumple la condición.

    /*Como la evaluación de do while es al final lo primero que ocurre siempre es que se ejecuta
     primera mente la porción de codigo y luego evalua si se cumple la condición, y si se cumple
     vuelve a subir y a ejecutar nuevamente la porción de codigo */

     /** A diferencia de while que va a evaluar si primero se cumple la condición para posteriormente
      * siempre y cuando se cumpla dicha condición ejecuta la porción de codigo, si no se cumple no se ejecuta
      */