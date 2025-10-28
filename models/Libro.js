import { db } from "../config/firestore.js";
import { FirebaseAdapter } from "../config/adapters/FirebaseAdapter.js";

const firebaseAdapter = new FirebaseAdapter(db);

export async function obtenerLibroPorISBN(isbn) {
  return await firebaseAdapter.buscarLibroPorISBN(isbn);
}

export async function obtenerLibroPorId(idLibro) {
  const doc = await db.collection("libros").doc(idLibro).get();
  return doc.exists ? doc : null;
}
