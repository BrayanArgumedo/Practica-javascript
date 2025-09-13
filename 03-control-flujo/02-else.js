let edad = 12;

//el codigo se evualua de arriba hacia abajo y la primera condición que se cumpla es la que se va a ejecutar. y el resto seran ignoradas

//Ejemplo si el usuario tiene 18 años se imprime la primera (if) que muestra que el usuario es mayor de edad y se ignoran las demas lineas
//Por otra parte si tiene 16 se ignoran la primera linea y se imprime el "if else" 
// y si el usuario es menor a 13 (ejemplo tiene 12) se ignoran las 2 primeras lineas y se imprime el "else".
if (edad > 17){ //si esta condición se cumple se ejecuta este bloque de codigo
    console.log('Usuario mayor de edad');
} else if (edad > 13){ // si queremos agregar otra condición utilizamos "else if"
    console.log('Usuario necesita estar acompañado de sus padres');
} else{ // si la condición anterior del if no se cumple se ejecuta el bloque de codigo del else
    console.log('Usuario es menor de edad, No puede ingresar'); 
}