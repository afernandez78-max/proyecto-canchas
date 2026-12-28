const mongoose = require('../backend/node_modules/mongoose');
const path = require('path');

require('../backend/node_modules/dotenv').config({
    path: path.join(__dirname, '../backend/.env')
});

const Cancha = require('../backend/models/Cancha');
const Cliente = require('../backend/models/Cliente');
const Reserva = require('../backend/models/Reserva');

async function cargarDatos() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        await Reserva.deleteMany({});
        await Cancha.deleteMany({});
        await Cliente.deleteMany({});

        const canchas = await Cancha.insertMany([
            { nombre: 'Cancha Norte', tipo: 'futbol', precio: 15000 },
            { nombre: 'Cancha Sur', tipo: 'futbol', precio: 12000 },
            { nombre: 'Cancha Central', tipo: 'tenis', precio: 10000 },
            { nombre: 'Cancha Este', tipo: 'tenis', precio: 18000 },
            { nombre: 'Cancha Oeste', tipo: 'futbol', precio: 14000 },
            { nombre: 'Cancha Olimpica', tipo: 'futbol', precio: 20000 },
            { nombre: 'Cancha Verde', tipo: 'futbol', precio: 13000 },
            { nombre: 'Cancha Azul', tipo: 'tenis', precio: 11000 },
            { nombre: 'Cancha Principal', tipo: 'futbol', precio: 25000 },
            { nombre: 'Cancha Recreativa', tipo: 'tenis', precio: 8000 }
        ]);

        const clientes = await Cliente.insertMany([
            { nombre: 'Carlos Mora', telefono: '88881111' },
            { nombre: 'Maria Lopez', telefono: '88882222' },
            { nombre: 'Jose Vargas', telefono: '88883333' },
            { nombre: 'Ana Rodriguez', telefono: '88884444' },
            { nombre: 'Luis Castro', telefono: '88885555' },
            { nombre: 'Daniel Rojas', telefono: '88886666' },
            { nombre: 'Laura Jimenez', telefono: '88887777' },
            { nombre: 'Pedro Solano', telefono: '88889999' },
            { nombre: 'Sofia Ramirez', telefono: '87771111' },
            { nombre: 'Andres Sanchez', telefono: '87772222' }
        ]);

        await Reserva.insertMany([
            { clienteId: clientes[0]._id, canchaId: canchas[0]._id, fecha: '2026-12-28', hora: '10:00', estado: 'confirmada' },
            { clienteId: clientes[1]._id, canchaId: canchas[1]._id, fecha: '2026-12-28', hora: '11:00', estado: 'confirmada' },
            { clienteId: clientes[2]._id, canchaId: canchas[2]._id, fecha: '2026-12-29', hora: '14:00', estado: 'pendiente' },
            { clienteId: clientes[3]._id, canchaId: canchas[3]._id, fecha: '2026-12-29', hora: '15:00', estado: 'confirmada' },
            { clienteId: clientes[4]._id, canchaId: canchas[4]._id, fecha: '2026-12-30', hora: '16:00', estado: 'cancelada' },
            { clienteId: clientes[5]._id, canchaId: canchas[5]._id, fecha: '2026-12-30', hora: '08:00', estado: 'pendiente' },
            { clienteId: clientes[6]._id, canchaId: canchas[6]._id, fecha: '2026-12-31', hora: '18:00', estado: 'confirmada' },
            { clienteId: clientes[7]._id, canchaId: canchas[7]._id, fecha: '2026-12-31', hora: '09:00', estado: 'cancelada' },
            { clienteId: clientes[8]._id, canchaId: canchas[8]._id, fecha: '2027-01-02', hora: '20:00', estado: 'confirmada' },
            { clienteId: clientes[0]._id, canchaId: canchas[0]._id, fecha: '2027-01-03', hora: '07:00', estado: 'pendiente' }
        ]);

        console.log('Datos registrados correctamente');
        console.log('Canchas:', await Cancha.countDocuments());
        console.log('Clientes:', await Cliente.countDocuments());
        console.log('Reservas:', await Reserva.countDocuments());

    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

cargarDatos();