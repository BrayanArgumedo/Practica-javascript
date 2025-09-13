/* las funciones en JS tambien son objetos, las cuales se les consideran objetos de primera clase 
lo que quiere decir que las funciones, pueden ser asignadas a otras variables, pasadas como argumentos
a otras funciones, o tambien retornadas de otras funciones, y ademas estas tambien tienen propiedades */

function Usuario (nombre){
    this.nombre = nombre;
}

console.log(Usuario.name); //esta propiedad devuelve el nombre de la funcion 
console.log(Usuario.length); // lo que hace es indicarnos la cantidad de argumentos que recibe una funcion

//tomamos una fuuncion y se la asignamos a una variable:

//podemos definir un usuario y crearlo en base a esta nueva referencia a la funcion de usuario y le pasamos el nombre
const U = Usuario
let user = new U('Nicolas');
console.log(user);

//pasamos las funciones por argumentos:
//podemos pasar las funciones a otras funciones por argumento, como este caso.
function of(Fn, arg){ //of recibe una funcion constructora y un argumento
    return new Fn(arg);
}

let user1 = of(Usuario, 'Brayan')
console.log(user1);

//podemos retornarlas dentro de otras funciones :

function returned() {
    //se ejecuta todo este bloque de codigo dentro de la funcion saludo:
    return function() { //dentro de esta funcion retornamos otra funcion anonima
        console.log('Hola Mundo');
    }  
}

let saludo = returned();
saludo(); //para poder ejecutar esta funcion la llamamos 

/*
En conclusion las funciones son objetos de primera clase, lo que significa que tienen propiedades como los objetos
tambien podemos asignarlas a otras variables u otras constantes, ademas las podemos pasar como argumentos
a otras funciones, tambien pueden ser retornadas en java script
*/