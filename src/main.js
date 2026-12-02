import "./style.css";
import { estado } from "./estado.js";
import { agregarTarea, toggleTarea, borrarTarea, borrarCompletadas } from "./tareas.js";
import { render } from "./dom.js";

// 1. Pintamos la vista inicial
render();

// 2. Primer evento: botón de modo oscuro

function cambiarTema() {
    document.body.classList.toggle("oscuro");
    if (document.body.classList.contains("oscuro")) {
        btnTema.textContent = "☀️ Modo claro";
    } else {
        btnTema.textContent = "🌙 Modo oscuro";
    }
}

const btnTema = document.querySelector("#btn-tema");
btnTema.addEventListener("click", cambiarTema);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("oscuro")) {
        cambiarTema();
    }
});

// 3. Interceptamos el envío del formulario para crear tareas
const form = document.querySelector("#form-tarea");
const input = document.querySelector("#input-tarea");
const errorForm = document.querySelector("#error-form")

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const texto = input.value.trim();
    if (!texto) {
        errorForm.textContent = "Escribe una tarea antes de añadir.";
        input.focus();
        return;
    }

    if (estado.tareas.some(t => t.texto.toLowerCase() === texto.toLowerCase())) {
        errorForm.textContent = "Esta tarea ya existe.";
        return;
    }

    errorForm.textContent = '';
    estado.tareas = agregarTarea(estado.tareas, texto);
    input.value = "";
    input.focus();
    render();
});

// 4. Delegación de eventos sobre la lista para completar y borrar
const lista = document.querySelector("#lista");

lista.addEventListener("click", (e) => {
    const boton = e.target.closest("button[data-accion]");
    if (!boton) return;

    const li = boton.closest("li");
    const id = Number(li.dataset.id);
    const accion = boton.dataset.accion;

    if (accion === "toggle") {
        estado.tareas = toggleTarea(estado.tareas, id);
        render();
    } else if (accion === "borrar") {
        estado.tareas = borrarTarea(estado.tareas, id);
        render();
    }
});

// 5. Botón borrar completadas

const btnLimpiar = document.getElementById("btn-limpiar");
btnLimpiar.addEventListener("click", (() => {
    estado.tareas = borrarCompletadas(estado.tareas);
    render();
}));