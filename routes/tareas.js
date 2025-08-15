const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const filePath = path.join(__dirname, "../data/tareas.json");

// Obtener todas las tareas
router.get("/", (req, res) => {
  const tareas = JSON.parse(fs.readFileSync(filePath, "utf8"));
  res.json(tareas);
});

// Agregar nueva tarea
router.post("/", (req, res) => {
  const tareas = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const nuevaTarea = {
    id: tareas.length + 1,
    titulo: req.body.titulo || "Tarea sin título",
    completada: false
  };
  tareas.push(nuevaTarea);
  fs.writeFileSync(filePath, JSON.stringify(tareas, null, 2));
  res.status(201).json(nuevaTarea);
});

// Cambiar estado de una tarea
router.patch("/:id", (req, res) => {
  let tareas = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const id = parseInt(req.params.id);
  const tarea = tareas.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({ mensaje: "Tarea no encontrada" });
  }

  tarea.completada = req.body.completada ?? tarea.completada;
  fs.writeFileSync(filePath, JSON.stringify(tareas, null, 2));
  res.json(tarea);
});

module.exports = router;
