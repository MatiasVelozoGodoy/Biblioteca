import express from "express"
import { registrarUsuarioCtrl } from "../controllers/usuarioController.js"

const router = express.Router()

router.post("/registrar", registrarUsuarioCtrl)

export default router
