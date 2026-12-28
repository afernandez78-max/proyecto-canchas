const express = require('express');
const cors = require('cors');
require('dotenv').config();

const canchaRoutes = require('./routes/canchaRoutes');
const reservaRoutes = require('./routes/reservaRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL
}));

app.use(express.json());

app.get('/api', (req, res) => {
    res.status(200).json({
        mensaje: 'API de canchas funcionando'
    });
});

app.use('/api/canchas', canchaRoutes);
app.use('/api/reservas', reservaRoutes);

app.use((req, res) => {
    res.status(404).json({
        mensaje: 'Ruta no encontrada'
    });
});

app.use(errorHandler);

module.exports = app;