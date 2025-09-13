//base decimal: se conoce como base decimal porque los numeros estan formados por 10 caracteres(son los que conocemos nosotros)
//decimal: 0,1,2,3,4,5,6,7,8,9 //caracteres con los cuales podemos representar numeros

//binario: 0,1 //caracteres con los cuales podemos representar numeros

// bit: es un dijito en binario es decir que puede tener el valor de: 0 1 
// Byte: es la combinación de 8 bits (en un byte se pueden almacenar caracteres, numeros, simbolos o valores numericos)
// Byte: se representa con 8 bits: 00000000 si almacenamos un numero este tendria el valor de -> 0
// Byte: 00000001 -> 1
// Byte: 00000010 -> 2
// Byte: 00000011 -> 3
// Byte: 00000100 -> 4
// Byte: 00000101 -> 5
// Byte: 00000110 -> 6

//estos son los numeros representados con codigo binario

//el operador logico de bitwise utiliza la base binaria de los numeros para operar

//operador de OR en bitwise: " | " 

console.log(1 | 3); // 00000011 (devuelve el valor de 3)
console.log(1 | 4); // 00000101 (devuelve el numero 5)
/* no selecciona entre los 2 valores lo que hace es tomar la cadena de Byte
y crea un nuevo byte enbase a si uno de los 2 dijitos contiene un 1 dentro de la cadena*/
console.log(3 | 5); // 00000111 (devuelve el numero 7)

// operador de AND en bitwise " & "
//ambos bits deben ser de 1 para que marque como un 1

console.log(1 & 3); // 00000001 //devuelve el valor de 1
console.log(1 & 4); // 00000000 //devuelve el valor de 0
console.log(3 & 5); // 00000001 //devuelve el valor de 1