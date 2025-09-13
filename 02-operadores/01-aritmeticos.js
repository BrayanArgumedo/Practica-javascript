//los operadores aritmeticos en js los utilizamos para poder realizar operaciones matematicas.
//declaratión:
let a = 5;
let b = 7;

//expresion:
// console.log(a + b, 'adicion'); // el simbolo "+" coresponde al operador aritmetico de "adición"
// console.log(a - b, 'resta'); //resta
// console.log(a * b, 'multiplicacion'); //multiplicación
// console.log(a / b, 'division'); //División
// console.log(a % b,'modulo' ); //módulo(lo que sobra de una división)
// console.log(a ** b, 'potencia'); //potencia (quiere decir que "a" va a estar elevado a "b")

//incrementar
console.log(++a); //incrementa el valor de "a" en 1 es decir que de 5 pasa a 6 y lo imprime, el operadore de incrementar es "++"
console.log(a++); //imprime el valor de a en este caso es 6 y le suma 1 quedando 7
console.log(a);

//decrementar
//para decrementar es igual si se quiere restar un numero, solo permite disminuir el valor de "a" en 1
console.log(--a); //de 7 pasa a 6
console.log(a--); // y de 6 a 5 esto teniendo en cuenta el resultado del incremento anterior
console.log(a);