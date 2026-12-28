require('dotenv').config();

const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Conexion exitosa con MongoDB');

        app.listen(PORT, () => {
            console.log(`Servidor ejecutandose en http://localhost:${PORT}`);
        });
    })
    .catch(error => {
        console.error('Error de conexion con MongoDB:', error.message);
        process.exit(1);
    });
    