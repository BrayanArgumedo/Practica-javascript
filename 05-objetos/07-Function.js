function Punto(x,y){
    this.x = x;
    this.y = y;
    this.dibujar = function() {console.log('Dubujando...')}
}

//Metodo call de las funciones:
let punto = { z: 7 }; //creamos una variable llamada "punto" en minuscula, la cual va a ser igual a un objeto, y le añadimos una propiedad extra

//punto lo pasamos como primer argunento, y este pasa a remplazar a this dentro de la función punto.

Punto.call(punto, 1, 2) //this pasa a ser el objeto que le pasamos, y despues le indicamos los argumentos, a la funcion que estamos llamando con call

/*
cuando nosotros estamos llamando punto con el metodo de call, lo que ocurre es que la variable que nosotros
definimos antes la cual es un objeto y tiene la propiedad de "z", se lo pasa a la funcion de "Punto" (que es la
que se encuentra arriba) y this pasa a tomar el valor del objeto.
*/

/*
En resumen la funcion "call" nos permite poder llamar funciones las cuales, le podemos pasar el contexto 
de this, y asi poder aumentar los objetos que le estemos pasando (con esto nosotros podemos reutilizar
codigo, ya sea definiendo un objeto y se lo pasamos a otra funcion  y esta se encarga de extenderlo)
*/

/*
ademas de call tambien tenemos una funcion que se llama apply que hace lo mismo que call con la diferencia de que
todos los argumentos que le pasemos se los tenemos que entregar con la forma de un array
*/

// Punto.apply(punto, [1, 2])

console.log(punto);

/*
En conclusion, las funciones pueden ser creadas utilizando el constructor de function, sin embargo esto es 
mejor no utilizarlo, dado a que es mejor definir las funciones de la primera forma

y lo segundo es que existe un metodo llamado call y otro llamado apply, el cual nos permiten extender objetos
que allamos definido antes.
*/


//rehacemos este codigo pero utilizando el constructor de function
//no es recomentable utilizar este metodo.
// const Point = new Function('x','y',` this.x = x;
//     this.y = y;
//     this.dibujar = function() {console.log('Dubujando...')}
//     `);//le pasamos los argumentos que va a recivir el constructor 

// const p = new Point(1,2);
// console.log(p);