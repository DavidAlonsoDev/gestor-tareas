export function contarPendientes(tareas) {
    return tareas.filter((tarea) => !tarea.completada).length;
}

export function contarCompletadas(tareas) {
    return tareas.filter((tarea) => tarea.completada).length;
}

export function agregarTarea(tareas, texto) {
    const nuevaTarea = {
        id: Date.now(), // Identificador único basado en marca temporal (milisegundos)
        texto,
        completada: false,
    };
    // Devolvemos un nuevo array con spread sin mutar el array original:
    return [...tareas, nuevaTarea];
}

export function toggleTarea(tareas, id) {
    return tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    );
}

export function borrarTarea(tareas, id) {
    return tareas.filter((tarea) => tarea.id !== id);
}

export function borrarCompletadas(tareas) {
    return tareas.filter((tarea) => !tarea.completada);
}