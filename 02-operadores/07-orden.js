//el orden en el cual se van a ejecutar los operadores, tienen su propio orden de ejecución
/*por ende si necesitamos especificar un orden, en el cual se tiene que ejecutar alguna evaluación, 
agregamos el abre y cierra parentesis al rededor de la operación que queremos que se ejecute primero*/ 
// let resultado = 8/2*(2+2);//se tiene que añadir el simbolo de multiplicación antes del parentesis: " * " debe dar 16
let resultado = 8/(2*(2+2)); //Cambiamos el orden en el que se ejecuta para que de 1
console.log(resultado); 
