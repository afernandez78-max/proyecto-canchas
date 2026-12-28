const Cancha = require('../models/Cancha');
const Reserva = require('../models/Reserva');

exports.obtenerCanchas = async (req, res, next) => {
    try {
        const filtro = {};

        if (req.query.tipo) {
            filtro.tipo = req.query.tipo;
        }

        const canchas = await Cancha.find(filtro);
        res.status(200).json(canchas);
    } catch (error) {
        next(error);
    }
};

exports.obtenerCancha = async (req, res, next) => {
    try {
        const cancha = await Cancha.findById(req.params.id);

        if (!cancha) {
            return res.status(404).json({
                mensaje: 'Cancha no encontrada'
            });
        }

        res.status(200).json(cancha);
    } catch (error) {
        next(error);
    }
};

exports.crearCancha = async (req, res, next) => {
    try {
        const cancha = await Cancha.create(req.body);
        res.status(201).json(cancha);
    } catch (error) {
        next(error);
    }
};

exports.actualizarCancha = async (req, res, next) => {
    try {
        const cancha = await Cancha.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!cancha) {
            return res.status(404).json({
                mensaje: 'Cancha no encontrada'
            });
        }

        res.status(200).json(cancha);
    } catch (error) {
        next(error);
    }
};

exports.eliminarCancha = async (req, res, next) => {
    try {
        const cancha = await Cancha.findById(req.params.id);

        if (!cancha) {
            return res.status(404).json({
                mensaje: 'Cancha no encontrada'
            });
        }

        const reservas = await Reserva.exists({
            canchaId: cancha._id
        });

        if (reservas) {
            return res.status(400).json({
                mensaje: 'La cancha tiene reservas asociadas'
            });
        }

        await cancha.deleteOne();
        res.status(204).send();
    } catch (error) {
        next(error);
    }
};