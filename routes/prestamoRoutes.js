import express from "express";
import {
  registrarPrestamoCtrl,
  buscarLibroCtrl,
  buscarSocioCtrl,
} from "../controllers/prestamoController.js";

const router = express.Router();

router.post("/buscar-libro", buscarLibroCtrl);
router.post("/buscar-socio", buscarSocioCtrl);
router.post("/registrar", registrarPrestamoCtrl);

export default router;
