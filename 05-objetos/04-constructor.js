/*
para crear una funcion constructora basta, con que creemos una funcion, con la diferencia de que a esta el nombre
que le vamos a dar es del recurso que queremos que este cree, por ejemplo, nosotros queremos crear usuarios
el nombre que se le da a esta funcion es usuario
*/

// objeto que queremos crear: { id: 1, recuperarClave: funcito(){} }
function Usuario() { // crear funciones constructoras utilizamos Upper CamelCase o Pascal Case (por eso empieza en mayuscula "Usuario")
    this.id = 1; //nueva palabra reservada "this"
    /*cuando tenemos una propiedad en js y a esta le agregamos una función ya sea una funcion constructora
    o una factory function a estas dejamos de llamarles "funciones!" si no que de ahora en adelante les 
    comenzamos a llamar "metodos!", con lo cual un metodo vendria siendo una funcion que fue asignada
    a una propiedad de un objeto */
    this.recuperarClave = function () {
        console.log('Recuperando clave...')
    }
}
// si nosotros queremos crear un objeto de usuario no basta conque solo llamemos la funcion

//esto no funciona devuelve undefine porque la funcion de usuario no retorna nada 
// let usuario = Usuario();
// console.log(usuario);

//para crear un usuario debemos de utilizar otra palabra reservada la cual se llama "new"

let usuario = new Usuario();
console.log(usuario);

/*
porque nosotros si podemos crear usuarios u objetos utilizando la palabra reservada de new? 
funcionamiento de la palabra reservada new:
Cuando nosotros utilizamos la palabra reservada de new ocurren 4 cosas.
-la primera cosa que ocurre es que se crea un objeto literal del aire
-luego de crear este objeto literal del aire, lo que se hace es que se vincula el prototipo de la funncion
en este caso usuario con el objeto que se acaba de crear
-despues lo que ocurre es que el objeto vacio que se acaba de crear del aire se le asigna a la plabra
reservada de this, con lo cual this vendria a ser el objeto vacio que se creo con lo cual
thist = || (objeto vacio)
-y si luego la funcion de usuario no retorna nada, lo que hace es qu retorna de manera automatica this
*/

/*
con lo cual de una manera mas organizada
paso numero 1: se crea un objeto literal del aire
paso 2: se vincula el prototipo con el objeto que se acaba de crear del aire
paso3: despues se le asigna a this el objeto que acabamos de crear
paso4: y si esta funcion no retorna absolutamente nada entonces retorna "this"
*/