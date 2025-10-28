import { db } from "../config/firestore.js";
import { FirebaseAdapter } from "../config/adapters/FirebaseAdapter.js";
const firebaseAdapter = new FirebaseAdapter(db);

export async function registrarPrestamo(
  idLibro,
  idUsuario,
  fechaInicio,
  fechaDevolucion,
  idPrestamo
) {
  return await firebaseAdapter.registrarPrestamoAdaptado(
    idLibro,
    idUsuario,
    fechaInicio,
    fechaDevolucion,
    idPrestamo
  );
}

export async function obtenerPrestamoActivoPorLibro(idLibro) {
  const libroRef = db.collection("libros").doc(idLibro);
  const snapshot = await db
    .collection("prestamo")
    .where("libroPrestado", "==", libroRef)
    .get();

  if (snapshot.empty) {
    return null;
  }

  return snapshot.docs[0];
}

export async function obtenerPrestamoPorId(idPrestamo) {
  const doc = await db.collection("prestamo").doc(idPrestamo).get();
  return doc.exists ? doc : null;
}
