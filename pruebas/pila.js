const assert = require("assert");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Editor = require("../src/dominio/Editor");

function probar(nombre, fn) {
  try {
    fn();
    console.log(`OK    ${nombre}`);
  } catch (err) {
    console.error(`FALLA ${nombre}: ${err.message}`);
    process.exitCode = 1;
  }
}

console.log("=== PRUEBAS MINIRRETO 7: Pila LIFO y Editor deshacer/rehacer ===");

probar("1. Pila LIFO y comportamiento en pila vacía", () => {
  const pila = new Pila();
  assert.strictEqual(pila.estaVacia(), true);
  assert.strictEqual(pila.desapilar(), null);
  assert.strictEqual(pila.verTope(), null);
  pila.apilar("uno");
  pila.apilar("dos");
  pila.apilar("tres");
  assert.strictEqual(pila.tamanio(), 3);
  assert.strictEqual(pila.verTope(), "tres");
  assert.strictEqual(pila.desapilar(), "tres");
  assert.strictEqual(pila.desapilar(), "dos");
  assert.strictEqual(pila.desapilar(), "uno");
  assert.strictEqual(pila.desapilar(), null);
});

probar("2. Secuencia de 8 pasos exacta en Editor", () => {
  const reg = new RegistroClinico();
  const editor = new Editor(reg);
  const A = { fecha: "01/05", motivo: "A", veterinario: "Dra. Ríos", costo: 50000 };
  const B = { fecha: "02/05", motivo: "B", veterinario: "Dr. Gómez", costo: 60000 };
  const C = { fecha: "03/05", motivo: "C", veterinario: "Dra. Ríos", costo: 70000 };

  const motivos = () => reg.consultarHistorial("Lola").map((x) => x.motivo);

  // Paso 1: agregar A
  editor.agregar("Lola", A);
  assert.deepStrictEqual(motivos(), ["A"]);
  assert.strictEqual(editor.estadoPilas().deshacer.length, 1);
  assert.strictEqual(editor.estadoPilas().rehacer.length, 0);

  // Paso 2: agregar B
  editor.agregar("Lola", B);
  assert.deepStrictEqual(motivos(), ["A", "B"]);
  assert.strictEqual(editor.estadoPilas().deshacer.length, 2);

  // Paso 3: eliminar A
  editor.eliminar("Lola", (x) => x.motivo === "A");
  assert.deepStrictEqual(motivos(), ["B"]);
  assert.strictEqual(editor.estadoPilas().deshacer.length, 3);

  // Paso 4: deshacer (restaura A)
  assert.strictEqual(editor.deshacer(), true);
  assert.deepStrictEqual(motivos().sort(), ["A", "B"]);
  assert.strictEqual(editor.estadoPilas().deshacer.length, 2);
  assert.strictEqual(editor.estadoPilas().rehacer.length, 1);

  // Paso 5: deshacer (revierte agregar B)
  assert.strictEqual(editor.deshacer(), true);
  assert.deepStrictEqual(motivos(), ["A"]);
  assert.strictEqual(editor.estadoPilas().deshacer.length, 1);
  assert.strictEqual(editor.estadoPilas().rehacer.length, 2);

  // Paso 6: rehacer (vuelve a agregar B)
  assert.strictEqual(editor.rehacer(), true);
  assert.deepStrictEqual(motivos(), ["A", "B"]);
  assert.strictEqual(editor.estadoPilas().deshacer.length, 2);
  assert.strictEqual(editor.estadoPilas().rehacer.length, 1);

  // Paso 7: agregar C (limpia rehacer)
  editor.agregar("Lola", C);
  assert.deepStrictEqual(motivos(), ["A", "B", "C"]);
  assert.strictEqual(editor.estadoPilas().rehacer.length, 0);

  // Paso 8: rehacer no hace nada y devuelve false
  assert.strictEqual(editor.rehacer(), false);
  assert.deepStrictEqual(motivos(), ["A", "B", "C"]);
});

probar("3. Ciclo repetido agregar -> deshacer -> rehacer -> deshacer funciona sin error", () => {
  const reg = new RegistroClinico();
  const editor = new Editor(reg);
  editor.agregar("Toby", { fecha: "10/05", motivo: "Control", veterinario: "Dr. Gómez", costo: 40000 });
  assert.strictEqual(editor.deshacer(), true);
  assert.strictEqual(reg.consultarHistorial("Toby").length, 0);
  assert.strictEqual(editor.rehacer(), true);
  assert.strictEqual(reg.consultarHistorial("Toby").length, 1);
  assert.strictEqual(editor.deshacer(), true);
  assert.strictEqual(reg.consultarHistorial("Toby").length, 0);
  // Deshacer y rehacer en pila vacía no producen errores
  assert.strictEqual(editor.deshacer(), false);
});
