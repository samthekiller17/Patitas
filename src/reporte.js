const RegistroClinico = require("./dominio/RegistroClinico");

const registro = new RegistroClinico();

// Datos digitalizados de Patitas (MiniReto 4)
const datosIniciales = [
  ["Lola (gata)", { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 }],
  ["Lola (gata)", { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 }],
  ["Lola (gata)", { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 }],
  ["Toby (perro)", { fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 }],
  ["Toby (perro)", { fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 }],
  ["Toby (perro)", { fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 }],
  ["Mía (gata)", { fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 }],
  ["Mía (gata)", { fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 }],
];

for (const [mascota, atencion] of datosIniciales) {
  registro.registrarAtencion(mascota, atencion);
}

console.log("=========================================================");
console.log("         REPORTE DE HISTORIALES — PATITAS v0.1");
console.log("=========================================================");

for (const mascota of registro.listarMascotas()) {
  const lista = registro.obtenerHistorial(mascota);
  let costoTotal = 0;

  console.log(`\nPaciente: ${mascota}`);
  lista.recorrer((atencion) => {
    costoTotal += atencion.costo;
    console.log(
      `  - ${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | $${atencion.costo.toLocaleString("es-CO")}`
    );
  });

  // Obtener la última vacunación usando buscar() (sin índices)
  const vacunacion = lista.buscar((a) =>
    a.motivo.toLowerCase().includes("vacunación")
  );

  console.log(`  Número de atenciones: ${lista.obtenerTamanio()}`);
  console.log(`  Costo total:          $${costoTotal.toLocaleString("es-CO")}`);
  console.log(
    `  Última vacunación:    ${vacunacion ? `${vacunacion.fecha} (${vacunacion.veterinario})` : "sin registro"}`
  );
}

console.log("\n=========================================================");
