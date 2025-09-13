/**
 * crea una funcion que devuelva un array de objetos
 * en base a pares
 */

let pares = [
    [1, {id : 1, name: "Nicolas"}],
    [2, {id : 2, name: "Juan"}],
    [3, {id : 3, name: "Pedro"}]
];

let array = [{
    id: 1,
    name: "Nicolas",
}, {
    id: 2,
    name: "Juan",
}, {
    id: 3,
    name: "Pedro",
}];

function toCollection(arr){
    let collection = [];
    for (idx in arr){
        let elemento = arr[idx];
        collection[idx] = elemento[1];
        collection[idx].id = elemento[0];
    }
    return collection;
}
let resultado = toCollection(pares);
console.log(resultado);