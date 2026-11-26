import "./style.css";
import { estado } from "./estado.js";
import { contarPendientes } from "./tareas.js";

// 1. Muestra los datos estructurados en la consola de DevTools
console.table(estado.tareas);


const h1 = document.querySelector("#app h1");
const resumen = document.querySelector("#resumen")

h1.textContent = "Gestor de tareas";
h1.classList.add("titulo");

function actualizarResumen() {
    const pendientes = contarPendientes(estado.tareas);
    resumen.textContent = `Tienes ${pendientes} tareas pendientes`;
}

actualizarResumen();

const lista = document.querySelector("#lista");
const textosDemo = ["Revisar apuntes", "Subir commit", "Probar endpoint"];

textosDemo.forEach((texto) => {
    const li = document.createElement("li");
    li.classList.add("demo");
    li.textContent = texto;
    lista.appendChild(li);
})

const itemsDemo = document.querySelectorAll("#lista li.demo");

itemsDemo.forEach((li) => {
    li.textContent = `- ${li.textContent}`;
})

// 1. No debemos poner el # cuando usamos la función getElementById()
const elementsList = document.getElementById("lista");
const elementsDemo = document.getElementsByClassName("demo");

// elementsList.forEach();
// elementsDemo.forEach();

Array.from(elementsDemo).forEach((li) => {
    li.textContent = li.textContent.replace("- ", "✓ ")
})

// 5. ¿Viva o estática?
// - HTMLCollection (getElementsByClassName): es VIVA
// - NodeList de querySelectorAll: es ESTÁTICA