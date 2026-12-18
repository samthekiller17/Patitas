# Bitácora de Desarrollo — Patitas Motor

## Día 1: Listas enlazadas e historiales clínicos

### MiniReto 1: La consulta cero (Nodos)

#### Diagrama de nodos y referencias (Historial de Lola)

```text
cabeza
  │
  ▼
[ 02/02 Vacunación ($85.000) | • ] ──► [ 15/03 Control de peso ($40.000) | • ] ──► [ 20/05 Limpieza dental ($150.000) | null ]
```

- **Costo total calculado con recorrido `while (actual !== null)`**: `$85.000 + $40.000 + $150.000 = $275.000` (sin usar arreglos ni índices).
- **Complejidad**: Crear un nodo y enlazar `siguiente` es **$O(1)$**; recorrer la cadena completa es **$O(n)$** en tiempo y **$O(1)$** en espacio auxiliar.

#### Experimento del enlace perdido (`nodo1.siguiente = null`)

```text
cabeza
  │
  ▼
[ 02/02 Vacunación | null ]     ✗ (inaccesibles desde cabeza)
                                [ 15/03 Control de peso | • ] ──► [ 20/05 Limpieza dental | null ]
```

**¿Qué ocurre y por qué?** Al asignar `null` a `nodo1.siguiente`, el ciclo `while (actual !== null)` imprime únicamente la primera atención (`02/02 Vacunación`) y se detiene de inmediato. Aunque `nodo2` y `nodo3` siguen apuntándose entre sí en memoria, ya no existe ningún camino desde `cabeza` para llegar a ellos: la cadena queda rota y el resto del historial se vuelve inalcanzable (y candidato al recolector de basura si no quedan otras variables apuntándolos).


---

### MiniReto 2: El historial clínico como lista enlazada

#### Dibujos previos: 6 casos de inserción (`cabeza`, `cola`, `tamanio`)

```text
1) agregarAlFinal("A") en lista vacía:
   Antes:   cabeza = null, cola = null, tamanio = 0
   Después: cabeza ─► [A | null] ◄─ cola, tamanio = 1

2) agregarAlFinal("B") en lista con 1 nodo:
   Antes:   cabeza ─► [A | null] ◄─ cola, tamanio = 1
   Después: cabeza ─► [A | •] ─► [B | null] ◄─ cola, tamanio = 2

3) agregarAlFinal("C") en lista con varios nodos:
   Antes:   cabeza ─► [A] ─► [B | null] ◄─ cola, tamanio = 2
   Después: cabeza ─► [A] ─► [B] ─► [C | null] ◄─ cola, tamanio = 3

4) agregarAlInicio("A") en lista vacía:
   Antes:   cabeza = null, cola = null, tamanio = 0
   Después: cabeza ─► [A | null] ◄─ cola, tamanio = 1

5) agregarAlInicio("A") en lista con 1 nodo [B]:
   Antes:   cabeza ─► [B | null] ◄─ cola, tamanio = 1
   Después: cabeza ─► [A | •] ─► [B | null] ◄─ cola, tamanio = 2

6) agregarAlInicio("A") en lista con varios nodos [B → C]:
   Antes:   cabeza ─► [B] ─► [C | null] ◄─ cola, tamanio = 2
   Después: cabeza ─► [A] ─► [B] ─► [C | null] ◄─ cola, tamanio = 3
```

#### Complejidad de cada método de `ListaEnlazada`

| Método | Tiempo | Espacio auxiliar | Justificación |
| :--- | :---: | :---: | :--- |
| `agregarAlFinal(dato)` | **$O(1)$** | **$O(1)$** | Usa la referencia directa `this.cola` sin ciclos. |
| `agregarAlInicio(dato)` | **$O(1)$** | **$O(1)$** | Enlaza el nuevo nodo directo a `this.cabeza` sin ciclos. |
| `estaVacia()` | **$O(1)$** | **$O(1)$** | Comparación directa `this.cabeza === null`. |
| `obtenerTamanio()` | **$O(1)$** | **$O(1)$** | Devuelve el contador `this.tamanio` mantenido en cada mutación. |
| `recorrer(callback)` | **$O(n)$** | **$O(1)$** | Visita cada uno de los `n` nodos exactamente una vez. |
| `aArreglo()` | **$O(n)$** | **$O(n)$** | Recorre los `n` nodos y crea un arreglo de tamaño `n`. |


