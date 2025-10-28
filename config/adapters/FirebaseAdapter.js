export class FirebaseAdapter {
  constructor(db) {
    this.db = db;
  }

  async buscarLibroPorISBN(isbn) {
    const snapshot = await this.db
      .collection("libros")
      .where("isbn", "==", isbn)
      .get();
    if (snapshot.empty) return null;

    const doc = snapshot.docs[0];
    return {
      id: doc.id,
      ...doc.data(),
      disponible: doc.data().estado === "disponible",
    };
  }

  async buscarUsuarioPorNumeroSocio(nroSocio) {
    const snapshot = await this.db
      .collection("users")
      .where("nro_socio", "==", nroSocio)
      .get();
    if (snapshot.empty) return null;

    const doc = snapshot.docs[0];
    return {
      id: doc.id,
      ...doc.data(),
    };
  }

  async buscarPrestamoPorId(idPrestamo) {
    const doc = await this.db.collection("prestamo").doc(idPrestamo).get();
    if (!doc.exists) return null;

    return {
      id: doc.id,
      ...doc.data(),
      activo: doc.data().state === true,
    };
  }

  async registrarPrestamoAdaptado(
    idLibro,
    idUsuario,
    fechaInicio,
    fechaDevolucion,
    idPrestamo
  ) {
    const libroRef = this.db.collection("libros").doc(idLibro);
    const userRef = this.db.collection("users").doc(idUsuario);

    await this.db.collection("prestamo").doc(idPrestamo).set({
      libroPrestado: libroRef,
      libroPrestadoA: userRef,
      fecha_inicio: fechaInicio,
      fecha_devolucion: fechaDevolucion,
      state: true,
    });

    await libroRef.update({ estado: "prestado" });
  }

  async procesarDevolucionAdaptado(idPrestamo, buenEstado, motivo, monto) {
    const prestamoDoc = await this.db
      .collection("prestamo")
      .doc(idPrestamo)
      .get();
    if (!prestamoDoc.exists) throw new Error("Préstamo no encontrado");

    const prestamoData = prestamoDoc.data();
    const libroRef = prestamoData.libroPrestado;
    const userRef = prestamoData.libroPrestadoA;

    await libroRef.update({ estado: "disponible" });
    await this.db
      .collection("prestamo")
      .doc(idPrestamo)
      .update({ state: false });

    const userDoc = await userRef.get();
    const userData = userDoc.data();

    if (buenEstado !== "si") {
      await this.db.collection("multa").add({
        idPrestamo: this.db.collection("prestamo").doc(idPrestamo),
        libroPrestado: libroRef.id,
        libroPrestadoA: userRef.id,
        monto: Number(monto) || 1000,
        motivo: motivo || "Libro dañado",
        state: false,
      });
    }

    return {
      usuario: {
        nombre: userData.nombre,
        apellido: userData.apellido,
        nro_socio: userData.nro_socio,
      },
    };
  }
}
