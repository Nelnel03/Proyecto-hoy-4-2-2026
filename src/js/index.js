// let nombre = "nelson";
// let edadUno = 17;
//  console.log("hola mi nombre es " + nombre + " y tengo " + edadUno + " años"); 
 


// let num1 = document.getElementById("num1"); 
// let boton = document.getElementById("boton");   
// boton.addEventListener("click", function() {
//     if (num1.value > 0) {
//         console.log("tu numero es positivo");

//     }
    
//     else if(num1.value < 0){
//         console.log("tu numero es negativo ");
//     }else{
//         console.log("tu numero es 0");
//     }   
// }); 


//////////////////////////////////////////////////////////////////////////////////


// let edad = document.getElementById("edad");
// let btn2 = document.getElementById("btn2");
// btn2.addEventListener("click", function() {
//     if (edad.value >= 65) {
//         console.log("eres adulto mayor");
//     }else if (edad.value >= 18) {
//         console.log("eres mayor de edad");
//     }else{
//         console.log("eres menor de edad");
//     }   
// });     


//////////////////////////////////////////////////////////////////////////////////




// let lista = [1,2,3,4,5,6,7,8,9,10];

// for (let index = 0; index < lista.length; index++) {
//     console.log(lista[index]);
// }       


// let caracteres = document.getElementById("caracteres");
// let btn3 = document.getElementById("btn3");
// btn3.addEventListener("click", function() {
//     console.log(caracteres.value.length);
// }); 


///////////////////////////////////////////////////////////////////////////


// let palabras = document.getElementById("palabras");
// let palabras2 = document.getElementById("palabras2");
// let btn4 = document.getElementById("btn4");
// btn4.addEventListener("click", function() {
//     if (palabras.value === palabras2.value) {
//         console.log("las palabras son iguales");
//     }else{
//         console.log("las palabras son diferentes");
//     }      
// }); 

// btn4.addEventListener("click", function() {
//    if (palabras.value.length > palabras2.value.length) {
//     console.log("la primera palabra es mas larga");
//    } else {
//     console.log("la segunda palabra es mas larga");
//    }
// }); 



///////////////////////////////////////////////////////////////////////////




// let contraseña = document.getElementById("contraseña");
// let btn5 = document.getElementById("btn5");
// btn5.addEventListener("click", function() {
//     if (contraseña.value.length >= 12) {
//         console.log("la contraseña es muy segura");
//     }else if (contraseña.value.length >=8) {
//         console.log(" la contraseña es aceptable");
//     }else{
//        alert("la contraseña es muy insegura")
//     }      
// }); 




/////////////////////////////////////////////////////////////////////7




// let texto = document.getElementById("texto");
// let btn6 = document.getElementById("btn6");
// btn6.addEventListener("click", function() {
//     if (texto.value === "") {
//         alert("ERROR: escribe algo antes de enviar")
//     }else{
//         console.log(texto.value + " es un texto valido");
        
//     }      
// });     

// btn6.addEventListener("click", function() {
//     if (texto.value.length >= 10) {
//        console.log("tu texto es muy largo");
       
//     }else if (texto.value.length >= 5) {
//         console.log("tu texto es aceptable");
//     }else{
//         console.log("tu texto es muy corto");
//     }      
// });     

//////////////////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////



// let numeroSecreto = Math.floor(Math.random() * 101);

// let numeroX = document.getElementById("numeroX");

// let btn7 = document.getElementById("btn7");

// btn7.addEventListener("click", function() {
//     if (numeroX.value > numeroSecreto) {
//         console.log("tu numero es mayor al numero secreto");
//     }else if (numeroX.value < numeroSecreto) {
//         console.log("tu numero es menor al numero secreto");
//     }else{
//         console.log("tu numero es el numero secreto");
//     }      
// });     


////////////////////////////////////////////////////////////////////////////////////////////////////////

let palabrasPalindromas = document.getElementById("palabrasPalindromas");
let btn8 = document.getElementById("btn8");
btn8.addEventListener("click", function() {
    if (palabrasPalindromas.value === palabrasPalindromas.value.split("").reverse().join("")) {
        console.log("la palabra es palindroma");
    }else{
        console.log("la palabra no es palindroma");
    }      
});     