---

### MiniReto 3: Corregir el historial sin romper la cadena

#### Dibujos de los 3 casos de eliminación

```text
Caso 1 — Eliminar la cabeza [A]:
  Antes:   cabeza ─► [A | •] ─► [B | •] ─► [C | null] ◄─ cola
  Después: cabeza ─► [B | •] ─► [C | null] ◄─ cola

Caso 2 — Eliminar un nodo intermedio [B]:
  Antes:   cabeza ─► [A | •] ─► [B | •] ─► [C | null] ◄─ cola
                     anterior    actual
  Después: cabeza ─► [A | •] ────────────► [C | null] ◄─ cola
                     (anterior.siguiente = actual.siguiente)

Caso 3 — Eliminar la cola [C]:
  Antes:   cabeza ─► [A | •] ─► [B | •] ─► [C | null] ◄─ cola
                                anterior    actual
  Después: cabeza ─► [A | •] ─► [B | null] ◄─ cola
                     (anterior.siguiente = null; cola = anterior)
```

#### Complejidad y por qué eliminar la cola requiere recorrer la lista

| Operación | Tiempo | Espacio auxiliar |
| :--- | :---: | :---: |
| `buscar(condicion)` | **$O(n)$** | **$O(1)$** |
| `insertarDespuesDe(condicion, dato)` | **$O(n)$** | **$O(1)$** |
| `eliminar(condicion)` | **$O(n)$** (en cabeza es $O(1)$) | **$O(1)$** |

**¿Por qué eliminar la cola es $O(n)$ aunque tengamos la referencia `this.cola`?**  
Porque en una lista **simplemente enlazada** cada nodo solo conoce a su `siguiente`, nunca a su `anterior`. Para desconectar el último nodo y dejar la nueva cola con `siguiente = null`, necesitamos localizar al **penúltimo nodo (`anterior`)**, y la única forma de llegar a él es recorriendo desde `cabeza` hasta `actual === this.cola` ($O(n)$).


---

### MiniReto 4: Patitas v0.1 — Historiales completos

#### Resultados verificados (`node src/reporte.js`)
- **Lola (gata)**: 3 atenciones, costo total **`$275.000`**, última vacunación `02/02 (Dra. Ríos)`.
- **Toby (perro)**: 3 atenciones, costo total **`$265.000`**, última vacunación `05/04 (Dra. Ríos)`.
- **Mía (gata)**: 2 atenciones, costo total **`$280.000`**, última vacunación `sin registro`.

#### Tabla comparativa: `ListaEnlazada` vs. Arreglo

| Operación | `ListaEnlazada` (con `cabeza` y `cola`) | Arreglo (`Array`) | Explicación |
| :--- | :---: | :---: | :--- |
| **Agregar al final** | **$O(1)$** | **$O(1)$ amortizado** | La lista enlaza en `this.cola`; el arreglo usa `push` (ocasionalmente redimensiona). |
| **Agregar al inicio** | **$O(1)$** | **$O(n)$** | La lista solo cambia `cabeza`; `unshift` en un arreglo desplaza los `n` elementos. |
| **Acceder a la atención número `k`** | **$O(n)$** ($O(k)$) | **$O(1)$** | La lista debe recorrer nodo a nodo desde `cabeza`; el arreglo calcula la dirección directa `arr[k]`. |
| **Buscar por condición** | **$O(n)$** | **$O(n)$** | En datos sin ordenar, ambas deben inspeccionar elemento por elemento hasta hallar coincidencia. |
| **Eliminar la primera** | **$O(1)$** | **$O(n)$** | La lista solo mueve `cabeza = cabeza.siguiente`; `shift` en un arreglo desplaza los `n - 1` elementos restantes. |


---

## Día 2: Colas, pilas y recepción

