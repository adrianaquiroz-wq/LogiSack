export function obtenerDesgloseCosto(ruta, params) {
  const dist = Number(ruta.distancia) || 0;
  const tiempoMin = Number(ruta.tiempo) || 0;

  const rendimiento = Math.max(0.1, Number(params.rendimiento) || 10);
  const precioGas = Math.max(0, Number(params.precioGasolina) || 0);
  const costoHora = Math.max(0, Number(params.costoHora) || 0);
  const capacidad = Math.max(1, Number(params.capacidadSacos) || 500);

  const litrosUsados = dist / rendimiento;
  const costoCombustible = litrosUsados * precioGas;
  const horasUsadas = tiempoMin / 60;
  const costoTiempo = horasUsadas * costoHora;
  const costoViajeTotal = costoCombustible + costoTiempo;
  const costoUnitario = costoViajeTotal / capacidad;

  return {
    dist,
    tiempoMin,
    rendimiento,
    precioGas,
    costoHora,
    capacidad,
    litrosUsados,
    costoCombustible,
    horasUsadas,
    costoTiempo,
    costoViajeTotal,
    costoUnitario
  };
}

export function calcularEsquinaNoroeste(origenes, destinos, rutas, params) {
  const filas = origenes.map(o => o.nombre);
  const columnas = destinos.map(d => d.nombre);
  const ofertas = origenes.map(o => Math.max(0, Number(o.oferta) || 0));
  const demandas = destinos.map(d => Math.max(0, Number(d.demanda) || 0));

  const matrizCostos = origenes.map((_, i) =>
    destinos.map((_, j) => ({
      costo: obtenerDesgloseCosto(rutas[i][j], params).costoUnitario,
      esFicticio: false
    }))
  );

  const sumO = ofertas.reduce((a, b) => a + b, 0);
  const sumD = demandas.reduce((a, b) => a + b, 0);
  let mensajeBalance = null;

  if (sumO > sumD) {
    const diff = sumO - sumD;
    columnas.push('Destino Ficticio (Excedente)');
    demandas.push(diff);
    matrizCostos.forEach(fila => fila.push({ costo: 0, esFicticio: true }));
    mensajeBalance = `Sistema desbalanceado (Oferta ${sumO} > Demanda ${sumD}): Se agregó una columna ficticia de ${diff} sacos con costo 0 Bs.`;
  } else if (sumD > sumO) {
    const diff = sumD - sumO;
    filas.push('Origen Ficticio (Déficit)');
    ofertas.push(diff);
    const filaFicticia = columnas.map(() => ({ costo: 0, esFicticio: true }));
    matrizCostos.push(filaFicticia);
    mensajeBalance = `Sistema desbalanceado (Demanda ${sumD} > Oferta ${sumO}): Se agregó una fila ficticia de ${diff} sacos con costo 0 Bs.`;
  }

  const m = filas.length;
  const n = columnas.length;
  const ofertaRestante = [...ofertas];
  const demandaRestante = [...demandas];

  const matriz = Array.from({ length: m }, (_, i) =>
    Array.from({ length: n }, (_, j) => ({
      costo: matrizCostos[i][j].costo,
      esFicticio: matrizCostos[i][j].esFicticio,
      asignado: 0,
      viajes: 0
    }))
  );

  let i = 0;
  let j = 0;
  const capacidad = Math.max(1, Number(params.capacidadSacos) || 500);
  const enviosReales = [];
  const enviosFicticios = [];

  while (i < m && j < n) {
    const cantidad = Math.min(ofertaRestante[i], demandaRestante[j]);
    const viajesCalc = matriz[i][j].esFicticio ? 0 : Math.ceil(cantidad / capacidad);
    matriz[i][j].asignado = cantidad;
    matriz[i][j].viajes = viajesCalc;

    if (cantidad > 0) {
      const subtotal = cantidad * matriz[i][j].costo;
      const item = {
        origen: filas[i],
        destino: columnas[j],
        cantidad,
        costoUnitario: matriz[i][j].costo,
        subtotal,
        viajes: viajesCalc
      };
      if (matriz[i][j].esFicticio) {
        enviosFicticios.push(item);
      } else {
        enviosReales.push(item);
      }
    }

    ofertaRestante[i] -= cantidad;
    demandaRestante[j] -= cantidad;

    if (ofertaRestante[i] === 0 && demandaRestante[j] === 0) {
      i++;
      j++;
    } else if (ofertaRestante[i] === 0) {
      i++;
    } else {
      j++;
    }
  }

  let costoTotal = 0;
  let sacosReales = 0;
  let totalViajes = 0;

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      const celda = matriz[r][c];
      if (celda.asignado > 0) {
        costoTotal += celda.asignado * celda.costo;
        if (!celda.esFicticio) {
          sacosReales += celda.asignado;
          totalViajes += celda.viajes;
        }
      }
    }
  }

  enviosReales.forEach(envio => {
    envio.porcentajeCosto = costoTotal > 0 ? (envio.subtotal / costoTotal) * 100 : 0;
    envio.porcentajeCarga = sacosReales > 0 ? (envio.cantidad / sacosReales) * 100 : 0;
  });

  const rutaMasCostosa = enviosReales.length > 0
    ? [...enviosReales].sort((a, b) => b.subtotal - a.subtotal)[0]
    : null;

  const costoPromedioSaco = sacosReales > 0 ? costoTotal / sacosReales : 0;

  return {
    filas,
    columnas,
    ofertas,
    demandas,
    totalBalanceado: Math.max(sumO, sumD),
    matriz,
    costoTotal,
    sacosReales,
    totalViajes,
    mensajeBalance,
    enviosReales,
    enviosFicticios,
    rutaMasCostosa,
    costoPromedioSaco
  };
}