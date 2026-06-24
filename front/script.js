const API_URL = 'http://localhost:3000/api/cursos';
let cursosGlobal = []; // Variable global para guardar cursos y poder filtrarlos (Punto Extra)
let mostrandoSoloActivos = false;

// Al cargar la página, buscamos los cursos
document.addEventListener('DOMContentLoaded', obtenerCursos);

// GET: Obtener datos
async function obtenerCursos() {
    try {
        const respuesta = await fetch(API_URL);
        const cursos = await respuesta.json();
        cursosGlobal = cursos; // Guardamos en memoria
        renderizarCursos(cursosGlobal);
    } catch (error) {
        console.error('Error al obtener la API:', error);
    }
}

// Manipulación del DOM para mostrar tarjetas
function renderizarCursos(arregloCursos) {
    const container = document.getElementById('cursosContainer');
    container.innerHTML = ''; // Limpiar pantalla

    arregloCursos.forEach(curso => {
        const card = document.createElement('div');
        // Si el curso no está activo, le agregamos la clase 'inactivo' para que cambie su diseño (CSS)
        card.className = `curso-card ${curso.Activo ? '' : 'inactivo'}`;

        card.innerHTML = `
            <h4>${curso.Nombre}</h4>
            <p><strong>Categoría:</strong> ${curso.Categoria}</p>
            <p><strong>Duración:</strong> ${curso.Duracion} hs</p>
            <p><strong>Cupos:</strong> ${curso.CuposDisponibles}</p>
            <p>Estado: <span class="badge ${curso.Activo ? 'activo' : 'inactivo'}">
                ${curso.Activo ? 'Activo' : 'Inactivo'}
            </span></p>
            <button class="btn-eliminar" onclick="eliminarCurso(${curso.Id})">🗑️ Eliminar</button>
        `;
        container.appendChild(card);
    });
}

// POST: Registrar nuevo curso
document.getElementById('cursoForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const nuevoCurso = {
        nombre: document.getElementById('nombre').value,
        categoria: document.getElementById('categoria').value,
        duracion: parseInt(document.getElementById('duracion').value),
        cuposDisponibles: parseInt(document.getElementById('cuposDisponibles').value),
        activo: document.getElementById('activo').checked
    };

    try {
        const respuesta = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nuevoCurso)
        });

        const data = await respuesta.json();
        const mensajeEl = document.getElementById('mensaje');

        if (respuesta.ok) {
            mensajeEl.style.color = 'green';
            mensajeEl.innerText = '✅ Curso registrado exitosamente.';
            document.getElementById('cursoForm').reset();
            obtenerCursos(); // Recargamos el listado
        } else {
            mensajeEl.style.color = 'red';
            mensajeEl.innerText = '❌ Error: ' + data.error;
        }
    } catch (error) {
        console.error('Error al guardar:', error);
    }
});

// DELETE: Eliminar curso
async function eliminarCurso(id) {
    if(!confirm('¿Estás seguro de que deseas eliminar este curso?')) return;

    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if(respuesta.ok) {
            alert('Curso eliminado');
            obtenerCursos(); // Recargamos el listado
        }
    } catch (error) {
        console.error('Error al eliminar:', error);
    }
}

// PUNTO EXTRA (+1): Filtro para mostrar únicamente activos
document.getElementById('btnFiltro').addEventListener('click', () => {
    mostrandoSoloActivos = !mostrandoSoloActivos; // Alternar estado
    const btn = document.getElementById('btnFiltro');

    if (mostrandoSoloActivos) {
        btn.innerText = 'Mostrar Todos los Cursos';
        btn.style.backgroundColor = '#e67e22'; // Naranja para destacar
        const cursosFiltrados = cursosGlobal.filter(curso => curso.Activo === true);
        renderizarCursos(cursosFiltrados);
    } else {
        btn.innerText = 'Mostrar Solo Activos';
        btn.style.backgroundColor = '#7f8c8d'; // Volver al gris
        renderizarCursos(cursosGlobal); // Mostrar todos
    }
});