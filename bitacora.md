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
