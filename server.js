import "dotenv/config";
import express from "express";
import cors from "cors";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import prestamoRoutes from "./routes/prestamoRoutes.js";
import devolucionRoutes from "./routes/devolucionRoutes.js";

const app = express();

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("views"));

app.use("/usuarios", usuarioRoutes);
app.use("/prestamos", prestamoRoutes);
app.use("/devoluciones", devolucionRoutes);

app.get("/", (req, res) => res.sendFile("index.html", { root: "./views" }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`)
);
