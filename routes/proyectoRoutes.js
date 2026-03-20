const express = require('express');
const router = express.Router();

const {
    getAll,
    getById,
    create,
    update,
    remove
} = require('../controllers/proyectoController');

router.get('/proyectos', getAll);
router.get('/proyectos/:id', getById);
router.post('/proyectos', create);
router.put('/proyectos/:id', update);
router.delete('/proyectos/:id', remove);

module.exports = router;