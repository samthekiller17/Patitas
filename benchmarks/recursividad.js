const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

const N = 100000;
const lista = new ListaEnlazada();
for (let i = 0; i < N; i++) {
  lista.agregarAlFinal({ fecha: "01/01", motivo: "Control", costo: 1000 });
}

console.log(`=== PRUEBA DE PILA DE LLAMADAS CON ${N.toLocaleString("es-CO")} ATENCIONES ===`);
console.log("Tamaño iterativo/almacenado O(1):", lista.obtenerTamanio());
console.log("Costo total iterativo O(n) tiempo, O(1) memoria:", lista.costoTotal());

try {
  const tamRec = lista.tamanioRecursivo();
  console.log("Tamaño recursivo:", tamRec);
} catch (error) {
  if (error instanceof RangeError) {
    console.log("Desbordamiento capturado:", `${error.name}: ${error.message}`);
    console.log(
      "Causa: cada llamada recursiva apila un marco en la pila de llamadas (memoria O(n)); 100.000 marcos exceden el límite de Node.js."
    );
  } else {
    throw error;
  }
}
