function crearCatalogoBase() {
  return {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
      {
        nombre: "Consultas",
        servicios: [
          { nombre: "Consulta general", precio: 60000 },
          { nombre: "Consulta a domicilio", precio: 90000 },
        ],
        subcategorias: [
          {
            nombre: "Especializada",
            servicios: [
              { nombre: "Dermatología", precio: 110000 },
              { nombre: "Cardiología", precio: 130000 },
            ],
            subcategorias: [],
          },
        ],
      },
      {
        nombre: "Cirugías",
        servicios: [],
        subcategorias: [
          {
            nombre: "Esterilización",
            servicios: [
              { nombre: "Gata", precio: 280000 },
              { nombre: "Perra", precio: 350000 },
            ],
            subcategorias: [],
          },
          {
            nombre: "Limpieza dental",
            servicios: [{ nombre: "Con anestesia", precio: 150000 }],
            subcategorias: [],
          },
        ],
      },
      {
        nombre: "Vacunas",
        servicios: [
          { nombre: "Rabia", precio: 45000 },
          { nombre: "Triple felina", precio: 85000 },
        ],
        subcategorias: [],
      },
    ],
  };
}

const catalogo = crearCatalogoBase();

function contarServicios(categoria) {
  if (!categoria) return 0;
  let total = categoria.servicios.length;
  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);
  }
  return total;
}

function listarCatalogo(categoria, nivel = 0, imprimir = true) {
  if (!categoria) return [];
  const sangria = "  ".repeat(nivel);
  const lineas = [`${sangria}- ${categoria.nombre}`];
  if (imprimir) console.log(lineas[0]);

  for (const servicio of categoria.servicios) {
    const lineaServ = `${"  ".repeat(nivel + 1)}* ${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`;
    lineas.push(lineaServ);
    if (imprimir) console.log(lineaServ);
  }

  for (const sub of categoria.subcategorias) {
    const subLineas = listarCatalogo(sub, nivel + 1, imprimir);
    lineas.push(...subLineas);
  }

  return lineas;
}

function profundidad(categoria) {
  if (!categoria) return 0;
  if (categoria.subcategorias.length === 0) return 1;
  let maxSub = 0;
  for (const sub of categoria.subcategorias) {
    const p = profundidad(sub);
    if (p > maxSub) maxSub = p;
  }
  return 1 + maxSub;
}

function agregarOftalmologia(cat = catalogo) {
  const consultas = cat.subcategorias.find((c) => c.nombre === "Consultas");
  const especializada = consultas.subcategorias.find(
    (c) => c.nombre === "Especializada"
  );
  const yaExiste = especializada.subcategorias.some(
    (c) => c.nombre === "Oftalmología"
  );
  if (!yaExiste) {
    especializada.subcategorias.push({
      nombre: "Oftalmología",
      servicios: [{ nombre: "Evaluación oftalmológica", precio: 120000 }],
      subcategorias: [],
    });
  }
  return especializada;
}

function buscarServicio(categoria, nombre) {
  if (!categoria) return null;
  const objetivo = nombre.trim().toLowerCase();

  for (const servicio of categoria.servicios) {
    if (servicio.nombre.toLowerCase() === objetivo) {
      return servicio; // retorno temprano inmediato
    }
  }

  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado; // detiene la búsqueda apenas encuentra
    }
  }

  return null;
}

function rutaDeServicio(categoria, nombre) {
  if (!categoria) return null;
  const objetivo = nombre.trim().toLowerCase();

  for (const servicio of categoria.servicios) {
    if (servicio.nombre.toLowerCase() === objetivo) {
      return [categoria.nombre, servicio.nombre];
    }
  }

  for (const sub of categoria.subcategorias) {
    const subRuta = rutaDeServicio(sub, nombre);
    if (subRuta !== null) {
      return [categoria.nombre, ...subRuta];
    }
  }

  return null;
}

function _sumarServiciosRecursivo(categoria) {
  if (!categoria) return 0;
  let suma = 0;
  for (const servicio of categoria.servicios) {
    suma += servicio.precio;
  }
  for (const sub of categoria.subcategorias) {
    suma += _sumarServiciosRecursivo(sub);
  }
  return suma;
}

function precioPaquete(categoria) {
  const totalBruto = _sumarServiciosRecursivo(categoria);
  return Math.round(totalBruto * 0.9);
}

function serviciosEnRango(categoria, min, max) {
  if (!categoria) return [];
  const resultados = [];

  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) {
      resultados.push(servicio);
    }
  }

  for (const sub of categoria.subcategorias) {
    resultados.push(...serviciosEnRango(sub, min, max));
  }

  return resultados;
}

module.exports = {
  catalogo,
  crearCatalogoBase,
  contarServicios,
  listarCatalogo,
  profundidad,
  agregarOftalmologia,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
};
