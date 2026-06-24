const express = require('express');
const router = express.Router();
const cursoController = require('../controllers/cursoController');

router.get('/', cursoController.getCursos);           // GET /api/cursos
router.get('/:id', cursoController.getCursoById);     // GET /api/cursos/:id
router.post('/', cursoController.createCurso);        // POST /api/cursos
router.delete('/:id', cursoController.deleteCurso);   // DELETE /api/cursos/:id

module.exports = router;