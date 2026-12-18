# Patitas Motor v0.1

Motor de gestión clínica para la veterinaria **Patitas** construido en Node.js con estructuras de datos implementadas manualmente desde cero.

## Estructuras incluidas (v0.1)

- `src/Nodo.js`: unidad básica de enlace (`dato`, `siguiente`).
- `src/ListaEnlazada.js`: lista simplemente enlazada con `cabeza`, `cola` y `tamanio` (`O(1)` al inicio y al final).
- `src/RegistroClinico.js`: índice de historiales por mascota (`Map` + `ListaEnlazada`).
- `src/reporte.js`: reporte por consola de los historiales de Lola, Toby y Mía.

## Ejecución

```bash
node pruebas/nodos.js
node pruebas/lista.js
node src/reporte.js
```
