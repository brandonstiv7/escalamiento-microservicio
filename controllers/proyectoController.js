const Proyecto = require('../models/proyecto');

// GET ALL
const getAll = async (req, res) => {
    try {
        const proyectos = await Proyecto.find();
        res.json(proyectos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET BY ID
const getById = async (req, res) => {
    try {
        const proyecto = await Proyecto.findById(req.params.id);
        if (!proyecto) return res.status(404).json({ msg: "No encontrado" });
        res.json(proyecto);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// CREATE
const create = async (req, res) => {
    try {
        const nuevo = new Proyecto(req.body);
        await nuevo.save();
        res.status(201).json(nuevo);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// UPDATE
const update = async (req, res) => {
    try {
        const actualizado = await Proyecto.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(actualizado);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// DELETE
const remove = async (req, res) => {
    try {
        await Proyecto.findByIdAndDelete(req.params.id);
        res.json({ msg: "Proyecto eliminado" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getAll, getById, create, update, remove };