import express from "express";
import cors from "cors";
import usuariosRoutes from "./routes/usuarios.js";
import actividadesRoutes from "./routes/actividades.js";

const app = express();
app.use(cors());
app.use(express.json());

// Rutas
app.use("/usuarios", usuariosRoutes);
app.use("/actividades", actividadesRoutes);

app.listen(3000, () => {
  console.log("Servidor backend corriendo en http://localhost:3000");
});