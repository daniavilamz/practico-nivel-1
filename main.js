// Actividad 1 - inicial
let nombre1 = "Daniel";
let apellido1 = "Avila";
let nombre2 = "Ignacio";
let apellido2 = "Blanco";
console.log(nombre1 + " " + apellido1);
console.log(nombre2 + " " + apellido2);

// Actividad 2 - ingreso de datos
let Nombre = prompt("Ingrese su nombre")
let Apellido = prompt("Ingrese su apellido")
alert("Hola, " + Nombre + " " + Apellido);

// Actividad 3 - suma de valores
let numero1 = Number(prompt("Ingrese el numero"));
let numero2 = Number(prompt("Ingrese el otro numero"));
let resultado = numero1 + numero2;
alert("El resultado de la suma es: " + resultado);

// Actividad 4 - cálculo triple
let numero = Number(prompt("Ingrese el valor del numero que desea calcular"));
let numerotriple = numero * 3;
console.log("El triple de este numero es: " + numerotriple);

// Actividad 5 - contar caracteres
let texto=prompt("Ingrese un texto");
alert("El texto que ingreso tiene " + texto.length + " caracteres");

// Actividad 7 - número par o impar
let num = Number(prompt("Ingrese un numero"))
if (num % 2 == 0) {
    alert("El numero que ingreso es par");
} else {
    alert("El numero que ingreso es impar");
}

// Actividad 8 - lista de frutas

let ensaladaDeFrutas =  ["Tomate", "Mandarina", "Banana"];
console.log("Las frutas que hay en la ensalada de frutas son:")
for (let i = 0; i < ensaladaDeFrutas.length; i++) {
    console.log("La numero " + (i+1) + ": " + ensaladaDeFrutas[i])
}

// Actividad 9 - dados y contador

function tirarDados() {
    let numdado = Math.floor(Math.random() * 6) + 1;
    console.log("El numero que le ha salido es: " + numdado)
}

let click = 0;

 function contadorDeClick(){
    
    click = 1 + click;
    console.log("El numero de clicks dados: " + click)
 }

 // Actividad 10 - objeto de tareas
 let toDoList = {
    "tipo de tarea": "Compras",
    dia: "Jueves",
    productos:  ["Pizzeta", "Yeso", "Servilletas", "Tomate"],
    "cantidad de productos": 4,
    estado: "pendiente",
    notificacion: function(){
        alert("Esta tarea tiene una prioridad urgente!")
    }
 };

 console.log(toDoList.dia);
 console.log(toDoList["tipo de tarea"]);
 console.log(toDoList["cantidad de productos"]);
 toDoList.notificacion();
