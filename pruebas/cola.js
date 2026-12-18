const assert = require("assert");
const Cola = require("../src/estructuras/Cola");

function probar(nombre, fn) {
  try {
    fn();
    console.log(`OK    ${nombre}`);
  } catch (err) {
    console.error(`FALLA ${nombre}: ${err.message}`);
    process.exitCode = 1;
  }
}

console.log("=== PRUEBAS MINIRRETO 5: Cola FIFO ===");

const cincoTurnos = [
  { mascota: "Lola", tutor: "Ana", horaLlegada: "08:00", motivo: "Vacunación" },
  { mascota: "Toby", tutor: "Carlos", horaLlegada: "08:05", motivo: "Control general" },
  { mascota: "Mía", tutor: "Sofía", horaLlegada: "08:10", motivo: "Revisión dental" },
  { mascota: "Max", tutor: "Pedro", horaLlegada: "08:15", motivo: "Alergia" },
  { mascota: "Kira", tutor: "Laura", horaLlegada: "08:20", motivo: "Desparasitación" },
];

probar("1. Cinco turnos salen exactamente en orden FIFO", () => {
  const cola = new Cola();
  for (const turno of cincoTurnos) {
    cola.encolar(turno);
  }
  assert.strictEqual(cola.tamanio(), 5);
  assert.strictEqual(cola.verFrente().mascota, "Lola");

  const ordenSalida = [];
  while (!cola.estaVacia()) {
    ordenSalida.push(cola.desencolar().mascota);
  }
  assert.deepStrictEqual(ordenSalida, ["Lola", "Toby", "Mía", "Max", "Kira"]);
  assert.strictEqual(cola.frente, null);
  assert.strictEqual(cola.final, null);
  assert.strictEqual(cola.tamanio(), 0);
});

probar("2. Desencolar cola vacía devuelve null y mantiene estado válido", () => {
  const cola = new Cola();
  assert.strictEqual(cola.desencolar(), null);
  assert.strictEqual(cola.verFrente(), null);
  assert.strictEqual(cola.frente, null);
  assert.strictEqual(cola.final, null);
  assert.strictEqual(cola.tamanio(), 0);

  // Reutilizable después de vaciarse
  cola.encolar(cincoTurnos[0]);
  assert.strictEqual(cola.desencolar().mascota, "Lola");
  assert.strictEqual(cola.desencolar(), null);
  assert.strictEqual(cola.frente, null);
  assert.strictEqual(cola.final, null);
});
