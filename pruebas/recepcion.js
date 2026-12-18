const assert = require("assert");
const { Recepcion, simularManana } = require("../src/dominio/Recepcion");

function probar(nombre, fn) {
  try {
    fn();
    console.log(`OK    ${nombre}`);
  } catch (err) {
    console.error(`FALLA ${nombre}: ${err.message}`);
    process.exitCode = 1;
  }
}

console.log("=== PRUEBAS MINIRRETO 6: Recepcion y Simulación ===");

probar("1. Urgencias salen antes que generales respetando FIFO interno", () => {
  const r = new Recepcion();
  r.registrarLlegada({ mascota: "G1", hora: "8:00", tipo: "general" });
  r.registrarLlegada({ mascota: "U1", hora: "8:01", tipo: "urgencia" });
  r.registrarLlegada({ mascota: "G2", hora: "8:02", tipo: "general" });
  r.registrarLlegada({ mascota: "U2", hora: "8:03", tipo: "urgencia" });
  assert.deepStrictEqual(
    [
      r.llamarSiguiente().mascota,
      r.llamarSiguiente().mascota,
      r.llamarSiguiente().mascota,
      r.llamarSiguiente().mascota,
    ],
    ["U1", "U2", "G1", "G2"]
  );
  assert.strictEqual(r.llamarSiguiente(), null);
});

probar("2. Simulación del sábado coincide con el cálculo manual", () => {
  const turnos = [
    { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
    { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
    { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
    { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
    { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
    { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
    { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" },
  ];
  const sim = simularManana(turnos, 20);
  assert.deepStrictEqual(
    sim.atenciones.map((a) => a.mascota),
    ["Toby", "Luna", "Kira", "Rocky", "Max", "Simón", "Nala"]
  );
  assert.deepStrictEqual(
    sim.atenciones.map((a) => a.espera),
    [0, 10, 15, 0, 75, 80, 80]
  );
  assert.strictEqual(Number(sim.promedioUrgencias.toFixed(2)), 8.33);
  assert.strictEqual(Number(sim.promedioGenerales.toFixed(2)), 58.75);
});
