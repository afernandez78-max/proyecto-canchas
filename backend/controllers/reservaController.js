const Reserva = require('../models/Reserva');
const Cancha = require('../models/Cancha');
const Cliente = require('../models/Cliente');

exports.obtenerReservas = async (req, res, next) => {
    try {
        const filtro = {};

        if (req.query.estado) {
            filtro.estado = req.query.estado;
        }

        const reservas = await Reserva.find(filtro)
            .populate('canchaId')
            .populate('clienteId');

        res.status(200).json(reservas);
    } catch (error) {
        next(error);
    }
};

exports.obtenerReserva = async (req, res, next) => {
    try {
        const reserva = await Reserva.findById(req.params.id)
            .populate('canchaId')
            .populate('clienteId');

        if (!reserva) {
            return res.status(404).json({
                mensaje: 'Reserva no encontrada'
            });
        }

        res.status(200).json(reserva);
    } catch (error) {
        next(error);
    }
};

exports.crearReserva = async (req, res, next) => {
    try {
        const cancha = await Cancha.findById(req.body.canchaId);
        const cliente = await Cliente.findById(req.body.clienteId);

        if (!cancha || !cliente) {
            return res.status(400).json({
                mensaje: 'La cancha o el cliente no existe'
            });
        }

        const reserva = await Reserva.create(req.body);
        res.status(201).json(reserva);
    } catch (error) {
        next(error);
    }
};

exports.actualizarReserva = async (req, res, next) => {
    try {
        if (req.body.canchaId) {
            const cancha = await Cancha.findById(req.body.canchaId);

            if (!cancha) {
                return res.status(400).json({
                    mensaje: 'La cancha no existe'
                });
            }
        }

        if (req.body.clienteId) {
            const cliente = await Cliente.findById(req.body.clienteId);

            if (!cliente) {
                return res.status(400).json({
                    mensaje: 'El cliente no existe'
                });
            }
        }

        const reserva = await Reserva.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!reserva) {
            return res.status(404).json({
                mensaje: 'Reserva no encontrada'
            });
        }

        res.status(200).json(reserva);
    } catch (error) {
        next(error);
    }
};

exports.eliminarReserva = async (req, res, next) => {
    try {
        const reserva = await Reserva.findByIdAndDelete(
            req.params.id
        );

        if (!reserva) {
            return res.status(404).json({
                mensaje: 'Reserva no encontrada'
            });
        }

        res.status(204).send();
    } catch (error) {
        next(error);
    }
};