### MiniReto 5: La sala de espera (`Cola` FIFO)

#### Diagrama de `frente` y `final` (Lola, Toby, Mía)

```text
Tras encolar Lola, Toby y Mía:
frente ─► [Lola | •] ─► [Toby | •] ─► [Mía | null] ◄─ final    (tamanio = 3)

Tras desencolar una vez (sale Lola):
frente ─► [Toby | •] ─► [Mía | null] ◄─ final                  (tamanio = 2)
```

#### Comparación real con 100.000 turnos (`node benchmarks/cola.js`)

| Implementación | Encolar | Desencolar | Total para `n` turnos | Tiempo medido (`100.000` turnos) |
| :--- | :---: | :---: | :---: | ---: |
| **`Cola` con nodos (`frente`/`final`)** | **$O(1)$** | **$O(1)$** | **$O(n)$** | **`37.41 ms`** |
| **Arreglo (`push` + `shift`)** | **$O(1)$ amortizado** | **$O(n)$** | **$O(n^2)$** | **`554.80 ms`** |

**Explicación de la diferencia**: `Cola.desencolar()` solo reasigna `this.frente = this.frente.siguiente` en tiempo constante **$O(1)$**, independientemente de cuántos turnos haya esperando. En cambio, `Array.prototype.shift()` elimina el índice `0` y debe **desplazar hacia la izquierda todos los elementos restantes** ($O(n)$ por cada llamado), acumulando un costo cuadrático **$O(n^2)$** al vaciar la fila. Por eso nuestra `Cola` resultó casi **15 veces más rápida** con 100.000 turnos.


---

### MiniReto 6: Urgencias primero (`Recepcion` y simulación del sábado)

#### Cálculo manual de la mañana del sábado (consultas de 20 min, 1 consultorio)

| Orden | Mascota | Tipo | Hora llegada | Inicio atención | Fin atención | Espera (min) | Cola al iniciar atención |
| :---: | :--- | :--- | :---: | :---: | :---: | ---: | :--- |
| 1 | Toby | General | 08:00 | 08:00 | 08:20 | 0 | Urgencias `[]`, Generales `[]` |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 08:40 | 10 | Urgencias `[]`, Generales `[Max, Simón]` |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 09:00 | 15 | Urgencias `[]`, Generales `[Max, Simón, Nala]` |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 09:20 | 0 | Llega justo al liberarse el consultorio; Generales `[Max, Simón, Nala]` |
| 5 | Max | General | 08:05 | 09:20 | 09:40 | 75 | Urgencias `[]`, Generales `[Simón, Nala]` |
| 6 | Simón | General | 08:20 | 09:40 | 10:00 | 80 | Urgencias `[]`, Generales `[Nala]` |
| 7 | Nala | General | 08:40 | 10:00 | 10:20 | 80 | Urgencias `[]`, Generales `[]` |

- **Promedio urgencias**: `(10 + 15 + 0) / 3 = 8.33 min`.
- **Promedio generales**: `(0 + 75 + 80 + 80) / 4 = 58.75 min`.
- **Verificación contra el programa (`node src/simulacion.js`)**: El programa produjo **exactamente el mismo orden, horas de atención, esperas individuales y promedios** que el cálculo manual (cero discrepancias). Ninguna mascota fue atendida antes de su hora de llegada y ninguna consulta general pasó delante de una urgencia en espera.


---

### MiniReto 7: Deshacer y rehacer (`Pila` LIFO y `Editor`)

#### Decisión de diseño: `Pila` con nodos vs. arreglo

Se implementó `Pila` **reutilizando la clase `Nodo`** en lugar de un arreglo:
- Mantiene coherencia arquitectónica con `ListaEnlazada` y `Cola` (todas construidas sobre `Nodo`).
- Garantiza **$O(1)$ estricto en peor caso** para `apilar`, `desapilar`, `verTope`, `estaVacia` y `tamanio` (sin realocaciones periódicas de capacidad interna de un arreglo).

#### Traza de las dos pilas en los 8 pasos

