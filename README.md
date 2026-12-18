# Patitas Motor v1.0

Motor de gestión clínica en consola para la veterinaria **Patitas**, construido en Node.js (sin dependencias externas) implementando estructuras de datos desde cero: **nodos, listas enlazadas, colas FIFO, pilas LIFO y recorridos recursivos**.

## Estructuras implementadas y su uso en Patitas

| Estructura | Archivo | Principio | Uso en la clínica Patitas |
| :--- | :--- | :--- | :--- |
| **`Nodo`** | `src/estructuras/Nodo.js` | Enlace directo | Unidad base compartida por lista enlazada, cola y pila. |
| **`ListaEnlazada`** | `src/estructuras/ListaEnlazada.js` | Secuencial dinámica | Historial clínico independiente por mascota (`RegistroClinico`). |
| **`Cola`** | `src/estructuras/Cola.js` | **FIFO** | Sala de espera de consultas generales y cola prioritaria de urgencias (`Recepcion`). |
| **`Pila`** | `src/estructuras/Pila.js` | **LIFO** | Pilas de `deshacer` y `rehacer` acciones clínicas (`Editor`). |
| **Árbol / Catálogo JSON** | `src/dominio/catalogo.js` | Jerárquico recursivo | Categorías y subcategorías anidadas de servicios y precios. |

## Requisitos y ejecución desde cero

Requiere únicamente **Node.js 16 o superior** (no requiere `npm install`).

```bash
git clone https://github.com/samthekiller17/Patitas.git
cd Patitas
```

### Comandos principales

```bash
# Demostración integral v1.0 (5 secciones numeradas)
node demo.js

# Suite completa de pruebas (casos normales y borde -> OK / FALLA)
node pruebas/todo.js

# Reportes y pruebas individuales por módulo
node src/reporte.js
node src/simulacion.js
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/recepcion.js
node pruebas/pila.js
node pruebas/catalogo.js

# Benchmarks (100.000 turnos y límite de pila de llamadas)
node benchmarks/cola.js
node benchmarks/recursividad.js
```

## Tabla final de complejidades

> Notación: $n$ = número de nodos/elementos, $h$ = profundidad del árbol del catálogo.

| Estructura | Operación | Complejidad temporal | Complejidad espacial |
| :--- | :--- | :---: | :---: |
| **`Nodo`** | Crear / enlazar `siguiente` | $O(1)$ | $O(1)$ |
| **`ListaEnlazada`** | `agregarAlInicio` / `agregarAlFinal` / `estaVacia` / `obtenerTamanio` | $O(1)$ | $O(1)$ |
| **`ListaEnlazada`** | `recorrer` / `costoTotal` / `buscar` / `insertarDespuesDe` / `eliminar` | $O(n)$ | $O(1)$ |
| **`ListaEnlazada`** | `aArreglo` | $O(n)$ | $O(n)$ |
| **`ListaEnlazada`** | `tamanioRecursivo` / `costoTotalRecursivo` / `buscarRecursivo` / `imprimirAlReves` | $O(n)$ | $O(n)$ *(call stack)* |
| **`Cola`** | `encolar` / `desencolar` / `verFrente` / `estaVacia` / `tamanio` | $O(1)$ | $O(1)$ por op. ($O(n)$ total) |
| **`Pila`** | `apilar` / `desapilar` / `verTope` / `estaVacia` / `tamanio` | $O(1)$ | $O(1)$ por op. ($O(n)$ total) |
| **`RegistroClinico`** | Acceso al historial de una mascota (`Map`) | $O(1)$ promedio | $O(m + n)$ |
| **`Recepcion`** | `registrarLlegada` / `llamarSiguiente` | $O(1)$ | $O(n)$ |
| **`Editor`** | `agregar` / `deshacer` (sobre `agregar`) / `rehacer` | $O(1)$ a $O(n)$ | $O(a)$ *(acciones)* |
| **`catalogo` (DFS)** | `contarServicios` / `listarCatalogo` / `profundidad` / `buscarServicio` / `rutaDeServicio` / `precioPaquete` / `serviciosEnRango` | $O(n)$ | $O(h)$ *(call stack)* |

## Estructura del proyecto

```text
patitas-motor/
├── demo.js
├── package.json
├── README.md
├── bitacora.md
├── src/
│   ├── reporte.js
│   ├── simulacion.js
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   └── dominio/
│       ├── RegistroClinico.js
│       ├── Recepcion.js
│       ├── Editor.js
│       └── catalogo.js
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   ├── cola.js
│   ├── recepcion.js
│   ├── pila.js
│   ├── catalogo.js
│   └── todo.js
└── benchmarks/
    ├── cola.js
    └── recursividad.js
```
