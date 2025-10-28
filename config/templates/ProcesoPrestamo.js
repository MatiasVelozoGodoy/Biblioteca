import { ProcesoTemplate } from "./ProcesoTemplate.js";
import { obtenerLibroPorISBN } from "../../models/Libro.js";
import { obtenerUsuarioPorNumeroSocio } from "../../models/Usuario.js";
import { registrarPrestamo } from "../../models/Prestamo.js";

export class ProcesoPrestamo extends ProcesoTemplate {
  async validarDatos(datos) {
    if (!datos.isbn || !datos.nroSocio) {
      throw new Error("ISBN y número de socio son requeridos");
    }
  }

  async obtenerRecursos(datos) {
    const libro = await obtenerLibroPorISBN(datos.isbn);
    if (!libro) throw new Error("Libro no encontrado");

    if (libro.estado === "prestado") {
      throw new Error("El libro ya está prestado");
    }

    const usuario = await obtenerUsuarioPorNumeroSocio(Number(datos.nroSocio));
    if (!usuario) throw new Error("Usuario no encontrado");

    return { libro, usuario };
  }

  async ejecutarProceso(recursos, datos) {
    const { libro, usuario } = recursos;
    await registrarPrestamo(
      libro.id,
      usuario.id,
      datos.fechaInicio,
      datos.fechaDevolucion,
      datos.idPrestamo
    );
  }

  async finalizarProceso(recursos, datos) {
    return `Préstamo registrado exitosamente. ID: ${datos.idPrestamo}`;
  }
}
