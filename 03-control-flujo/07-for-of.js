//todos estos 3 tienen en comun que nos permiten calcular como vamos a hacer una iteracion
// while
// do while
// for

/*Se parece bastante al loop for, sin embargo nos presenta una herramienta mucho mas simple para poder 
 iterar elementos de un arreglo*/

let animales = ['Gato', 'Perro', 'Dragón']; //En js existe una operación que nos permite iterar estos elementos de una manera bastante mas secilla

/* definimos el nombre de como se llamarian los elementos en este caso le ponemos animal 
despues utilizamos el of y le indicamos el nombre del array */

//Estructura del bucle for of:
for (let animal of animales){
    console.log(animal); //dentro de este parentesis de llaves ya podemos empezar a indicar que es lo que queremos realizar
    
}

/*por lo cual si tenemos que iterar un listado de elementos como en este caso un array la mejor opcion es
utilizar el operador for of  */ 

//Manera manual utilizando el while:

let i = 0;
while (i < animales.length) {
    console.log(animales[i]);
    i++;
}