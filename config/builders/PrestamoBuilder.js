export class PrestamoBuilder {
  constructor() {
    this.prestamo = {
      fechaInicio: new Date().toLocaleDateString("es-ES"),
      idPrestamo: this.generarIdPrestamo(),
      state: true,
    };
  }

  conLibro(isbn) {
    this.prestamo.isbn = isbn;
    return this;
  }

  conSocio(nroSocio) {
    this.prestamo.nroSocio = nroSocio;
    return this;
  }

  conFechasPersonalizadas(fechaInicio, fechaDevolucion) {
    if (fechaInicio && fechaInicio.trim() !== "") {
      this.prestamo.fechaInicio = fechaInicio;
    }

    if (fechaDevolucion && fechaDevolucion.trim() !== "") {
      this.prestamo.fechaDevolucion = fechaDevolucion;
    } else {
      const fiveDaysLater = new Date();
      fiveDaysLater.setDate(fiveDaysLater.getDate() + 5);
      this.prestamo.fechaDevolucion = fiveDaysLater.toLocaleDateString("es-ES");
    }

    return this;
  }

  generarIdPrestamo() {
    const randomNum = Math.floor(Math.random() * 1001);
    return `Prestamo${randomNum}`;
  }

  build() {
    return this.prestamo;
  }
}
