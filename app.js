const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// CONEXIÓN MONGO (IMPORTANTE para Docker)
mongoose.connect('mongodb://mongo:27017/universidad')
    .then(() => console.log("🔥 MongoDB conectado"))
    .catch(err => console.log(err));

// ROUTES
const proyectoRoutes = require('./routes/proyectoRoutes');
app.use('/', proyectoRoutes);

// SERVER
app.listen(3001, () => {
    console.log("Microservicio corriendo en puerto 3001");
});