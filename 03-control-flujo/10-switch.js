/*Nos permite indicar al codigo, explicitamente donde queremos que este se vaya dependiendo 
del valor que tiene una variable */
let accion = 'listar';

//Estructura del Switch:
switch (accion){
    case 'listar':  //indica donde queremos que caiga en el caso de que el valor que tiene la variable sea exactamente igual a lo que le indicamos
    console.log('Accion de listar'); // esta linea es la logica que nosotros queramos siempre y cuando la acción valga listar la indicamos en este apartado
        break; //siempre que redactemos el case hay que colocar siempre el break despues de este.

        /*cada que nosotros redactemos un case tenemos que colocar la palabra reservada de break al final,
        si no todo lo que viene despues del case es ejecutado independiente mente de si la palabra 
        vale o no vale eso */
    case 'guardar':
        console.log('Accion de guardar');
        break;
        default: // esta se ejecuta siempre y cuando no exista ningun case al cual la variable pueda corresponder
            console.log('Accion no reconocida');
}