/*para crea funciones en js usamos function seguido de un del 
nombre(variable que se podra referenciar en un futuro) un parentesis para indicar
que es una función y el abrir y cerar de llaves*/
function saludar() {
    console.log('Hola Mundo');
}

saludar(); //debemos llamar a la función para que se ejecute el codigo, si no la llamamos nada se ejecuta

/*Dentro de las funciones que creamos podemos realizar tareas
ya sea imprimir en la consola un string o calcular valores*/

function suma() {
    return 2 + 2;
/*return es otra palabra reservada, que permite reutilizar codigo que se encuentre dentro de 
las funciones, las cuales pueden calcular algo y devolver el valor calculado para utuilizarlo en un futuro*/    
}

/*para poder utilizar el valor de 2 + 2 dentro de return, definimos una variable llamada resultado 
la cual va a ser igual a la ejecución de la función suma posteriormente imprimimos el resultado*/

//PRIMER METODO:
// let resultado = suma();
// console.log(resultado);

//SEGUNDO METODO:
console.log(suma())//simplemente llamamos a la función y la colocamos dentro del console log para imprimir el resultado