import {
  registrarPrestamo,
  obtenerPrestamoActivoPorLibro,
} from "../models/Prestamo.js";
import { PrestamoBuilder } from "../config/builders/PrestamoBuilder.js";
import { ProcesoPrestamo } from "../config/templates/ProcesoPrestamo.js";
import { obtenerLibroPorISBN } from "../models/Libro.js";
import { obtenerUsuarioPorNumeroSocio } from "../models/Usuario.js";

export async function buscarLibroCtrl(req, res) {
  try {
    const { isbn } = req.body;
    const libro = await obtenerLibroPorISBN(isbn);

    if (!libro) {
      return res.json({
        encontrado: false,
        mensaje: "Libro no encontrado o está siendo prestado en este momento",
      });
    }

    if (libro.estado === "prestado") {
      const prestamo = await obtenerPrestamoActivoPorLibro(libro.id);
      const fechaDevolucion = prestamo
        ? prestamo.fecha_devolucion || "No disponible"
        : "No disponible";

      return res.json({
        encontrado: false,
        mensaje: `El libro está prestado`,
      });
    }

    res.json({
      encontrado: true,
      libro,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ encontrado: false, mensaje: "Error del servidor" });
  }
}

export async function buscarSocioCtrl(req, res) {
  try {
    const { nroSocio } = req.body;
    const usuario = await obtenerUsuarioPorNumeroSocio(Number(nroSocio));

    if (!usuario) {
      return res.json({
        encontrado: false,
        mensaje: "No se encontró el usuario con ese número de socio.",
      });
    }

    res.json({
      encontrado: true,
      usuario,
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ encontrado: false, mensaje: "Error interno del servidor" });
  }
}

export async function registrarPrestamoCtrl(req, res) {
  try {
    const prestamo = new PrestamoBuilder()
      .conLibro(req.body.isbn)
      .conSocio(req.body.nroSocio)
      .conFechasPersonalizadas(req.body.fechaInicio, req.body.fechaDevolucion)
      .build();

    const proceso = new ProcesoPrestamo();
    const resultado = await proceso.ejecutar(prestamo);

    res.send(resultado);
  } catch (error) {
    res.status(400).send(error.message);
  }
}
