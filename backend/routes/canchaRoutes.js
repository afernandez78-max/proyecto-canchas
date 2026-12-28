const express = require('express');
const router = express.Router();
const controller = require('../controllers/canchaController');

router.get('/', controller.obtenerCanchas);
router.get('/:id', controller.obtenerCancha);
router.post('/', controller.crearCancha);
router.put('/:id', controller.actualizarCancha);
router.delete('/:id', controller.eliminarCancha);

module.exports = router;