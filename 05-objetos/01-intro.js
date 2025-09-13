//podemos utilizar los objetos para agrupar todos estos datos dentro de un mismo objeto
// let email = 'argumedo@gmail.com';
// let name = 'Brayan';
// let direccion = {
//     calle: 'Queen st',
//     numero: 15,
// }

// creamos un objeto:
let user = {
    email: 'argumedo@gmail.com',
    name: 'Brayan',
    direccion: { //podemos colo car objetos dentro de objetos (la propiedad de direccion almacena un objeto que se encuentra dentro del objeto de user)
        calle: 'Queen st',
        numero: 15,
    },
    activo: true, //asignamos propiedad tipo bolean
    /*sirve para situaciones como esta donde tenemos una propiedad la cual se llama "recuperarClave" 
    y si le colocamos nuevamente el nombre a la funcion seria redundante,
    por ende solo colo camos function y declaramos unua funcion anonima */
    recuperarClave: function () { //le asignamos una funcion (colocar una funcion sin nombre se conoce como "funcion anonima")
        console.log('Recuperando clave...');
    }, 
   
}
/*
A este estilo de programacion donde nosotros tomamos datos que se encuentran relacionados entre si como,
el email del usuario, su nombre direccion, calle, numero, si se encuentra activo y tambien acciones que se 
pueden realizar con este objeto como el de recuperar la contraseña, actualizar el mismo usuario,
enviar una invitacion a otro usuario y asi sucesivamente se conoce como "Programacion orientada a objetos"(POO)
o (OOP (object oriented programing)) se refiere a lo mismo, a encapsular datos que son comunes entre si
al igual que comportamientos dentro de una variable que en este caso es un objeto. 
*/