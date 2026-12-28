const mongoose = require('mongoose');

const reservaSchema = new mongoose.Schema({
    clienteId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Cliente',
        required: true
    },
    canchaId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Cancha',
        required: true
    },
    fecha: {
        type: String,
        required: true
    },
    hora: {
        type: String,
        required: true
    },
    estado: {
        type: String,
        enum: ['pendiente', 'confirmada', 'cancelada'],
        default: 'pendiente',
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Reserva', reservaSchema);