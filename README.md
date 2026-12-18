# Patitas Motor v0.2

Motor de gestión clínica para la veterinaria **Patitas** construido en Node.js con estructuras de datos implementadas manualmente desde cero.

## Estructuras y módulos (v0.2)

- `src/Nodo.js`: nodo básico (`dato`, `siguiente`).
- `src/ListaEnlazada.js`: historiales clínicos por mascota (`O(1)` al inicio/final, búsqueda y eliminación seguras).
- `src/RegistroClinico.js`: índice de historiales por mascota (`Map` + `ListaEnlazada`).
- `src/Cola.js`: cola FIFO con `frente` y `final` (`O(1)`).
- `src/Recepcion.js`: sala de espera con prioridad para urgencias y simulación temporal.
- `src/Pila.js` y `src/Editor.js`: sistema de deshacer/rehacer (LIFO) sobre el registro clínico.

## Ejecución

```bash
node src/reporte.js
node src/simulacion.js
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/recepcion.js
node pruebas/pila.js
node benchmarks/cola.js
```
