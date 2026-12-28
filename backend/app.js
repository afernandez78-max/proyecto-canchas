const express = require('express');
const cors = require('cors');
require('dotenv').config();

const canchaRoutes = require('./routes/canchaRoutes');
const reservaRoutes = require('./routes/reservaRoutes');
const errorHandler = require('./middleware/errorHandler');

const Cliente = require('./models/Cliente');
const Reserva = require('./models/Reserva');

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

app.get('/api/clientes', async (req, res, next) => {
    try {
        const clientes = await Cliente.find();
        res.status(200).json(clientes);
    } catch (error) {
        next(error);
    }
});

app.get('/api/estadisticas', async (req, res, next) => {
    try {
        const resumen = await Reserva.aggregate([
            {
                $group: {
                    _id: '$estado',
                    total: { $sum: 1 }
                }
            }
        ]);

        res.status(200).json(resumen);
    } catch (error) {
        next(error);
    }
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