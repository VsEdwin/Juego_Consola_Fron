// console.log("Hola mundo desde Webpack");
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// import Main from "./Main.js";
// import {mostrar_alerta, mostrar_consola} from "./metodos.js";

// class Persona extends Main{
//     #nombre;
//     #apellido;
//     #edad; 
//     #sexo
//     constructor(nombre, apellido, edad, sexo){
//         super();
//         this.#nombre = nombre;
//         this.#apellido = apellido;
//         this.#edad = edad; 
//         this.#sexo = sexo;
//     }

//     setNombre(nombre){
//         this.#nombre = nombre;
//     }

//     setApellido(apellido){
//         this.#apellido = apellido;
//     }

//     setEdad(edad){
//         this.#edad = edad;
//     }

//     setSexo(sexo){
//         this.#sexo = sexo;
//     }
//     getNombre(){
//         return this.#nombre;
//     }
//     getApellido(){
//         return this.#apellido;
//     } 
//     getEdad(){
//         return this.#edad;
//     }
//     getSexo(){
//         return this.#sexo;
//     }
//     mostrar(){
//         console.log(`
//             Nombre:${this.#nombre},
//             Apellido:${this.#apellido},
//             Edad:${this.#edad},
//             Sexo:${this.#sexo}
//             `);
//             this.#saludar();
//         }
    
//     #saludar(){
//         console.log("Hola")
//     }    
// }

// let persona1 = new Persona("Edwin","Villegas",21,"Masculino");
// persona1.mostrar();
// persona1.setNombre("test");
// persona1.mostrar_info();
// // let objeto = new Main();
// // objeto.mostrar_info();
// mostrar_alerta();
// mostrar_consola(); 

let naruto = 1000;
let pain = 1000;

const ataqueNaruto = () => {
    naruto -= 400;
    console.log(`Naruto Ataca! Vida naruto 1: ${naruto}`);
}

const ataquePain = () => {
    pain -= 400;
    console.log(`Pain Ataca! Vida pain 1: ${pain}`);
}

while(naruto > 0 && pain > 0){
    ataqueNaruto();
    if(pain <= 0){
        console.log("Naruto Gana");
        break;
    }
    ataquePain();
    if(naruto <= 0){
        console.log("Pain Gana");
        break;
    }
}