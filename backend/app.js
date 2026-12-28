const express = require('express');
const cors = require('cors');
require('dotenv').config();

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

module.exports = app;