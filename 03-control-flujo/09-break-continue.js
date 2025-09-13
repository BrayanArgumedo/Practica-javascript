/* existen momentos donde queramos detener la ejecución del loop ya sea while, for, for in, for each
o del do while, esto puede ser por buscar un elemento en particular o porque se estaban realizando ciertos
calculos y ya no tiene sentido seguir calculando el resto(ejemplos hipoteticos) son por estas razones
que existe las instrucciones de break y continue */
//break: permite salirnos del loop.
//continue: nos permite saltarnos una iteración.

//Ejemplo con while (aunque se pueden hacer con todos los loops):

let i = 0;
while (i < 6 ) {
    i++;
    if (i === 2){ //preguntamos si el valor de "i" es exactamente igual a 2 y en el caso de serlo lo omite
        continue; //todo lo que se encuentra debajo de contiune es ignorado y la ejecución vuelve a realizarse desde el inicio
    }
    if (i === 4){ //realizamos un if para saber cuando "i" vale 4
        break; // cuando se detecta que vale 4 se detiene la ejecución del loop while
    }
    console.log(i); // se salta esta operación
}
