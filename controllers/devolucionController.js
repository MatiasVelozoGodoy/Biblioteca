import {
  registrarDevolucion,
  obtenerPrestamoPorId,
} from "../models/Devolucion.js";
import { ProcesoDevolucion } from "../config/templates/ProcesoDevolucion.js";

export async function buscarPrestamoCtrl(req, res) {
  try {
    const { idPrestamo } = req.body;
    const prestamo = await obtenerPrestamoPorId(idPrestamo);

    if (!prestamo) {
      return res.json({ encontrado: false });
    }

    res.json({
      encontrado: true,
      prestamo: { id: prestamo.id, ...prestamo.data() },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ encontrado: false, mensaje: "Error del servidor" });
  }
}

export async function registrarDevolucionCtrl(req, res) {
  try {
    const proceso = new ProcesoDevolucion();
    const resultado = await proceso.ejecutar(req.body);
    res.send(resultado);
  } catch (error) {
    res.status(400).send(error.message);
  }
}
