import express from "express";
import db from "../db.js";

const router = express.Router();


router.get("/", (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 5;
  const offset = (page - 1) * limit;

  db.query(
    `SELECT a.id_actividad, a.titulo, a.descripcion,
            DATE_FORMAT(a.fecha, '%Y-%m-%d') AS fecha,
            a.hora, a.id_usuario, u.nombre AS usuario
     FROM actividades a
     INNER JOIN usuarios u ON a.id_usuario = u.id_usuario
     ORDER BY a.id_actividad DESC
     LIMIT ? OFFSET ?`,
    [limit, offset],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err });
      res.json(rows);
    }
  );
});


router.get("/:id", (req, res) => {
  const { id } = req.params;
  db.query("CALL sp_obtener_actividadxid(?)", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results[0][0]);
  });
});


router.post("/", (req, res) => {
  let { titulo, descripcion, fecha, hora, id_usuario } = req.body;

  if (hora && hora.length === 5) {
    hora = hora + ":00";
  }

  db.query(
    "CALL sp_crear_actividad(?, ?, ?, ?, ?)",
    [titulo, descripcion, fecha, hora, id_usuario],
    (err) => {
      if (err) return res.status(500).json({ error: "error al crear la actividad" });

      
      db.query(
        `SELECT a.id_actividad, a.titulo, a.descripcion, 
                DATE_FORMAT(a.fecha, '%Y-%m-%d') AS fecha, 
                a.hora, a.id_usuario, u.nombre AS usuario 
         FROM actividades a 
         INNER JOIN usuarios u ON a.id_usuario = u.id_usuario 
         ORDER BY a.id_actividad DESC 
         LIMIT 1`,
        (err2, rows) => {
          if (err2) return res.status(500).json({ error: "error al obtener la actividad" });
          res.json(rows[0]);
        }
      );
    }
  );
});


router.put("/:id", (req, res) => {
  const { id } = req.params;
  let { titulo, descripcion, fecha, hora, id_usuario } = req.body;

  if (hora && hora.length === 5) {
    hora = hora + ":00";
  }

  db.query(
    "CALL sp_actualizar_actividad(?, ?, ?, ?, ?, ?)",
    [id, titulo, descripcion, fecha, hora, id_usuario],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ mensaje: "Actividad actualizada" });
    }
  );
});


router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("CALL sp_eliminar_actividad(?)", [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ mensaje: "Actividad eliminada" });
  });
});

export default router;