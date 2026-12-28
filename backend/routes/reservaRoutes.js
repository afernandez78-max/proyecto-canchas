const express = require('express');
const router = express.Router();
const controller = require('../controllers/reservaController');

router.get('/', controller.obtenerReservas);
router.get('/:id', controller.obtenerReserva);
router.post('/', controller.crearReserva);
router.put('/:id', controller.actualizarReserva);
router.delete('/:id', controller.eliminarReserva);

module.exports = router;