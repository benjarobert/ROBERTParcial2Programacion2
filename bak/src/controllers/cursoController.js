const { getConnection, sql } = require('../config/db.js');

// 1. GET: Obtener todos los cursos
const getCursos = async (req, res) => {
    try {
        const pool = await getConnection();
        const result = await pool.request().query('SELECT * FROM Cursos');
        res.json(result.recordset);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener cursos', error: error.message });
    }
};

// 2. GET por ID: Obtener un curso específico
const getCursoById = async (req, res) => {
    try {
        const { id } = req.params; // Sacamos el ID de la URL
        const pool = await getConnection();
        const result = await pool.request()
            .input('Id', sql.Int, id)
            .query('SELECT * FROM Cursos WHERE Id = @Id');
        
        if(result.recordset.length === 0) {
            return res.status(404).json({ mensaje: 'Curso no encontrado' });
        }
        res.json(result.recordset[0]);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el curso', error: error.message });
    }
};

// 3. POST: Registrar un curso
const createCurso = async (req, res) => {
    const { nombre, categoria, duracion, cuposDisponibles, activo } = req.body;

    if (!nombre || !categoria || duracion === undefined || cuposDisponibles === undefined) {
        return res.status(400).json({ mensaje: 'Faltan campos obligatorios' });
    }

    try {
        const pool = await getConnection();
        await pool.request()
            .input('Nombre', sql.NVarChar, nombre)
            .input('Categoria', sql.NVarChar, categoria)
            .input('Duracion', sql.Int, duracion)
            .input('CuposDisponibles', sql.Int, cuposDisponibles)
            .input('Activo', sql.Bit, activo ? 1 : 0)
            .query('INSERT INTO Cursos (Nombre, Categoria, Duracion, CuposDisponibles, Activo) VALUES (@Nombre, @Categoria, @Duracion, @CuposDisponibles, @Activo)');
        
        res.status(201).json({ mensaje: 'Curso creado con éxito' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear curso', error: error.message });
    }
};

// 4. DELETE: Eliminar un curso
const deleteCurso = async (req, res) => {
    try {
        const { id } = req.params;
        const pool = await getConnection();
        const result = await pool.request()
            .input('Id', sql.Int, id)
            .query('DELETE FROM Cursos WHERE Id = @Id');
        
        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({ mensaje: 'Curso no encontrado para eliminar' });
        }
        res.json({ mensaje: 'Curso eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar', error: error.message });
    }
};

module.exports = { getCursos, getCursoById, createCurso, deleteCurso };