const Cola = require("../estructuras/Cola");

function horaAMinutos(horaStr) {
  const [h, m] = String(horaStr).split(":").map(Number);
  return h * 60 + m;
}

function minutosAHora(totalMinutos) {
  const h = Math.floor(totalMinutos / 60);
  const m = totalMinutos % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  registrarLlegada(turno) {
    if (!turno || !turno.mascota || !turno.hora || !turno.tipo) {
      throw new Error("Turno incompleto: se requiere mascota, hora y tipo.");
    }
    const tipo = turno.tipo.trim().toLowerCase();
    const normalizado = { ...turno, tipo };
    if (tipo === "urgencia") {
      this.urgencias.encolar(normalizado);
    } else if (tipo === "general") {
      this.generales.encolar(normalizado);
    } else {
      throw new Error("El tipo debe ser 'urgencia' o 'general'.");
    }
    return normalizado;
  }

  llamarSiguiente() {
    if (!this.urgencias.estaVacia()) {
      return this.urgencias.desencolar();
    }
    return this.generales.desencolar();
  }

  estaVacia() {
    return this.urgencias.estaVacia() && this.generales.estaVacia();
  }

  tamanio() {
    return this.urgencias.tamanio() + this.generales.tamanio();
  }
}

function simularManana(turnos, duracionMinutos = 20) {
  const pendientes = turnos
    .map((t) => ({
      ...t,
      minutoLlegada:
        typeof t.minutoLlegada === "number"
          ? t.minutoLlegada
          : horaAMinutos(t.hora),
    }))
    .sort((a, b) => a.minutoLlegada - b.minutoLlegada);

  const recepcion = new Recepcion();
  const atenciones = [];
  let reloj = pendientes.length > 0 ? pendientes[0].minutoLlegada : 0;
  let i = 0;

  while (i < pendientes.length || !recepcion.estaVacia()) {
    while (i < pendientes.length && pendientes[i].minutoLlegada <= reloj) {
      recepcion.registrarLlegada(pendientes[i]);
      i++;
    }

    const siguiente = recepcion.llamarSiguiente();
    if (!siguiente) {
      reloj = pendientes[i].minutoLlegada;
      continue;
    }

    const inicio = reloj;
    const fin = inicio + duracionMinutos;
    const espera = inicio - siguiente.minutoLlegada;

    atenciones.push({
      ...siguiente,
      horaAtencion: minutosAHora(inicio),
      horaFin: minutosAHora(fin),
      inicio,
      fin,
      espera,
    });

    reloj = fin;
  }

  const promedio = (tipo) => {
    const grupo = atenciones.filter((a) => a.tipo === tipo);
    if (grupo.length === 0) return 0;
    const suma = grupo.reduce((acc, a) => acc + a.espera, 0);
    return suma / grupo.length;
  };

  return {
    atenciones,
    promedioUrgencias: promedio("urgencia"),
    promedioGenerales: promedio("general"),
    recepcionFinal: recepcion,
  };
}

module.exports = {
  Recepcion,
  simularManana,
  horaAMinutos,
  minutosAHora,
};