| Paso | Operación | Pila `deshacer` (tope a izquierda) | Pila `rehacer` (tope a izquierda) | Historial de Lola |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `agregar A` | `[agregar A]` | `[]` | `[A]` |
| 2 | `agregar B` | `[agregar B, agregar A]` | `[]` | `[A, B]` |
| 3 | `eliminar A` | `[eliminar A, agregar B, agregar A]` | `[]` | `[B]` |
| 4 | `deshacer` | `[agregar B, agregar A]` | `[eliminar A]` | `[B, A]` |
| 5 | `deshacer` | `[agregar A]` | `[agregar B, eliminar A]` | `[A]` |
| 6 | `rehacer` | `[agregar B, agregar A]` | `[eliminar A]` | `[A, B]` |
| 7 | `agregar C` | `[agregar C, agregar B, agregar A]` | `[]` *(limpiada)* | `[A, B, C]` |
| 8 | `rehacer` | `[agregar C, agregar B, agregar A]` | `[]` *(devuelve `false`)* | `[A, B, C]` |


---

### MiniReto 8: Patitas v0.2 — Recepción completa e integración

#### Tabla de estructuras del motor Patitas v0.2

| Estructura | Principio | Uso en Patitas | Operaciones principales y complejidad |
| :--- | :--- | :--- | :--- |
| **`Nodo`** | Enlace directo | Unidad base de lista, cola y pila | Crear / enlazar: **$O(1)$** |
| **`ListaEnlazada`** | Secuencial (dinámica) | Historial clínico independiente por mascota | `agregarAlInicio` / `agregarAlFinal`: **$O(1)$**; `buscar` / `insertarDespuesDe` / `eliminar`: **$O(n)$** |
| **`Cola`** | **FIFO** (primero en entrar, primero en salir) | Sala de espera general y cola de urgencias | `encolar` / `desencolar` / `verFrente`: **$O(1)$** |
| **`Pila`** | **LIFO** (último en entrar, primero en salir) | Historial de `deshacer` y `rehacer` en `Editor` | `apilar` / `desapilar` / `verTope`: **$O(1)$** |
| **`Map`** *(índice en `RegistroClinico`)* | Clave–valor (hash) | Asociar nombre de mascota con su `ListaEnlazada` | `get` / `set` / `has` / `delete`: **$O(1)$ promedio** |


---

## Día 3: Recursión e integración

### MiniReto 9: El catálogo anidado (`src/catalogo.js`)

#### Diseño recursivo de cada función

| Función | Caso base | Reducción | Combinación |
| :--- | :--- | :--- | :--- |
| `contarServicios(cat)` | Implícito: `subcategorias` vacía (`for...of` no itera) o `!cat` → `0`. | Llama `contarServicios(sub)` sobre cada subcategoría (un nivel más abajo). | Suma `cat.servicios.length` + el resultado de cada subcategoría. |
| `listarCatalogo(cat, nivel)` | Implícito: `subcategorias` vacía (solo imprime la categoría y sus servicios). | Llama `listarCatalogo(sub, nivel + 1)` incrementando la sangría. | Concatena/imprime la categoría, sus servicios y el listado de cada subcategoría. |
| `profundidad(cat)` | Explícito: si `!cat` devuelve `0`; si `subcategorias.length === 0` devuelve `1`. | Llama `profundidad(sub)` sobre cada subcategoría. | Devuelve `1 + max(profundidad(sub))`. |

- **Verificación de extensibilidad**: Con el catálogo original, `contarServicios` devuelve **`9`** y `profundidad` devuelve **`3`**. Al agregar `"Oftalmología"` (con `"Evaluación oftalmológica"`, `$120.000`) dentro de `"Especializada"`, sin modificar ninguna función, `contarServicios` pasa a **`10`** y `profundidad` pasa a **`4`**.

#### Traza de la pila de llamadas: `contarServicios(Cirugías)`

