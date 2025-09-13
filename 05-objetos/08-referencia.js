//Ejemplo 1:  
// let a = 1;
// let b = a;

// b++; //aumentamos en 1 el valor de b
// console.log(a, b);

//Ejemplo 2:
// let a = {}; //le asignamos un objeto vacio 
// let b = a;

// b.prop = 1; //A "b" le agregamos una propiedad que va a tener el valor de 1
// console.log(a, b);

//Ejemplo 3 funciones:
// let a = 1;

// function suma(n){
//     n++;
// }

// suma(a);
// console.log(a);

//Ejemplo 4 objetos :
//los objetos se pasan por referencia
//no pasa lo mismo que en el anterior, porque le pasamos una referencia
let a = { prop: 1};

function suma(n){
    n.prop++;
}

suma(a);
console.log(a);