// let i = 2;
//     while (i < 2) { 
//         if(i % 2 == 0) { 
//             console.log('Numero par', i);
//         }
//         i++; 
//     }

    //Estructura de for:
    /* for se compone por 3 expresiones la primera es la inicialización, luego una comparación y finalmente
     una expresión que se va a ejecutar al terminar la iteración*/

     /*primero inicializamos una variable que en este caso es "i", luego la comparamos con algo en 
     este caso i < 10(si se cumple esta condición se ejecuta el codigo) y luego indicamos
     que es lo que hacemos con esta variable para, eventualmente cuando se deje de cumplir
     la condición y podamos salir del bucle "i++"*/
     
    for (let i = 2; i < 10; i++) { 
        if(i % 2 == 0) { //if para validar si el numero es par o no 
            console.log('Numero par', i);
        }
    }
