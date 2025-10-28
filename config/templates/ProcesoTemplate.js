export class ProcesoTemplate {
  async ejecutar(datos) {
    try {
      await this.validarDatos(datos);
      const recursos = await this.obtenerRecursos(datos);
      await this.ejecutarProceso(recursos, datos);
      return await this.finalizarProceso(recursos, datos);
    } catch (error) {
      return await this.manejarError(error);
    }
  }

  async manejarError(error) {
    console.error("Error en el proceso:", error.message);
    throw error;
  }
}
