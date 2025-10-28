// Paso 3.1: Importamos Express
const express = require('express');
const app = express();

// Paso 3.2: Configuramos para recibir datos en formato JSON
app.use(express.json());

// Paso 3.3: Creamos un arreglo para simular una base de datos
let tareas = [
    { id: 1, nombre: "Aprender Node.js", completada: false },
    { id: 2, nombre: "Hacer tarea SENA", completada: true }
];

// Paso 3.4: Endpoints (servicios)

// Obtener todas las tareas
app.get('/tareas', (req, res) => {
    res.json(tareas);
});

// Crear una tarea nueva
app.post('/tareas', (req, res) => {
    const tarea = {
        id: tareas.length + 1,
        nombre: req.body.nombre,
        completada: false
    };
    tareas.push(tarea);
    res.json(tarea);
});

// Actualizar una tarea
app.put('/tareas/:id', (req, res) => {
    const tarea = tareas.find(t => t.id === parseInt(req.params.id));
    if (!tarea) return res.status(404).send('Tarea no encontrada');
    tarea.nombre = req.body.nombre || tarea.nombre;
    tarea.completada = req.body.completada !== undefined ? req.body.completada : tarea.completada;
    res.json(tarea);
});

// Eliminar una tarea
app.delete('/tareas/:id', (req, res) => {
    tareas = tareas.filter(t => t.id !== parseInt(req.params.id));
    res.send('Tarea eliminada');
});

// Paso 3.5: Levantar el servidor
app.listen(3000, () => {
    console.log('API escuchando en http://localhost:3000');
});
