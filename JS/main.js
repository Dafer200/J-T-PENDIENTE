// js/main.js
let tareas = [];
let id = 1;

function agregar() {
    const texto = document.getElementById('tarea').value;
    const prioridad = document.getElementById('prioridad').value;

    if (!texto) return;

    tareas.push({
        id: id++,
        texto: texto,
        prioridad: prioridad,
        realizada: false
    });

    document.getElementById('tarea').value = '';
    document.getElementById('tarea').focus();
    actualizar();
}

function completar(id) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea) {
        tarea.realizada = true;
        actualizar();
    }
}

function eliminar(id) {
    tareas = tareas.filter(t => t.id !== id);
    actualizar();
}

function actualizar() {
    const pendientesDiv = document.getElementById('lista-pendientes');
    const realizadasDiv = document.getElementById('lista-realizadas');

    pendientesDiv.innerHTML = '';
    realizadasDiv.innerHTML = '';

    let contPendientes = 0;
    let contRealizadas = 0;

    tareas.forEach(t => {
        const div = document.createElement('div');
        div.className = `tarea ${t.prioridad.toLowerCase()}`;

        if (t.realizada) {
            // Tarea realizada - solo texto tachado
            div.classList.add('realizada');
            div.textContent = `${t.texto} – Prioridad: ${t.prioridad}`;
            realizadasDiv.appendChild(div);
            contRealizadas++;
        } else {
            // Tarea pendiente - con botones
            div.innerHTML = `
                ${t.texto} – Prioridad: ${t.prioridad}
                <button onclick="completar(${t.id})" style="margin-left: 10px;">Completar</button>
                <button onclick="eliminar(${t.id})">Eliminar</button>
            `;
            pendientesDiv.appendChild(div);
            contPendientes++;
        }
    });

    document.getElementById('pendientes').textContent = contPendientes;
    document.getElementById('realizadas').textContent = contRealizadas;
}

// Permitir agregar con Enter
document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('tarea').addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            agregar();
        }
    });
    actualizar();
});