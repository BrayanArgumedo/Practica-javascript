/**
 * Crear un algoritmo que devuelva la cantidad de números
 * positivos de un array.
 */

let array = [2, 5, 7, 15, -5, -100, 55];

function cuantosPositivos(arr) {
    let cantidad = 0;
    for  (elementos of arr){
        if (elementos > 0) {
            cantidad++;
        }
    }
    return cantidad;
}

let resultado = cuantosPositivos(array);
console.log(`La cantidad de números positivos es: ${resultado}`);