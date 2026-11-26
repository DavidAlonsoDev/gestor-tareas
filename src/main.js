import "./style.css";
import { estado } from "./estado.js";
import { render } from "./dom.js"

// 1. Muestra los datos estructurados en la consola de DevTools
console.table(estado.tareas);

const h1 = document.querySelector("#app h1");

h1.textContent = "Gestor de tareas";
h1.classList.add("titulo");

render();