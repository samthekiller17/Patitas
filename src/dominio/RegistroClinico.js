const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
  constructor() {
    this.historiales = new Map();
    this.nombresOriginales = new Map();
  }

  _clave(mascota) {
    return String(mascota).trim().toLowerCase();
  }

  _obtenerLista(mascota, crear = false) {
    const clave = this._clave(mascota);
    if (!this.historiales.has(clave) && crear) {
      this.historiales.set(clave, new ListaEnlazada());
      this.nombresOriginales.set(clave, String(mascota).trim());
    }
    return this.historiales.get(clave) || null;
  }

  registrarAtencion(mascota, atencion) {
    if (!mascota || !atencion || !atencion.fecha || !atencion.motivo) {
      throw new Error("Mascota, fecha y motivo son obligatorios.");
    }
    const costo = Number(atencion.costo ?? 0);
    if (!Number.isFinite(costo) || costo < 0) {
      throw new Error("El costo debe ser un número no negativo.");
    }
    const registro = {
      fecha: atencion.fecha,
      motivo: atencion.motivo,
      veterinario: atencion.veterinario || "Por asignar",
      costo,
    };
    this._obtenerLista(mascota, true).agregarAlFinal(registro);
    return registro;
  }

  obtenerHistorial(mascota) {
    return this._obtenerLista(mascota);
  }

  consultarHistorial(mascota) {
    const lista = this._obtenerLista(mascota);
    return lista ? lista.aArreglo() : [];
  }

  eliminarAtencion(mascota, condicion) {
    const lista = this._obtenerLista(mascota);
    if (!lista) return null;
    const eliminada = lista.eliminar(condicion);
    if (lista.estaVacia()) {
      const clave = this._clave(mascota);
      this.historiales.delete(clave);
      this.nombresOriginales.delete(clave);
    }
    return eliminada;
  }

  listarMascotas() {
    return [...this.nombresOriginales.values()];
  }

  totalMascotas() {
    return this.historiales.size;
  }
}

module.exports = RegistroClinico;
