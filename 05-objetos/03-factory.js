// nos permite poder crear objetos de una manera sencilla y no repetitiva

// let user = {
//     id: 1,
//     email: 'argumedo@gmail.com',
//     name: 'Brayan',
//     activo: true,
//     recuperarClave: function (){
//         console.log('Recuperando clave...');
//     }
// }

// creamos otro usuario y le cambiamos los datos
//si seguimos creando usarios asi el codigo se vuelve repetitivo para esto utilizamos las factory functions que nos ayudan a no tener un codigo tan repetitivo
// let user1 = {
//     id: 2,
//     email: 'nico@gmail.com',
//     name: 'Nico',
//     activo: false,
//     recuperarClave: function (){
//         console.log('Recuperando clave...');
//     }
// }

//las factory functions tienen que utilizar como convencion las camelcase
function crearUsuario (name, email){ //ahora podemos recibir el emaail y el nombre como parametros en esta funcion
    return {
        // id: 1, (eliminamos el id)
        email, // si tenemos una variable que su nombre es igual a la propiedad podemos prescindir esto y dejarlo solamente así
        //esto es lo mismo a que nosotros hagamos "email: email"
        name,
        activo: true,
        recuperarClave: function (){
            console.log('Recuperando clave...');
        }
    }
}

// Para nosotros poder utilizar esta funcion y asi poder crear objetos de usuario hacemos lo siguiente:

let user1 = crearUsuario ('Brayan','argumedo@gmail.com') //remmplazamos los parammetros por los datos que necesitemos
let user2 = crearUsuario ('Nico','nico@gmail.com') //para crear multiples usuarios, hacemos lo mismo
console.log(user1, user2);//imprimimos ambos usuarios en la consola

/*
de esta forma podemos crear objetos que tengan exactamente la misma estructura en cuanto a sus propiedades,
pero si necesitamos que sus valores cambien le podemos pasar los valores de las propiedades como argumentos
a las opciones.
*/