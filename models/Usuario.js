import { db } from "../config/firestore.js";
import { FirebaseAdapter } from "../config/adapters/FirebaseAdapter.js";

const firebaseAdapter = new FirebaseAdapter(db);

export async function buscarUsuarioPorNombre(nombre) {
  const snapshot = await db
    .collection("users")
    .where("nombre", "==", nombre)
    .get();
  return snapshot.empty ? null : snapshot.docs[0];
}

export async function obtenerUsuarioPorNumeroSocio(nroSocio) {
  return await firebaseAdapter.buscarUsuarioPorNumeroSocio(nroSocio);
}

export async function registrarUsuario(nombre, apellido, edad) {
  const nroSocio = Math.floor(Math.random() * 100001);
  await db.collection("users").add({
    nombre,
    apellido,
    edad: Number(edad),
    nro_socio: nroSocio,
  });
  return nroSocio;
}
