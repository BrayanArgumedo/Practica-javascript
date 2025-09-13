//Atajos constructores en JS
let obj = {}; //definimos objeto en js (atajo que tiene js para llamar al constructor de objetos)
//todos los objetos que son creados en js contienen una propiedad que se llama constructor y esta propiedad nos idica con que constructor fue creado este objeto

//Otra forma de crear un objeto es con el constructor de object
let obj2 = new Object();

//este no es el unico constructor que tenemos en JS tambien tenemos a:
/**
 * new Array(); lo que hace es crear un array []
 * new String(); crea un string "" '' 
 * new Number(); 12 los podemos declarar sencilla mente escribiendo el numero
 * new Boolean(); pueden ser true o false
 */

// que constructor tendra un objeto que nosotros allamos creado con una función constructora?

/*
los Strings literales, los numeros literales y los booleans literales se comportan de manera distinta a
los que fueron creador por los constructores 
*/

function Usuario() {
    this.name = 'Brayan Argumedo';
}
let user = new Usuario();
console.log(user.constructor); //imprimimos el constructor de este objeto
 
const s1 = "1 + 1"; //imprime 2
const s2 = new String ("1 + 1");//imprime String {'1 + 1'} // la creamos a partir del constructor de new String
//console.log(eval(s1), eval(s2)); //evalua el comportamiento de ambos en js 
console.log(s2.valueOf()); // nos devuelve su valor como string literal

/*
Independiente de cual de los 2 realicemos, vamos a poder seguir desarrollando operaciones de strings
sobre estos strings.
*/

/*
De ahora en adelante para que nuestro codigo no tenga comportamientos distintos, en algunas partes y en otras
debemos utilizar siempre los strings literales en caso de que tengamos que crearlos, pero si por alguna razon
debemos crear los strings utilizando el constructor y luego necesitamos obtener su valor seria utilizar el metodo
de value of (el cual nos devuelve su valor como string literal), dato importante es que no solo los strings 
tienen su value of si no tambien los number y los boleans.
*/
