//los operadores logicos en JS son 3 que son:
// AND, OR, NOT

// AND se hace utilizando &&

// console.log(true && true); 
/* cuando utilizamos este operador le indicamos a js que tiene que evaluar 
lo que hay en su izquierda y derecha, este devuelve un valor que puede ser o true o false, 
si en sus 2 lados sus operadores son true devuelve true pero si en uno de los 2 hay un false devuelve false*/

// console.log(false && true);

//ejemplo de una suscripción en una plataforma
let mayor = false;
let suscrito = true;

console.log('operador and', mayor && suscrito);

// OR se expresa utilizando ||

console.log('operador or', mayor || suscrito); 
//a diferencia de and, or devuelve true si alguno de los 2 operadores es true
// si en sus 2 lados es false devuelve false 

// NOT se expresa con ! antes de la variable

console.log('operador not', !mayor);
//si mayor como en este caso es false invierte el valor y muestra true lo mismo si es true invierte el valor y muestra false
let soloCatalogoInfantil = !mayor;