```text
1. Push: contarServicios("Cirugías")          → servicios.length = 0; recorre subcategorias [Esterilización, Limpieza dental]
2.   Push: contarServicios("Esterilización")  → servicios.length = 2; subcategorias = [] (caso base)
3.   Pop:  contarServicios("Esterilización")  → retorna 2  (total en Cirugías = 0 + 2 = 2)
4.   Push: contarServicios("Limpieza dental") → servicios.length = 1; subcategorias = [] (caso base)
5.   Pop:  contarServicios("Limpieza dental") → retorna 1  (total en Cirugías = 2 + 1 = 3)
6. Pop:  contarServicios("Cirugías")          → retorna 3
```


---

### MiniReto 10: Buscar en profundidad — rutas, paquetes y rangos

#### Error más común: aplicar el descuento en cada llamada recursiva

Si en lugar de separar `_sumarServiciosRecursivo(categoria)` de `precioPaquete(categoria)`, aplicáramos `* 0.9` en cada nivel recursivo sobre `"Cirugías"`:

- **Cálculo incorrecto (descuento repetido en cada llamada)**:
  1. `Esterilización`: `($280.000 + $350.000) × 0.9 = $630.000 × 0.9 = $567.000`
  2. `Limpieza dental`: `$150.000 × 0.9 = $135.000`
  3. `Cirugías`: `($567.000 + $135.000) × 0.9 = $702.000 × 0.9 = $631.800`
  - **Resultado erróneo**: **`$631.800`** (se aplicó un descuento compuesto de $1 - 0.9^2 = \mathbf{19\%}$ en vez de $10\%$; y con 3 niveles sería $27.1\%$!).
- **Cálculo correcto (separando la suma recursiva del descuento único final)**:
  - Suma bruta: `$280.000 + $350.000 + $150.000 = $780.000`.
  - Descuento único del 10% al final: `$780.000 × 0.9 =` **`$702.000`**.

#### Verificaciones realizadas (`node pruebas/catalogo.js`)
- `buscarServicio` con retorno temprano: `"Rabia"` (`$45.000`), `"Gata"` (`$280.000`), `"Peluquería"` (`null`).
- `rutaDeServicio`: `"Gata"` → `["Patitas", "Cirugías", "Esterilización", "Gata"]`; `"Peluquería"` → `null`.
- `serviciosEnRango(catalogo, 80000, 150000)`: 5 servicios exactos (`Consulta a domicilio`, `Dermatología`, `Cardiología`, `Con anestesia`, `Triple felina`).


---

### MiniReto 11: El historial de forma recursiva

#### ¿Por qué `imprimirAlReves()` invierte el historial sin arreglos ni pilas explícitas?

En `imprimirAlReves()`, la llamada recursiva `recorrer(nodo.siguiente)` ocurre **antes** de imprimir `nodo.dato`. Por eso cada llamada queda pausada en la **pila de llamadas (call stack)** del motor JavaScript (LIFO) hasta alcanzar `nodo === null`. Cuando la recursión empieza a regresar, los marcos se desapilan en orden inverso: primero imprime el último nodo (`20/05`), luego el penúltimo (`15/03`) y al final la cabeza (`02/02`).

#### Prueba de desbordamiento con `100.000` atenciones (`node benchmarks/recursividad.js`)

- `obtenerTamanio()` y `costoTotal()` (iterativo) funcionaron sin problemas (`100.000` nodos, `$100.000.000`).
- `tamanioRecursivo()` lanzó **`RangeError: Maximum call stack size exceeded`**.
- **Causa**: A diferencia de un ciclo `while` que reutiliza una sola variable `actual` ($O(1)$ en memoria), cada llamada recursiva reserva un marco de ejecución en la call stack hasta llegar al caso base, consumiendo **$O(n)$ en memoria de pila**. Con `100.000` nodos se supera el límite de marcos simultáneos de V8/Node.js.

#### Tabla comparativa: versión iterativa vs. versión recursiva

