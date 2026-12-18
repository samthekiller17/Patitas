const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  estaVacia() {
    return this.cabeza === null;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }
    this.tamanio++;
    return nuevo;
  }

  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }
    this.tamanio++;
    return nuevo;
  }

  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const resultado = [];
    this.recorrer((dato) => resultado.push(dato));
    return resultado;
  }

  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;
        if (actual === this.cola) {
          this.cola = nuevo;
        }
        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  eliminar(condicion) {
    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        if (anterior === null) {
          this.cabeza = actual.siguiente;
        } else {
          anterior.siguiente = actual.siguiente;
        }

        if (actual === this.cola) {
          this.cola = anterior;
        }

        if (this.cabeza === null) {
          this.cola = null;
        }

        actual.siguiente = null;
        this.tamanio--;
        return actual.dato;
      }
      anterior = actual;
      actual = actual.siguiente;
    }

    return null;
  }

  costoTotal() {
    let total = 0;
    let actual = this.cabeza;
    while (actual !== null) {
      total += Number(actual.dato.costo || 0);
      actual = actual.siguiente;
    }
    return total;
  }

  tamanioRecursivo() {
    const contar = (nodo) => (nodo === null ? 0 : 1 + contar(nodo.siguiente));
    return contar(this.cabeza);
  }

  costoTotalRecursivo() {
    const sumar = (nodo) =>
      nodo === null ? 0 : Number(nodo.dato.costo || 0) + sumar(nodo.siguiente);
    return sumar(this.cabeza);
  }

  buscarRecursivo(condicion) {
    const recorrer = (nodo) => {
      if (nodo === null) return null;
      if (condicion(nodo.dato)) return nodo.dato;
      return recorrer(nodo.siguiente);
    };
    return recorrer(this.cabeza);
  }

  // Muestra de la atención más reciente a la más antigua SIN arreglos ni pilas explícitas
  imprimirAlReves(impresor = console.log) {
    const recorrer = (nodo) => {
      if (nodo === null) return;
      recorrer(nodo.siguiente);
      impresor(nodo.dato);
    };
    recorrer(this.cabeza);
  }
}

module.exports = ListaEnlazada;
