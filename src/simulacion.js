const { simularManana } = require("./dominio/Recepcion");
const RegistroClinico = require("./dominio/RegistroClinico");
const Editor = require("./dominio/Editor");

const turnosSabado = [
  { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas", veterinario: "Dra. Ríos", costo: 85000 },
  { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel", veterinario: "Dr. Gómez", costo: 60000 },
  { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", veterinario: "Dra. Ríos", costo: 180000 },
  { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas", veterinario: "Dr. Gómez", costo: 30000 },
  { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", veterinario: "Dra. Ríos", costo: 120000 },
  { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación", veterinario: "Dr. Gómez", costo: 45000 },
  { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", veterinario: "Dra. Ríos", costo: 190000 },
];

const resultado = simularManana(turnosSabado, 20);
const registro = new RegistroClinico();
const editor = new Editor(registro);

console.log("===================================================================");
console.log("       SIMULACIÓN INTEGRADA DEL SÁBADO — PATITAS MOTOR v0.2");
console.log("===================================================================");

console.log("\n1. REPORTE DE ATENCIÓN EN RECEPCIÓN");
console.table(
  resultado.atenciones.map((a, idx) => ({
    orden: idx + 1,
    mascota: a.mascota,
    tipo: a.tipo,
    llegada: a.hora,
    atencion: `${a.horaAtencion} - ${a.horaFin}`,
    esperaMin: a.espera,
  }))
);
console.log(`Espera promedio urgencias: ${resultado.promedioUrgencias.toFixed(2)} min`);
console.log(`Espera promedio generales: ${resultado.promedioGenerales.toFixed(2)} min`);

// Registrar las 7 atenciones a través del Editor, simulando un error con Luna
console.log("\n2. REGISTRO DE HISTORIALES Y CORRECCIÓN CON DESHACER");
for (const atencion of resultado.atenciones) {
  const datos = {
    fecha: `Sábado ${atencion.horaAtencion}`,
    motivo: atencion.motivo,
    veterinario: atencion.veterinario,
    costo: atencion.costo,
  };

  if (atencion.mascota === "Luna") {
    // Error intencional de la recepcionista: registra la atención de Luna en Max
    editor.agregar("Max", datos);
    console.log("  [Error detectado] La atención de Luna (Intoxicación) se registró por error en Max.");
    editor.deshacer();
    console.log("  [Deshacer] Se revirtió el registro erróneo en Max.");
    editor.agregar("Luna", datos);
    console.log("  [Corregido] Atención registrada correctamente en el historial de Luna.");
  } else {
    editor.agregar(atencion.mascota, datos);
  }
}

console.log("\n3. VALIDACIÓN DE SALA VACÍA");
const siguienteVacio = resultado.recepcionFinal.llamarSiguiente();
if (siguienteVacio === null) {
  console.log("  No hay pacientes esperando en la sala. El sistema continúa sin errores.");
}

console.log("\n4. HISTORIALES CLÍNICOS ACTUALIZADOS (7 MASCOTAS ATENDIDAS)");
for (const mascota of registro.listarMascotas()) {
  const hist = registro.consultarHistorial(mascota);
  const detalle = hist
    .map((h) => `${h.fecha} | ${h.motivo} ($${h.costo.toLocaleString("es-CO")})`)
    .join("; ");
  console.log(`  - ${mascota.padEnd(6)}: ${detalle}`);
}
console.log("===================================================================");
