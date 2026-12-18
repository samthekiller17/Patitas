const assert = require("assert");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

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


console.log("\n=== PRUEBAS MINIRRETO 11: Métodos recursivos vs. iterativos (Lola, Toby, Mía) ===");

probar("13. tamanioRecursivo, costoTotalRecursivo y buscarRecursivo coinciden con iterativos en Lola, Toby y Mía", () => {
  const historiales = {
    Lola: [
      { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
      { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
      { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 },
    ],
    Toby: [
      { fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 },
      { fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 },
      { fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
    ],
    Mia: [
      { fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 },
      { fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 },
    ],
  };

  for (const atenciones of Object.values(historiales)) {
    const lista = new ListaEnlazada();
    for (const a of atenciones) lista.agregarAlFinal(a);

    assert.strictEqual(lista.tamanioRecursivo(), lista.obtenerTamanio());
    assert.strictEqual(lista.costoTotalRecursivo(), lista.costoTotal());
    const esVacuna = (a) => a.motivo.toLowerCase().includes("vacunación");
    assert.deepStrictEqual(lista.buscarRecursivo(esVacuna), lista.buscar(esVacuna));
  }
});

probar("14. imprimirAlReves muestra de la atención más reciente a la más antigua sin arreglos internos", () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal({ fecha: "02/02", motivo: "Vacunación" });
  lista.agregarAlFinal({ fecha: "15/03", motivo: "Control de peso" });
  lista.agregarAlFinal({ fecha: "20/05", motivo: "Limpieza dental" });

  let secuencia = "";
  lista.imprimirAlReves((dato) => {
    secuencia += `${dato.fecha}|`;
  });
  assert.strictEqual(secuencia, "20/05|15/03|02/02|");
});
