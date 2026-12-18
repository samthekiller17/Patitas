const Cola = require("../src/estructuras/Cola");

const N = 100000;
console.log(`=== BENCHMARK COLA vs ARREGLO (${N.toLocaleString("es-CO")} turnos) ===`);

console.time("Cola con nodos (encolar + desencolar)");
const cola = new Cola();
for (let i = 0; i < N; i++) {
  cola.encolar({ mascota: `M${i}`, tutor: `T${i}`, horaLlegada: "08:00", motivo: "Consulta" });
}
while (!cola.estaVacia()) {
  cola.desencolar();
}
console.timeEnd("Cola con nodos (encolar + desencolar)");

console.time("Arreglo (push + shift)");
const arreglo = [];
for (let i = 0; i < N; i++) {
  arreglo.push({ mascota: `M${i}`, tutor: `T${i}`, horaLlegada: "08:00", motivo: "Consulta" });
}
while (arreglo.length > 0) {
  arreglo.shift();
}
console.timeEnd("Arreglo (push + shift)");
