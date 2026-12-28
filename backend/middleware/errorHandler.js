function errorHandler(error, req, res, next) {
    if (error.name === 'ValidationError' ||
        error.name === 'CastError' ||
        error.code === 11000 ||
        error.status === 400) {
        return res.status(400).json({
            mensaje: 'Datos invalidos o incorrectos'
        });
    }

    console.error(error.message);

    res.status(500).json({
        mensaje: 'Error interno del servidor'
    });
}

module.exports = errorHandler;