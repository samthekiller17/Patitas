const assert = require("assert");
const {
  crearCatalogoBase,
  contarServicios,
  listarCatalogo,
  profundidad,
  agregarOftalmologia,
} = require("../src/dominio/catalogo");

function probar(nombre, fn) {
  try {
    fn();
    console.log(`OK    ${nombre}`);
  } catch (err) {
    console.error(`FALLA ${nombre}: ${err.message}`);
    process.exitCode = 1;
  }
}

console.log("=== PRUEBAS MINIRRETO 9: Catálogo recursivo ===");

probar("1. Catálogo original cuenta 9 servicios y tiene profundidad 3", () => {
  const cat = crearCatalogoBase();
  assert.strictEqual(contarServicios(cat), 9);
  assert.strictEqual(profundidad(cat), 3);
  const lineas = listarCatalogo(cat, 0, false);
  assert.ok(lineas.some((l) => l.includes("Consulta general: $60.000")));
  assert.ok(lineas.some((l) => l.includes("Gata: $280.000")));
});

probar("2. Agregar Oftalmología dentro de Especializada actualiza conteo (10) y profundidad (4) sin cambiar código", () => {
  const cat = crearCatalogoBase();
  agregarOftalmologia(cat);
  // Llamar de nuevo no duplica la subcategoría
  agregarOftalmologia(cat);
  assert.strictEqual(contarServicios(cat), 10);
  assert.strictEqual(profundidad(cat), 4);
});


const {
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("../src/dominio/catalogo");

console.log("\n=== PRUEBAS MINIRRETO 10: Búsquedas, rutas, paquetes y rangos ===");

probar("3. buscarServicio: primer nivel, nivel más profundo e inexistente", () => {
  const cat = crearCatalogoBase();
  assert.strictEqual(buscarServicio(cat, "Rabia").precio, 45000);
  assert.strictEqual(buscarServicio(cat, "Gata").precio, 280000);
  assert.strictEqual(buscarServicio(cat, "Peluquería"), null);
});

probar("4. rutaDeServicio: primer nivel, nivel profundo (Gata) e inexistente (Peluquería)", () => {
  const cat = crearCatalogoBase();
  assert.deepStrictEqual(rutaDeServicio(cat, "Rabia"), ["Patitas", "Vacunas", "Rabia"]);
  assert.deepStrictEqual(rutaDeServicio(cat, "Gata"), [
    "Patitas",
    "Cirugías",
    "Esterilización",
    "Gata",
  ]);
  assert.strictEqual(rutaDeServicio(cat, "Peluquería"), null);
});

probar("5. precioPaquete de Cirugías devuelve $702.000 (descuento del 10% una sola vez)", () => {
  const cat = crearCatalogoBase();
  const cirugias = cat.subcategorias.find((c) => c.nombre === "Cirugías");
  assert.strictEqual(precioPaquete(cirugias), 702000);
  assert.strictEqual(precioPaquete({ nombre: "Vacía", servicios: [], subcategorias: [] }), 0);
});

probar("6. serviciosEnRango($80.000 - $150.000) devuelve los 5 servicios exactos", () => {
  const cat = crearCatalogoBase();
  const nombres = serviciosEnRango(cat, 80000, 150000)
    .map((s) => s.nombre)
    .sort();
  assert.deepStrictEqual(
    nombres,
    [
      "Cardiología",
      "Con anestesia",
      "Consulta a domicilio",
      "Dermatología",
      "Triple felina",
    ]
  );
});
