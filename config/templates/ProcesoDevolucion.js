import { ProcesoTemplate } from "./ProcesoTemplate.js";
import {
  obtenerPrestamoPorId,
  registrarDevolucion,
} from "../../models/Devolucion.js";

export class ProcesoDevolucion extends ProcesoTemplate {
  async validarDatos(datos) {
    if (!datos.idPrestamo) {
      throw new Error("ID de préstamo es requerido");
    }
  }

  async obtenerRecursos(datos) {
    const prestamo = await obtenerPrestamoPorId(datos.idPrestamo);
    if (!prestamo) throw new Error("Préstamo no encontrado");

    return { prestamo };
  }

  async ejecutarProceso(recursos, datos) {
    const { prestamo } = recursos;
    await registrarDevolucion(
      datos.idPrestamo,
      datos.buenEstado,
      datos.motivo,
      datos.monto
    );
  }

  async finalizarProceso(recursos, datos) {
    if (datos.buenEstado === "si") {
      return "El libro ha sido devuelto correctamente.";
    } else {
      return "Multa registrada correctamente.";
    }
  }
}
