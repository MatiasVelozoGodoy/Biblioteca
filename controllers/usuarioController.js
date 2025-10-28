import { buscarUsuarioPorNombre, registrarUsuario } from "../models/Usuario.js";

export async function registrarUsuarioCtrl(req, res) {
  const { nombre, apellido, edad } = req.body;
  const existe = await buscarUsuarioPorNombre(nombre);

  if (existe) return res.send("El usuario ya está registrado.");

  const nroSocio = await registrarUsuario(nombre, apellido, edad);
  res.send(`Usuario registrado correctamente. Número de socio: ${nroSocio}`);
}
