/*
En JS los objetos son dinamicos lo que quiere decir que podemos agregar o quitar propiedades a nuestro antojo
ademas de que podemos cambiar su valor en cualquier momento 
*/

//si nuestro objeto tiene una sola pocas propiedades como este, da lo mismo si lo colocamos en una sola linea, lo importante es que se lea bien
// definimos esto como una constante con lo cual no podemos reasignar, el valor de este, que en este caso es el objeto completo
const user = {id: 1}; // creamos una constante llamada "user" que va a ser igual a un objeto con 1 propiedad que es la de (id) con el valor de 1

// Utilizamos la notacion del punto para poder agregarle una nueva propiedad en este caso le asignamos el nombre "Brayan"
user.name = 'Brayan';
//Seguido de esto le añadimos una nueva propiedad que va a ser una funcion anonima
user.guardar = function () {
    console.log('Guardando', user.name);
}

user.guardar(); //seguido llamamos a user.guardar


/*
Cuando nosotros estamos utilizando la palabra reservada de const para poder definir una variable, lo que
ocurre es que no, nos va a dejar cambiar el valor de esta variable que ah sido definida como constante
pero si podemos agregarle propiedades o quitarle propiedades a los objetos u arrays, no solo podemos
agregarlas y cambiar sus valores, si no que tambien podemos eliminar las propiedades que este ya tiene
para esto utilizamos la palabra reservada de "delete" y le indicamos la propiedad que queremeos eliminar
*/
//Ejemplo:

delete user.name;
delete user.guardar;
console.log(user);


/*
En conclusion cuando nosotros definimos una variable con la palabra reservada de "const" no podemos cambiarle
el valor a esta misma variable, pero si el valor que nosotros le asignamos es un objeto si podemos
cambiarle el valor a las propiedades de este objeto o tambien podemos agregarle mas propiedades o tambien
podemos quitarle, lo que no podemos hacer es que deje de ser un objeto
*/

/*por otra parte si nosotros quisieramos que no se pueda modificar este objeto que nosotros estamos creando utilizamos el metodo
de Object.freeze el cual hace que no se pueda modificar un objeto el cual alla sido creado, no dejaria
cambiar ni sus propiedades ni sus valores*/

// no podemos cambiar sus valores
//const user1 = Object.freeze({id: 1});

//Si le intentamos agregar una propiedad no lo permite pero si le intentamos cambiar el valor a una propiedad que ya existe como id en este caso, si lo permite esto con "seal" 
const user1 = Object.seal({id: 1});
user.name = 'Nico';
user.id = 2;
console.log(user1);