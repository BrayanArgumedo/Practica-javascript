//Personaje de TV
let nombre = "Tanjiro";
let anime = "Demond Slayer";
let edad = 16;

let personaje = {
    nombre: "Tanjiro",
    anime: "Demond Slayer",
    edad: 16,
};
console.log(personaje);
console.log(personaje.anime);
console.log(personaje['nombre']);

//sirve para odificar las propiedades
personaje.edad = 13;
let llave = 'edad'; //otro metodo de iterar propiedades
personaje[llave] = 16

//sirve para eliminar una propiedad
delete personaje.anime;

console.log(personaje)