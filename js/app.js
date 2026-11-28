//Parte1. Declaracion de Variables y Tipos de Datos
//Ejercicio 1:
/*
let nombre = "Ana";
let edad = 31;
let carrera = "Ingenieria de Sistemas";
let promedio = 91;

console.log(`Nombre: ${nombre}`);
console.log(`Edad: ${edad}`);
console.log(`Carrera: ${carrera}`);
console.log(`Promedio: ${promedio}`);
*/

//Ejercicio 2:
/*
let nombre = prompt("Ingrese su nombre: ");
let ciudad = prompt("Ingrese su ciudad: ");
let edad = prompt("Ingres su edad: ");

console.log("Bienvenido "+nombre);
console.log("Tu ciudad es "+ciudad);
console.log("Tu edad es "+edad);
*/

//Ejercicio 3:
/*
let a = 5;
let b = 10;
if(a == b){
    console.log("Son iguales");
}
else if(a > b){
    console.log("El primero es mayor");
}
else
    console.log("El segundo es mayor");

*/

//Ejercicio 4
/*
let edad = Number(prompt("Ingrese su edad: "));
if(edad >= 18){
    console.log("Mayor de edad");
}
else
    console.log("Menor de edad");

//Ejercicio 5 

let nota = Number(prompt("Ingrese nota: "));
*/
/*
if(nota >= 90){
    console.log("Excelente");
}
else if(nota >= 70){
    console.log("Bueno");
}
else if(nota >= 51){
    console.log("Regular");
}
else
    console.log("Reprobado");
*/

//Ejercicio 6
/*
let opcion = Number(prompt("Ingrese opcion"))

switch(opcion){
case 1:
console.log("Enero");
break;

case 2:
console.log("Febrero");
break;

case 3:
console.log("Marzo");
break;

case 4:
console.log("Abril");
break;

case 5:
console.log("Mayo");
break;

default:
console.log("Opcion invalida");

}
*/
//Ejercicio 7
/*
for(let i = 1; i<=20; i++){
    console.log(i);
}
*/
//Ejercicio 8
/*
for(let i = 1; i<=50; i++){
    if(i % 2 == 0){
        console.log(i);
    }
}
*/
//Ejercicio 9
/*
let contador = 20;
while(contador >= 1 ){
    console.log(contador);
    contador--;
}
*/
//Ejercicio 10
/*
let contraseña = Number(prompt("Ingrese contraseña: "))

while(contraseña !== 1234){
    contraseña = Number(prompt("Ingrese contraseña: "));
}
console.log("Contraseña correcta !!!");
*/
//Ejercicio 11
/*
function mostrarInstituto(){
    console.log("Instituto Incos");
}
mostrarInstituto();
*/

//Ejercicio 12
/*
let nombre = prompt("Ingrese nombre: ");
function mostrarNombre(nombre){
    return nombre;
}
let mostrar = mostrarNombre(nombre);
console.log(nombre);
*/
//Ejercicio 13
/*
function sumar(a,b){
    return a + b;
}
console.log(sumar(10,50));
*/

//Ejercicio 14 
/*
function calcularArea(base, altura){
    return (base*altura)/2;
}
console.log(calcularArea(5,5));
*/

//Ejercicio 15
