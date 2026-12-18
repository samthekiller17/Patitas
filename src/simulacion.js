const { simularManana } = require("./Recepcion");

const turnosSabado = [
  { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
  { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
  { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
  { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
  { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
  { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
  { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" },
];

const resultado = simularManana(turnosSabado, 20);

console.log("===================================================================");
console.log("          SIMULACIÓN DE LA MAÑANA DEL SÁBADO — PATITAS");
console.log("===================================================================");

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

console.log(
  `Espera promedio urgencias: ${resultado.promedioUrgencias.toFixed(2)} min`
);
console.log(
  `Espera promedio generales: ${resultado.promedioGenerales.toFixed(2)} min`
);
