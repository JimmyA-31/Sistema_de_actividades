import express from "express";
import db from "../db.js";

const router = express.Router();


router.get("/", (req, res) => {
  db.query("CALL sp_listar_usuarios()", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results[0]);
  });
});


router.get("/:id", (req, res) => {
  const { id } = req.params;
  db.query("CALL sp_obtener_usuarioxid(?)", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results[0][0]);
  });
});


router.post("/", (req, res) => {
  const { nombre, email, contraseña, rol } = req.body;
  db.query("CALL sp_crear_usuario(?, ?, ?, ?)", [nombre, email, contraseña, rol], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ mensaje: "Usuario creado" });
  });
});


router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, email, contraseña, rol } = req.body;
  db.query("CALL sp_actualizar_usuario(?, ?, ?, ?, ?)", [id, nombre, email, contraseña, rol], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ mensaje: "Usuario actualizado" });
  });
});


router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("CALL sp_eliminar_usuario(?)", [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ mensaje: "Usuario eliminado" });
  });
});

export default router;