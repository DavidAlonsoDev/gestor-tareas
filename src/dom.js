import { estado } from "./estado.js";
import { contarPendientes } from "./tareas.js";
import { alumnos, calcularMedia, contarAprobados } from "./notas.js";

export function render() {
    // const lista = document.getElementById(">#<lista");
    // (a) Consola: TypeError: Cannot read properties of null (reading 'replaceChildren'). Lista vacía.
    // (b) Línea 5: getElementById no lleva #.
    const lista = document.getElementById("lista");
    const resumen = document.querySelector("#resumen");

    // (a) Pantalla: solo queda visible la última tarea del array.
    // (b) Línea 16: lista.replaceChildren() está dentro del for, se borra en cada iteracion
    lista.replaceChildren();

    for (const tarea of estado.tareas) {
        // lista.replaceChildren();             MAL
        const li = document.createElement("li");
        li.textContent = tarea.texto;
        // if (tarea.completada = true) {
        // (a) Pantalla: todas las tareas salen tachadas y con opacidad reducida
        // (b) Linea 19: tarea.completada = true es una asignación no una comparación.
        if (tarea.completada) {
        li.classList.add("completada");
        }
        lista.append(li);
    }

    // resumen.textContent = `Tienes ${contarPendientes} tareas pendientes`;
    // (a) Pantalla: #resumen muestra la definición de la función en texto en lugar del número de tareas pendientes.
    // (b) Linea 29: se interpola contarPendientes sin llamarla con estado.tareas, por lo que se convierte en string su código.
    resumen.textContent = `Tienes ${contarPendientes(estado.tareas)} tareas pendientes`;
}

function crearTablaNotas(alumnosOrdenados) {
    const tabla = document.createElement("table");
    tabla.id = "tabla-notas";

    const thead = document.createElement("thead");
    const filaCabecera = document.createElement("tr");

    const thAlumno = document.createElement("th");
    thAlumno.textContent = "Alumno";

    const thNota = document.createElement("th");
    thNota.textContent = "Nota";

    filaCabecera.append(thAlumno, thNota);
    thead.append(filaCabecera);

    const tbody = document.createElement("tbody");

    for (const alumno of alumnosOrdenados) {
    const tr = document.createElement("tr");
    tr.classList.add(alumno.nota >= 5 ? "aprobado" : "suspenso");

    const tdNombre = document.createElement("td");
    tdNombre.textContent = alumno.nombre;

    const tdNota = document.createElement("td");
    tdNota.textContent = String(alumno.nota);

    tr.append(tdNombre, tdNota);
    tbody.append(tr);
    }

    tabla.append(thead, tbody);
    return tabla;
}

export function renderNotas() {
    const listaNotas = document.querySelector("#lista-notas");
    const contenedorTabla = document.querySelector("#contenedor-tabla-notas");
    const resumenNotas = document.querySelector("#resumen-notas");

    const ordenados = [...alumnos].sort((a, b) => b.nota - a.nota);

    if (listaNotas) {
        listaNotas.replaceChildren();
        for (const alumno of ordenados) {
            const li = document.createElement("li");
            li.textContent = `${alumno.nombre} — ${alumno.nota}`;
            li.classList.add(alumno.nota >= 5 ? "aprobado" : "suspenso");
            listaNotas.append(li);
        }
    }

    if (contenedorTabla) {
    contenedorTabla.replaceChildren(crearTablaNotas(ordenados));
    }

    const media = calcularMedia(alumnos);
    const aprobados = contarAprobados(alumnos);
    resumenNotas.textContent = `Media: ${media} · Aprobados: ${aprobados} de ${alumnos.length}`;
}