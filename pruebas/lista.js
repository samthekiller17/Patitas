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


console.log("\n=== PRUEBAS MINIRRETO 3: Búsqueda, inserción intermedia y eliminación (6 casos borde) ===");

probar("7. Eliminar en lista vacía devuelve null sin alterar referencias", () => {
  const lista = new ListaEnlazada();
  assert.strictEqual(lista.eliminar((x) => x === "A"), null);
  assert.strictEqual(lista.cabeza, null);
  assert.strictEqual(lista.cola, null);
  assert.strictEqual(lista.obtenerTamanio(), 0);
});

probar("8. Eliminar el único nodo deja cabeza y cola en null", () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal("A");
  assert.strictEqual(lista.eliminar((x) => x === "A"), "A");
  assert.strictEqual(lista.cabeza, null);
  assert.strictEqual(lista.cola, null);
  assert.strictEqual(lista.obtenerTamanio(), 0);
  assert.deepStrictEqual(lista.aArreglo(), []);
});

probar("9. Eliminar la cabeza actualiza cabeza correctamente", () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal("A");
  lista.agregarAlFinal("B");
  lista.agregarAlFinal("C");
  assert.strictEqual(lista.eliminar((x) => x === "A"), "A");
  assert.strictEqual(lista.cabeza.dato, "B");
  assert.strictEqual(lista.cola.dato, "C");
  assert.strictEqual(lista.obtenerTamanio(), 2);
  assert.deepStrictEqual(lista.aArreglo(), ["B", "C"]);
});

probar("10. Eliminar la cola actualiza cola y deja cola.siguiente === null", () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal("A");
  lista.agregarAlFinal("B");
  lista.agregarAlFinal("C");
  assert.strictEqual(lista.eliminar((x) => x === "C"), "C");
  assert.strictEqual(lista.cabeza.dato, "A");
  assert.strictEqual(lista.cola.dato, "B");
  assert.strictEqual(lista.cola.siguiente, null);
  assert.strictEqual(lista.obtenerTamanio(), 2);
  assert.deepStrictEqual(lista.aArreglo(), ["A", "B"]);
});

probar("11. Eliminar inexistente devuelve null y no modifica la lista", () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal("A");
  lista.agregarAlFinal("B");
  assert.strictEqual(lista.eliminar((x) => x === "Z"), null);
  assert.strictEqual(lista.cabeza.dato, "A");
  assert.strictEqual(lista.cola.dato, "B");
  assert.strictEqual(lista.obtenerTamanio(), 2);
  assert.deepStrictEqual(lista.aArreglo(), ["A", "B"]);
});

probar("12. insertarDespuesDe la cola actualiza cola + buscar funciona", () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal("A");
  lista.agregarAlFinal("B");
  assert.strictEqual(lista.buscar((x) => x === "B"), "B");
  assert.strictEqual(lista.buscar((x) => x === "Z"), null);
  assert.strictEqual(lista.insertarDespuesDe((x) => x === "B", "C"), true);
  assert.strictEqual(lista.cola.dato, "C");
  assert.strictEqual(lista.cola.siguiente, null);
  assert.strictEqual(lista.obtenerTamanio(), 3);
  assert.strictEqual(lista.insertarDespuesDe((x) => x === "A", "A2"), true);
  assert.deepStrictEqual(lista.aArreglo(), ["A", "A2", "B", "C"]);
  assert.strictEqual(lista.insertarDespuesDe((x) => x === "NO", "X"), false);
});
