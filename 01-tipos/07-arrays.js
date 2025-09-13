let animales = ['Chanchito','Pez'];
console.log(animales);
console.log(animales[0]);
animales[2] = 'Dragón';
console.log(animales);

animales[10] = 'Caballo'; //le pasamos un nuevo valor al array en la poscición 10 (la cual nos dice que tenemos un array de longitud 11 y nos dice que tenemos 7 espacios vacios.)
console.log(animales[7]); //intentamos imprimir la poscición el valor de la 7 del array (el cual se encuentra vacio e imprime valor ´indefinido´ porque en la poscición esta vacia)
console.log(typeof animales); //los arrays dentro de js se comportan como objetos, con lo cual popdemos acceder a las propiedades de estos de la siguiente manera:
console.log(animales.length); //es un metodo que devuelve la cantidad de elementos que se encuentran dentro del array en especifico
 
