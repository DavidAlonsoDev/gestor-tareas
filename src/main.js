import "./style.css";
import { estado } from "./estado.js";
import { render, renderNotas } from "./dom.js"

// 1. Muestra los datos estructurados en la consola de DevTools
console.table(estado.tareas);

const h1 = document.querySelector("#app h1");

h1.textContent = "Gestor de tareas";
h1.classList.add("titulo");

render();
renderNotas();

/*
const lista = document.querySelector("#lista");

const vivos = document.getElementsByClassName("prueba");
const foto = document.querySelectorAll(".prueba");
console.log("A:", vivos.length, foto.length);

const li = document.createElement("li");
li.className = "prueba";
li.textContent = "<b>Nueva</b>";
lista.append(li);
console.log("B:", vivos.length, foto.length);

const h11 = document.querySelector("h1");
h11.innerHTML = "<em>Gestor</em>";
console.log("C:", h11.textContent, h11.children.length);

console.log("D:", document.getElementById("#lista"));

// A 0 0 
// B 1 0
// C Gestor 1
// D null

*/

