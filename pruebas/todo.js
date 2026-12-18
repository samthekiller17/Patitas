const assert = require("assert");
const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const { Recepcion, simularManana } = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const cat = require("../src/dominio/catalogo");

let fallas = 0;

function probar(nombre, fn) {
  try {
    fn();
    console.log(`OK    ${nombre}`);
  } catch (err) {
    fallas++;
    console.error(`FALLA ${nombre}: ${err.message}`);
  }
}

console.log("=== SUITE INTEGRAL DE PRUEBAS — PATITAS MOTOR v1.0 ===");

// 1. Nodo (normal + borde)
probar("Nodo: almacena dato y enlaza siguiente", () => {
  const n1 = new Nodo("A");
  const n2 = new Nodo("B");
  n1.siguiente = n2;
  assert.strictEqual(n1.dato, "A");
  assert.strictEqual(n1.siguiente.dato, "B");
  assert.strictEqual(n2.siguiente, null);
});

// 2. ListaEnlazada (normal + bordes)
probar("ListaEnlazada (normal): inserción inicio/final O(1), buscar e insertarDespuesDe", () => {
  const l = new ListaEnlazada();
  l.agregarAlFinal({ motivo: "B", costo: 40000 });
  l.agregarAlInicio({ motivo: "A", costo: 85000 });
  l.insertarDespuesDe((x) => x.motivo === "B", { motivo: "C", costo: 150000 });
  assert.deepStrictEqual(l.aArreglo().map((x) => x.motivo), ["A", "B", "C"]);
  assert.strictEqual(l.obtenerTamanio(), 3);
  assert.strictEqual(l.tamanioRecursivo(), 3);
  assert.strictEqual(l.costoTotal(), 275000);
  assert.strictEqual(l.costoTotalRecursivo(), 275000);
});

probar("ListaEnlazada (borde): eliminar en vacía, único nodo, cola e inexistente", () => {
  const l = new ListaEnlazada();
  assert.strictEqual(l.eliminar(() => true), null);
  l.agregarAlFinal("X");
  assert.strictEqual(l.eliminar((x) => x === "X"), "X");
  assert.strictEqual(l.cabeza, null);
  assert.strictEqual(l.cola, null);
  l.agregarAlFinal("A");
  l.agregarAlFinal("B");
  assert.strictEqual(l.eliminar((x) => x === "B"), "B");
  assert.strictEqual(l.cola.dato, "A");
  assert.strictEqual(l.cola.siguiente, null);
  assert.strictEqual(l.eliminar((x) => x === "NO"), null);
});

// 3. Cola (normal + borde)
probar("Cola (normal): respeta FIFO", () => {
  const c = new Cola();
  c.encolar("Lola");
  c.encolar("Toby");
  c.encolar("Mía");
  assert.strictEqual(c.verFrente(), "Lola");
  assert.strictEqual(c.desencolar(), "Lola");
  assert.strictEqual(c.desencolar(), "Toby");
  assert.strictEqual(c.tamanio(), 1);
});

probar("Cola (borde): desencolar vacía devuelve null y mantiene frente/final en null", () => {
  const c = new Cola();
  assert.strictEqual(c.desencolar(), null);
  c.encolar("Único");
  assert.strictEqual(c.desencolar(), "Único");
  assert.strictEqual(c.frente, null);
  assert.strictEqual(c.final, null);
  assert.strictEqual(c.desencolar(), null);
});

// 4. Pila (normal + borde)
probar("Pila (normal): respeta LIFO", () => {
  const p = new Pila();
  p.apilar(1);
  p.apilar(2);
  p.apilar(3);
  assert.strictEqual(p.verTope(), 3);
  assert.strictEqual(p.desapilar(), 3);
  assert.strictEqual(p.desapilar(), 2);
  assert.strictEqual(p.tamanio(), 1);
});

probar("Pila (borde): desapilar vacía devuelve null sin error", () => {
  const p = new Pila();
  assert.strictEqual(p.desapilar(), null);
  assert.strictEqual(p.verTope(), null);
});

// 5. RegistroClinico y Editor (normal + borde)
probar("RegistroClinico y Editor (normal): deshacer/rehacer y limpieza de rehacer", () => {
  const r = new RegistroClinico();
  const e = new Editor(r);
  e.agregar("Lola", { fecha: "02/02", motivo: "Vacunación", costo: 85000 });
  assert.strictEqual(e.deshacer(), true);
  assert.strictEqual(r.consultarHistorial("Lola").length, 0);
  assert.strictEqual(e.rehacer(), true);
  assert.strictEqual(r.consultarHistorial("Lola").length, 1);
  assert.strictEqual(e.deshacer(), true);
  assert.strictEqual(r.consultarHistorial("Lola").length, 0);
  e.agregar("Lola", { fecha: "15/03", motivo: "Control", costo: 40000 });
  assert.strictEqual(e.rehacer(), false);
});

probar("Editor (borde): deshacer y rehacer con pilas vacías devuelven false", () => {
  const e = new Editor(new RegistroClinico());
  assert.strictEqual(e.deshacer(), false);
  assert.strictEqual(e.rehacer(), false);
});

// 6. Recepcion y Simulación (normal + borde)
probar("Recepcion (normal): prioriza urgencias y calcula promedios del sábado", () => {
  const turnos = [
    { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control" },
    { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Piel" },
    { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
    { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Uñas" },
    { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida" },
    { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
    { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Respiración" },
  ];
  const sim = simularManana(turnos, 20);
  assert.deepStrictEqual(
    sim.atenciones.map((a) => a.mascota),
    ["Toby", "Luna", "Kira", "Rocky", "Max", "Simón", "Nala"]
  );
  assert.strictEqual(Number(sim.promedioUrgencias.toFixed(2)), 8.33);
  assert.strictEqual(Number(sim.promedioGenerales.toFixed(2)), 58.75);
});

probar("Recepcion (borde): llamarSiguiente en sala vacía devuelve null", () => {
  const rec = new Recepcion();
  assert.strictEqual(rec.llamarSiguiente(), null);
});

// 7. Catálogo recursivo (normal + borde)
probar("Catálogo (normal): conteo 9, profundidad 3, ruta Gata, paquete $702.000 y rango 5", () => {
  const base = cat.crearCatalogoBase();
  assert.strictEqual(cat.contarServicios(base), 9);
  assert.strictEqual(cat.profundidad(base), 3);
  assert.deepStrictEqual(cat.rutaDeServicio(base, "Gata"), [
    "Patitas",
    "Cirugías",
    "Esterilización",
    "Gata",
  ]);
  const cirugias = base.subcategorias.find((c) => c.nombre === "Cirugías");
  assert.strictEqual(cat.precioPaquete(cirugias), 702000);
  assert.strictEqual(cat.serviciosEnRango(base, 80000, 150000).length, 5);
});

probar("Catálogo (borde): servicio inexistente y categoría vacía", () => {
  const base = cat.crearCatalogoBase();
  assert.strictEqual(cat.buscarServicio(base, "Peluquería"), null);
  assert.strictEqual(cat.rutaDeServicio(base, "Peluquería"), null);
  assert.strictEqual(
    cat.contarServicios({ nombre: "Vacía", servicios: [], subcategorias: [] }),
    0
  );
});

console.log(
  fallas === 0
    ? "\nTODAS LAS PRUEBAS PASARON: OK"
    : `\nPRUEBAS FALLIDAS: ${fallas}`
);
if (fallas > 0) process.exitCode = 1;
