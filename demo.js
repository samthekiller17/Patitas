const {
  crearCatalogoBase,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("./src/dominio/catalogo");
const { simularManana } = require("./src/dominio/Recepcion");
const RegistroClinico = require("./src/dominio/RegistroClinico");
const Editor = require("./src/dominio/Editor");

const dinero = (n) => `$${n.toLocaleString("es-CO")}`;
const catalogo = crearCatalogoBase();

console.log("===================================================================");
console.log("               PATITAS MOTOR v1.0 — DEMOSTRACIÓN FINAL");
console.log("===================================================================");

console.log("\n1. CATÁLOGO DE SERVICIOS Y JERARQUÍA");
listarCatalogo(catalogo);
console.log(
  `Total servicios: ${contarServicios(catalogo)} | Profundidad: ${profundidad(catalogo)} niveles`
);

console.log("\n2. SIMULACIÓN DE LA MAÑANA DEL SÁBADO CON URGENCIAS");
const turnosSabado = [
  { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas", veterinario: "Dra. Ríos", costo: 85000 },
  { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel", veterinario: "Dr. Gómez", costo: 60000 },
  { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", veterinario: "Dra. Ríos", costo: 180000 },
  { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas", veterinario: "Dr. Gómez", costo: 30000 },
  { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", veterinario: "Dra. Ríos", costo: 120000 },
  { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación", veterinario: "Dr. Gómez", costo: 45000 },
  { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", veterinario: "Dra. Ríos", costo: 190000 },
];
const sim = simularManana(turnosSabado, 20);
for (const a of sim.atenciones) {
  console.log(
    `  ${a.mascota.padEnd(6)} | ${a.tipo.padEnd(8)} | llegó ${a.hora.padEnd(5)} | atendido ${a.horaAtencion}-${a.horaFin} | espera ${a.espera} min`
  );
}
console.log(`  Promedio espera urgencias: ${sim.promedioUrgencias.toFixed(2)} min`);
console.log(`  Promedio espera generales: ${sim.promedioGenerales.toFixed(2)} min`);

console.log("\n3. CORRECCIÓN CON DESHACER Y REHACER (EDITOR + PILAS)");
const registro = new RegistroClinico();
const editor = new Editor(registro);

for (const a of sim.atenciones) {
  const datos = {
    fecha: `Sábado ${a.horaAtencion}`,
    motivo: a.motivo,
    veterinario: a.veterinario,
    costo: a.costo,
  };
  if (a.mascota === "Luna") {
    editor.agregar("Max", datos);
    console.log("  [Error] Atención de Luna registrada por equivocación en Max.");
    editor.deshacer();
    console.log("  [Deshacer] Registro erróneo revertido de Max.");
    editor.agregar("Luna", datos);
    console.log("  [Corregido] Atención registrada en Luna; pila de rehacer limpiada.");
    console.log("  [Verificar rehacer tras nueva acción]:", editor.rehacer());
  } else {
    editor.agregar(a.mascota, datos);
  }
}

console.log("\n4. HISTORIALES CLÍNICOS FINALES");
for (const mascota of registro.listarMascotas()) {
  const hist = registro.obtenerHistorial(mascota);
  const items = hist
    .aArreglo()
    .map((x) => `${x.fecha} - ${x.motivo} (${dinero(x.costo)})`)
    .join(" | ");
  console.log(`  - ${mascota.padEnd(6)} (${hist.obtenerTamanio()} atención): ${items}`);
}

console.log("\n5. BÚSQUEDA DE SERVICIO, RUTA, PAQUETE Y RANGO");
const servicioGata = buscarServicio(catalogo, "Gata");
const rutaGata = rutaDeServicio(catalogo, "Gata");
const rutaPeluqueria = rutaDeServicio(catalogo, "Peluquería");
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
const enRango = serviciosEnRango(catalogo, 80000, 150000);

console.log(`  Servicio 'Gata': ${servicioGata.nombre} (${dinero(servicioGata.precio)})`);
console.log(`  Ruta 'Gata': ${rutaGata.join(" > ")}`);
console.log(`  Ruta 'Peluquería': ${rutaPeluqueria}`);
console.log(`  Paquete Cirugías (10% descuento): ${dinero(precioPaquete(cirugias))}`);
console.log(
  `  Servicios entre $80.000 y $150.000 (${enRango.length}): ${enRango
    .map((s) => `${s.nombre} (${dinero(s.precio)})`)
    .join(", ")}`
);

console.log("\n===================================================================");
