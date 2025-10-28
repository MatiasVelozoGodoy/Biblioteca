import express from "express"
import { registrarDevolucionCtrl, buscarPrestamoCtrl } from "../controllers/devolucionController.js"

const router = express.Router()

router.post("/buscar-prestamo", buscarPrestamoCtrl)
router.post("/registrar", registrarDevolucionCtrl)

export default router
