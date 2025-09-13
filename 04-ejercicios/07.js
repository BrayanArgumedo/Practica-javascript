/**
 * Crea un algoritmo que devuelva
 * el precio del producto mas el impuesto 
 */

function precioCompleto(precio, impuesto) {
    return(precio + precio * impuesto).toFixed(2);
}
let resultado = precioCompleto(19.90, 0.15);
console.log(resultado);