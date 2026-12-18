const Nodo = require("../src/estructuras/Nodo");

// Atenciones de Lola (gata de 4 años)
const nodo1 = new Nodo({
  fecha: "02/02",
  motivo: "Vacunación",
  veterinario: "Dra. Ríos",
  costo: 85000,
});

const nodo2 = new Nodo({
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
});

const nodo3 = new Nodo({
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});

// Enlace manual en orden cronológico
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;
const cabeza = nodo1;

console.log("=== Historial de Lola (recorrido manual con while) ===");
let actual = cabeza;
while (actual !== null) {
  const { fecha, motivo, veterinario, costo } = actual.dato;
  console.log(
    `- ${fecha} | ${motivo} | ${veterinario} | $${costo.toLocaleString("es-CO")}`
  );
  actual = actual.siguiente;
}

// Segundo recorrido para calcular el costo total sin arreglos ni índices
let costoTotal = 0;
actual = cabeza;
while (actual !== null) {
  costoTotal += actual.dato.costo;
  actual = actual.siguiente;
}

console.log(`Costo total del historial: $${costoTotal.toLocaleString("es-CO")}`);

// Experimento de enlace perdido
console.log("\n=== Experimento: enlace perdido (nodo1.siguiente = null) ===");
nodo1.siguiente = null;
let alcanzables = 0;
actual = cabeza;
while (actual !== null) {
  alcanzables++;
  console.log(`- ${actual.dato.fecha} | ${actual.dato.motivo}`);
  actual = actual.siguiente;
}
console.log(`Atenciones alcanzables tras perder el enlace: ${alcanzables}`);
