const assert = require("assert");
const ListaEnlazada = require("../src/ListaEnlazada");

function probar(nombre, fn) {
  try {
    fn();
    console.log(`OK    ${nombre}`);
  } catch (err) {
    console.error(`FALLA ${nombre}: ${err.message}`);
    process.exitCode = 1;
  }
}

console.log("=== PRUEBAS MINIRRETO 2: ListaEnlazada (6 casos de inserción) ===");

// Caso 1: Agregar al final en lista vacía
probar("1. agregarAlFinal en lista vacía", () => {
  const lista = new ListaEnlazada();
  assert.strictEqual(lista.estaVacia(), true);
  lista.agregarAlFinal("A");
  assert.strictEqual(lista.estaVacia(), false);
  assert.strictEqual(lista.cabeza, lista.cola);
  assert.strictEqual(lista.cabeza.dato, "A");
  assert.strictEqual(lista.cola.siguiente, null);
  assert.strictEqual(lista.obtenerTamanio(), 1);
  assert.deepStrictEqual(lista.aArreglo(), ["A"]);
});

// Caso 2: Agregar al final en lista con 1 nodo
probar("2. agregarAlFinal en lista con un nodo", () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal("A");
  lista.agregarAlFinal("B");
  assert.strictEqual(lista.cabeza.dato, "A");
  assert.strictEqual(lista.cola.dato, "B");
  assert.strictEqual(lista.cabeza.siguiente, lista.cola);
  assert.strictEqual(lista.cola.siguiente, null);
  assert.strictEqual(lista.obtenerTamanio(), 2);
  assert.deepStrictEqual(lista.aArreglo(), ["A", "B"]);
});

// Caso 3: Agregar al final en lista con varios nodos
probar("3. agregarAlFinal en lista con varios nodos", () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal("A");
  lista.agregarAlFinal("B");
  lista.agregarAlFinal("C");
  assert.strictEqual(lista.cabeza.dato, "A");
  assert.strictEqual(lista.cola.dato, "C");
  assert.strictEqual(lista.cola.siguiente, null);
  assert.strictEqual(lista.obtenerTamanio(), 3);
  assert.deepStrictEqual(lista.aArreglo(), ["A", "B", "C"]);
});

// Caso 4: Agregar al inicio en lista vacía
probar("4. agregarAlInicio en lista vacía", () => {
  const lista = new ListaEnlazada();
  lista.agregarAlInicio("A");
  assert.strictEqual(lista.cabeza, lista.cola);
  assert.strictEqual(lista.cabeza.dato, "A");
  assert.strictEqual(lista.cola.siguiente, null);
  assert.strictEqual(lista.obtenerTamanio(), 1);
  assert.deepStrictEqual(lista.aArreglo(), ["A"]);
});

// Caso 5: Agregar al inicio en lista con 1 nodo
probar("5. agregarAlInicio en lista con un nodo", () => {
  const lista = new ListaEnlazada();
  lista.agregarAlInicio("B");
  lista.agregarAlInicio("A");
  assert.strictEqual(lista.cabeza.dato, "A");
  assert.strictEqual(lista.cola.dato, "B");
  assert.strictEqual(lista.cabeza.siguiente, lista.cola);
  assert.strictEqual(lista.cola.siguiente, null);
  assert.strictEqual(lista.obtenerTamanio(), 2);
  assert.deepStrictEqual(lista.aArreglo(), ["A", "B"]);
});

// Caso 6: Agregar al inicio en lista con varios nodos + recorrer(callback)
probar("6. agregarAlInicio en lista con varios nodos y recorrer(callback)", () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal("B");
  lista.agregarAlFinal("C");
  lista.agregarAlInicio("A");
  assert.strictEqual(lista.cabeza.dato, "A");
  assert.strictEqual(lista.cola.dato, "C");
  assert.strictEqual(lista.obtenerTamanio(), 3);
  const visitados = [];
  lista.recorrer((d) => visitados.push(d));
  assert.deepStrictEqual(visitados, ["A", "B", "C"]);
  assert.deepStrictEqual(lista.aArreglo(), ["A", "B", "C"]);
});
