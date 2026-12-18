const Nodo = require("./Nodo");

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.longitud = 0;
  }

  estaVacia() {
    return this.frente === null;
  }

  tamanio() {
    return this.longitud;
  }

  encolar(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      this.final.siguiente = nuevo;
      this.final = nuevo;
    }
    this.longitud++;
    return this.longitud;
  }

  desencolar() {
    if (this.estaVacia()) {
      return null;
    }
    const dato = this.frente.dato;
    this.frente = this.frente.siguiente;
    this.longitud--;
    if (this.frente === null) {
      this.final = null;
    }
    return dato;
  }

  verFrente() {
    return this.frente ? this.frente.dato : null;
  }

  limpiar() {
    this.frente = null;
    this.final = null;
    this.longitud = 0;
  }
}

module.exports = Cola;
