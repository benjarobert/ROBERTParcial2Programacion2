const express = require('express');
const cors = require('cors');
require('dotenv').config();

const cursoRoutes = require('./routes/cursoRoutes');

const app = express();
const PORT = 3000;

app.use(cors()); 
app.use(express.json());

app.use('/api/cursos', cursoRoutes);

// ESTA ES LA FUNCIÓN QUE MANTIENE EL SERVIDOR ENCENDIDO
app.listen(PORT, () => {
    console.log(`🚀 Servidor Backend corriendo en http://localhost:${PORT}`);
});