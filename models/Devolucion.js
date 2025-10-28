import { db } from "../config/firestore.js";
import { FirebaseAdapter } from "../config/adapters/FirebaseAdapter.js";

const firebaseAdapter = new FirebaseAdapter(db);

export async function obtenerPrestamoPorId(idPrestamo) {
  const doc = await db.collection("prestamo").doc(idPrestamo).get();
  return doc.exists ? doc : null;
}

export async function registrarDevolucion(
  idPrestamo,
  buenEstado,
  motivo,
  monto
) {
  return await firebaseAdapter.procesarDevolucionAdaptado(
    idPrestamo,
    buenEstado,
    motivo,
    monto
  );
}
