const assert = require("assert");
const {
  crearCatalogoBase,
  contarServicios,
  listarCatalogo,
  profundidad,
  agregarOftalmologia,
} = require("../src/catalogo");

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
