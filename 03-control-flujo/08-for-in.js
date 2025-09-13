/* for in nos sive para que nosotros podamos iterar las propiedades de un objeto, esto en tal caso
de que no conozcamos cuales son las propiedadse de dicho objeto, ya que estas podrian ser asignadas
en el tiempo de ejecución de una aplicación(caso hipotetico) */

let user = {
    id: 1,
    name: 'Brayan Argumedo',
    age: 25,
};

//Estructura for in:
/*declaramos una variable llamda prop o propiedad seguido de la palabra reservada "in" 
y seguido le indicamos cual es el objeto a cual queremos iterar sus popiedades en este casp "user"*/
for (let prop in user) {
    //lo que hace es mostrarnos el nombre de la propiedad seguido de su valor
    console.log(prop, user[prop]); 
}

/*for in para iterar elementos de un arreglo(no es recomendable es mejor el for of) 
pero es en tal caso de que nos encontremos con un codigo que tenga esto escrito: */

let animales = ['Gato', 'Perro', 'Dragón'];
for (let indice in animales){
    console.log(indice, animales[indice]);
}