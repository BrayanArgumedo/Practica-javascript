// for of
// remplaza a for pero para recorrer un Array de forma mas sencilla.}

/**
 * Crea una función que reciba un arreglo de números y devuelva la suma del menor y el mayor:
 */

let array = [2, 5, 7, 15, -5, -10, 55];
function sumaMenorMayor(arr){
    let menor = arr[0];
    let mayor = arr[0];
    for (numero of arr){
        // condición ? valor_si_verdadero : valor_si_falso
        menor = menor < numero ? menor : numero;
        mayor = mayor > numero ? mayor : numero;
    }
    return mayor + menor;
}
let resultado = sumaMenorMayor(array);
console.log(`La suma del menor y del mayor es: ${resultado}`); 

console.log("///////////separación///////////"); 

//uso del for of 
let array2 = ["perro", "gato","dragon","pez","tortuga"];
for(animales of array2){
    console.log(animales);
}

console.log("///////////separación2///////////");

// operadores ternarios
let edad = 18;         //condición    //si es verdadero     //si es falso
let eresMayorDeEdad = (edad >= 18) ? "Eres mayor de edad" : "Eres menor de edad";

let resultado2 = `tu edad es de ${edad} años, por lo tanto: ${eresMayorDeEdad}`;
console.log(resultado2);

console.log("///////////separación3///////////");

function suma(a, b){
    return a + b;
}
let resultado3 = suma(5, 10);
console.log(resultado3);

console.log("///////////separación4///////////");
/**
 * mostrar el monto de la propina y el total final.
 */
function propinaPorcentajeTotal(cuenta, propina){
    let montoPropina = (cuenta * propina).toFixed(2);
    let totalFinal = (cuenta + propina).toFixed(2);
    return `El monto de la propina es: $${montoPropina}, y el total final es: $${totalFinal}`;
}
let resultado4 = propinaPorcentajeTotal(100, 0.15);
console.log(resultado4);