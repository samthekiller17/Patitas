const Nodo = require("./Nodo");

class Pila {
  constructor() {
    this.tope = null;
    this.longitud = 0;
  }

  estaVacia() {
    return this.tope === null;
  }

  tamanio() {
    return this.longitud;
  }

  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.tope;
    this.tope = nuevo;
    this.longitud++;
    return this.longitud;
  }

  desapilar() {
    if (this.estaVacia()) {
      return null;
    }
    const dato = this.tope.dato;
    this.tope = this.tope.siguiente;
    this.longitud--;
    return dato;
  }

  verTope() {
    return this.tope ? this.tope.dato : null;
  }

  limpiar() {
    this.tope = null;
    this.longitud = 0;
  }

  comoArreglo() {
    const salida = [];
    let actual = this.tope;
    while (actual !== null) {
      salida.push(actual.dato);
      actual = actual.siguiente;
    }
    return salida;
  }
}

module.exports = Pila;
