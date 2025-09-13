/*
Js es naturalmente un lenguaje dinamico, lo que quiere decir que los objetos se les pueden ir 
agregando o quitando propiedades, solamente con instruirse, esto puede presentar un problema si estamos
intentando acceder a una propiedad en particular, y esta por alguna razon ah sido eliminada 
*/

//como listar las propiedades de un objeto que podrian haber sido creadas de manera dinamica 
const punto = {
    x:10,
    y:5,
    //los metodos tambien los podemos definir de estamanera(sin el function como este ejemplo:  dibujar function() {} )
     dibujar() { 
        console.log('dibujando')
    }
};

//preguntamos si este objeto tiene alguna propiedad en particular, dado a que alguien podria haberla eliminado (ejemplo hipotetico)
// delete punto.dibujar;
//de esta forma utilizando la instrucción de "in", podemos verificar si es que un objeto tiene alguna propiedad o metodo en particular
if ('dibujar' in punto) { //estamos preguntando, si existe una propiedad de nombre dibujar dentro del objeto punto
    punto.dibujar(); //de ser asi ejecutamos el metodo de dibujar
} 
//let keys = Object.keys(punto) //es lo mismo que lo de abajo
//console.log(Object.keys(punto)); //nos devuelve un array con las propiedades del objeto

//con esto mismo podemos acceder a listar los valores de todas las propiedades de un objeto.

//van a existir momentos en que nosotros queramos acceder a la llave junto con el valor que es lo mismo que hacemos aca:
//funcionalidad vieja
for (let llave of Object.keys(punto)){
    console.log(llave, punto[llave]);
}
/*
podemos utilizar la palabra reservada de of debido a que el: Object.keys(punto) nos devuelve un array
(con of podemos iterar un array)
*/

//Existe otro metodo dentro de Js que nos permite acceder a exactamente lo mismo que lo anterior:
//funcionalidad vieja
for(entry of Object.entries(punto)){
    console.log(entry);
}

/*
esto nos devuelve el PAD, el nombre de la propiedad seguido del valor que este contiene, el cual
lo entrega en formato de un array, esto nos sirve para acceder a las propiedades de un objeto cuando
nosotros no conocemos sus propiedades
*/
/*
el constructor de object tiene metodos, cuando un constructor en JS tiene metodos a estos se les llaman
metodos de clase o metodos estaticos  
*/
//funcionalidad Nueva
for ( let llave in punto){
    console.log(llave, punto[llave]);
}