| Operación | Iterativa (Tiempo / Memoria) | Recursiva (Tiempo / Memoria) | Versión oficial elegida y justificación |
| :--- | :---: | :---: | :--- |
| `obtenerTamanio` vs. `tamanioRecursivo` | **$O(1)$ / $O(1)$** | **$O(n)$ / $O(n)$** | **Iterativa/almacenada (`obtenerTamanio`)**: respuesta instantánea $O(1)$ sin riesgo de desbordar la pila. |
| `costoTotal` vs. `costoTotalRecursivo` | **$O(n)$ / $O(1)$** | **$O(n)$ / $O(n)$** | **Iterativa (`costoTotal`)**: misma velocidad lineal pero con espacio constante $O(1)$, segura para historiales largos. |
| `buscar` vs. `buscarRecursivo` | **$O(n)$ / $O(1)$** | **$O(n)$ / $O(n)$** | **Iterativa (`buscar`)**: evita el costo de $O(n)$ en la pila de llamadas cuando el elemento está cerca del final o no existe. |
| `imprimirAlReves` | *(requeriría pila/arreglo $O(n)$)* | **$O(n)$ / $O(n)$** | **Recursiva (solo para historiales cortos)** o iterativa con pila explícita si el historial pudiera crecer a miles de atenciones. |


---

### MiniReto 12: Patitas v1.0 — Cierre de la semana y resumen de los 12 MiniRetos

| MiniReto | Qué se construyó | Estructura elegida y por qué |
| :---: | :--- | :--- |
| **1** | `Nodo` y `pruebas/nodos.js` (Lola `$275.000` + enlace perdido) | **`Nodo`**: unidad mínima enlazada por referencia ($O(1)$) sin depender de arreglos. |
| **2** | `ListaEnlazada` con `cabeza`, `cola`, `tamanio`, inserción $O(1)$ y 6 casos | **`ListaEnlazada`**: permite agregar atenciones nuevas al final y digitalizaciones al inicio en $O(1)$ sin desplazar elementos. |
| **3** | `buscar`, `insertarDespuesDe`, `eliminar` y 6 casos borde | **`ListaEnlazada`**: inserta o desconecta nodos reasignando enlaces sin copiar el resto del historial. |
| **4** | `RegistroClinico` y `src/reporte.js` (v0.1) | **`Map` + `ListaEnlazada`**: acceso $O(1)$ al paciente por nombre + historial dinámico independiente por mascota. |
| **5** | `Cola` FIFO y benchmark `100.000` turnos (`37.41 ms` vs. `554.80 ms`) | **`Cola` con nodos**: elimina el costo $O(n)$ de `Array.shift()` logrando $O(1)$ real en atención por orden de llegada. |
| **6** | `Recepcion` con dos colas y `src/simulacion.js` (sábado) | **Dos `Cola` FIFO (`urgencias` + `generales`)**: prioriza urgencias en $O(1)$ preservando el orden de llegada dentro de cada grupo. |
| **7** | `Pila` LIFO y `Editor` (`deshacer`/`rehacer`, 8 pasos) | **Dos `Pila` LIFO**: la última acción registrada es siempre la primera en revertirse o reaplicarse en $O(1)$. |
| **8** | Simulación integrada con `Editor` y validación de sala vacía (v0.2) | **Composición de `Cola` + `Pila` + `ListaEnlazada`**: cada responsabilidad vive aislada en la estructura que mejor la resuelve. |
| **9** | `catalogo.js` (`{ nombre, servicios, subcategorias }`) recursivo | **Árbol JSON + recursión**: soporta cualquier profundidad de subcategorías sin ciclos anidados fijos. |
| **10** | `buscarServicio`, `rutaDeServicio`, `precioPaquete` (`$702.000`) y `serviciosEnRango` | **Búsqueda en profundidad (DFS)** con retorno temprano y separación de suma recursiva + descuento único final. |
| **11** | Métodos recursivos en `ListaEnlazada`, `imprimirAlReves()` sin arreglos y prueba `100.000` | **Iteración oficial ($O(1)$ memoria)** para tamaño/costo/búsqueda; recursión estudiada por su costo $O(n)$ en call stack. |
| **12** | Reorganización `estructuras/` + `dominio/`, `demo.js`, `pruebas/todo.js` y lanzamiento **v1.0** | Arquitectura modular verificada de punta a punta y probada con un clon limpio desde GitHub. |
