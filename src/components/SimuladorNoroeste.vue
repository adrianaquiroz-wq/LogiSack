<script setup>
import { ref, computed, onMounted } from 'vue';
import { obtenerDesgloseCosto, calcularEsquinaNoroeste } from '../utils/esquinaNoroeste.js';
import GuiaParametros from './GuiaParametros.vue';
import GrafoRutas from './GrafoRutas.vue';

const params = ref({
  precioGasolina: 3.74,
  rendimiento: 10,
  costoHora: 25,
  capacidadSacos: 500
});

const origenes = ref([]);
const destinos = ref([]);
const rutas = ref([]);
const resultado = ref(null);
const celdaDetalle = ref(null);
const mostrarAyuda = ref(false);
const inputArchivo = ref(null);

const totalOferta = computed(() =>
  origenes.value.reduce((acc, o) => acc + (Number(o.oferta) || 0), 0)
);

const totalDemanda = computed(() =>
  destinos.value.reduce((acc, d) => acc + (Number(d.demanda) || 0), 0)
);

function cargarEjemplo() {
  params.value = { precioGasolina: 3.74, rendimiento: 10, costoHora: 25, capacidadSacos: 500 };
  origenes.value = [
    { nombre: 'Planta El Alto (Río Seco)', oferta: 1500 },
    { nombre: 'Depósito Villa Fátima', oferta: 1000 }
  ];
  destinos.value = [
    { nombre: 'Feria 16 de Julio', demanda: 900 },
    { nombre: 'Mercado Rodríguez', demanda: 800 },
    { nombre: 'Mayorista Senkata', demanda: 800 }
  ];
  rutas.value = [
    [{ distancia: 6, tiempo: 25 }, { distancia: 16, tiempo: 55 }, { distancia: 14, tiempo: 40 }],
    [{ distancia: 18, tiempo: 60 }, { distancia: 7, tiempo: 30 }, { distancia: 24, tiempo: 75 }]
  ];
  resultado.value = null;
  celdaDetalle.value = null;
}

function agregarOrigen() {
  origenes.value.push({ nombre: `Depósito #${origenes.value.length + 1}`, oferta: 500 });
  rutas.value.push(destinos.value.map(() => ({ distancia: 10, tiempo: 30 })));
  resultado.value = null;
}

function eliminarOrigen(i) {
  if (origenes.value.length > 2) {
    origenes.value.splice(i, 1);
    rutas.value.splice(i, 1);
    resultado.value = null;
  }
}

function agregarDestino() {
  destinos.value.push({ nombre: `Cliente #${destinos.value.length + 1}`, demanda: 500 });
  rutas.value.forEach(fila => fila.push({ distancia: 10, tiempo: 30 }));
  resultado.value = null;
}

function eliminarDestino(j) {
  if (destinos.value.length > 2) {
    destinos.value.splice(j, 1);
    rutas.value.forEach(fila => fila.splice(j, 1));
    resultado.value = null;
  }
}

const modalGuardarAbierto = ref(false);
const nombreArchivoGuardar = ref('');

function abrirModalGuardar() {
  nombreArchivoGuardar.value = `LogiSack_Escenario_${new Date().toISOString().slice(0, 10)}`;
  modalGuardarAbierto.value = true;
}

function confirmarGuardarEscenario() {
  const nombreLimpio = nombreArchivoGuardar.value.trim() || `LogiSack_Escenario_${new Date().toISOString().slice(0, 10)}`;
  const nombreFinal = nombreLimpio.toLowerCase().endsWith('.json')
    ? nombreLimpio
    : `${nombreLimpio}.logisack`;

  const datosGuardar = {
    proyecto: 'LogiSack - Esquina Noroeste',
    nombreEscenario: nombreLimpio.replace(/\.json$/i, ''),
    fecha: new Date().toLocaleString(),
    params: JSON.parse(JSON.stringify(params.value)),
    origenes: JSON.parse(JSON.stringify(origenes.value)),
    destinos: JSON.parse(JSON.stringify(destinos.value)),
    rutas: JSON.parse(JSON.stringify(rutas.value))
  };

  const blob = new Blob([JSON.stringify(datosGuardar, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = nombreFinal;
  document.body.appendChild(enlace);
  enlace.click();
  document.body.removeChild(enlace);
  URL.revokeObjectURL(url);

  modalGuardarAbierto.value = false;
}

function abrirSelectorArchivo() {
  inputArchivo.value?.click();
}

function recuperarEscenario(event) {
  const archivo = event.target.files[0];
  if (!archivo) return;

  const lector = new FileReader();
  lector.onload = (e) => {
    try {
      const datos = JSON.parse(e.target.result);
      if (!datos.params || !Array.isArray(datos.origenes) || !Array.isArray(datos.destinos) || !Array.isArray(datos.rutas)) {
        alert('El archivo seleccionado no tiene un formato válido de LogiSack.');
        return;
      }
      params.value = datos.params;
      origenes.value = datos.origenes;
      destinos.value = datos.destinos;
      rutas.value = datos.rutas;
      ejecutarEsquinaNoroeste();
    } catch {
      alert('Error al leer el archivo. Sube un archivo .json guardado desde LogiSack.');
    } finally {
      event.target.value = '';
    }
  };
  lector.readAsText(archivo);
}

function desglose(i, j) {
  return obtenerDesgloseCosto(rutas.value[i][j], params.value);
}

function toggleDetalle(i, j) {
  celdaDetalle.value = (celdaDetalle.value?.i === i && celdaDetalle.value?.j === j) ? null : { i, j };
}

function ejecutarEsquinaNoroeste() {
  celdaDetalle.value = null;
  resultado.value = calcularEsquinaNoroeste(origenes.value, destinos.value, rutas.value, params.value);
}

onMounted(() => cargarEjemplo());
</script>

<template>
  <section id="aplicacion" class="bg-white rounded-2xl shadow-md border-2 border-emerald-600/30 p-3.5 sm:p-8 scroll-mt-20 space-y-8">
    <!-- CABECERA -->
    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
      <div class="flex items-center gap-3">
        <span class="bg-emerald-600 text-white font-bold px-3 py-1 rounded-lg text-sm">05</span>
        <div>
          <h2 class="text-2xl font-bold text-slate-900">Aplicación: Simulador LogiSack</h2>
          <p class="text-xs sm:text-sm text-slate-500">Haz clic en cualquier celda de ruta para ver el desglose matemático.</p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <button @click="abrirModalGuardar" type="button" class="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3 py-2 rounded-lg shadow-sm transition flex items-center gap-1.5">
  <span>💾</span><span>Guardar</span>
</button>
        <button @click="abrirSelectorArchivo" type="button" class="bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold px-3 py-2 rounded-lg shadow-sm transition flex items-center gap-1.5">
          <span>📂</span><span>Recuperar</span>
        </button>
<input ref="inputArchivo" type="file" accept=".logisack,.json" @change="recuperarEscenario" class="hidden" />
        <button @click="mostrarAyuda = !mostrarAyuda" :class="mostrarAyuda ? 'bg-blue-600 text-white' : 'bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200'" class="text-xs font-semibold px-3 py-2 rounded-lg transition">
          {{ mostrarAyuda ? '✕ Cerrar Guía' : '❓ Guía de Campos' }}
        </button>
        <button @click="cargarEjemplo" class="text-xs bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold px-3 py-2 rounded-lg transition">
          ↻ Restaurar Ejemplo
        </button>
      </div>
    </div>

    <GuiaParametros v-if="mostrarAyuda" @cerrar="mostrarAyuda = false" />

    <!-- PASO A -->
    <div>
      <h3 class="font-bold text-slate-800 mb-3 flex items-center gap-2">
        <span class="w-6 h-6 rounded-full bg-slate-800 text-white text-xs flex items-center justify-center">A</span>
        Parámetros Operativos del Vehículo y Combustible
      </h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Precio Gasolina (Bs/L)</label>
          <input type="number" step="0.01" min="0" v-model.number="params.precioGasolina" class="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold text-slate-900" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Rendimiento (km/L)</label>
          <input type="number" step="0.5" min="0.1" v-model.number="params.rendimiento" class="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold text-slate-900" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Costo Tiempo/Chofer (Bs/h)</label>
          <input type="number" step="1" min="0" v-model.number="params.costoHora" class="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold text-slate-900" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Capacidad (Sacos/Viaje)</label>
          <input type="number" step="50" min="1" v-model.number="params.capacidadSacos" class="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold text-emerald-700" />
        </div>
      </div>
    </div>

    <!-- PASO B -->
    <div>
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h3 class="font-bold text-slate-800 flex items-center gap-2">
          <span class="w-6 h-6 rounded-full bg-slate-800 text-white text-xs flex items-center justify-center">B</span>
          Rutas (Distancia y Tiempo), Oferta y Demanda
        </h3>
        <div class="flex flex-wrap gap-2">
          <button @click="agregarOrigen" class="text-xs bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-semibold px-3 py-1.5 rounded-lg">+ Agregar Origen</button>
          <button @click="agregarDestino" class="text-xs bg-blue-100 hover:bg-blue-200 text-blue-900 font-semibold px-3 py-1.5 rounded-lg">+ Agregar Destino</button>
        </div>
      </div>

      <div class="overflow-x-auto border border-slate-200 rounded-xl pb-2">
        <table class="w-full text-sm text-left border-collapse">
          <thead class="bg-slate-800 text-white">
            <tr>
              <th class="p-3 border-r border-slate-700 min-w-[190px]">Origen \ Destino</th>
              <th v-for="(dest, j) in destinos" :key="'h-'+j" class="p-2.5 border-r border-slate-700 min-w-[175px]">
                <div class="flex items-center gap-1.5">
                  <input type="text" v-model="dest.nombre" class="w-full bg-slate-700 text-white font-semibold px-2 py-1 rounded text-xs" />
                  <button v-if="destinos.length > 2" @click="eliminarDestino(j)" class="bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-white rounded px-1.5 py-0.5 text-xs font-bold">✕</button>
                </div>
              </th>
              <th class="p-3 bg-slate-900 text-amber-300 min-w-[130px] text-center">Oferta (Sacos)</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-slate-200">
            <tr v-for="(orig, i) in origenes" :key="'r-'+i">
              <td class="p-2.5 bg-slate-100 border-r border-slate-200 font-semibold">
                <div class="flex items-center gap-1.5">
                  <input type="text" v-model="orig.nombre" class="w-full bg-white border border-slate-300 px-2 py-1 rounded text-xs font-bold text-slate-800" />
                  <button v-if="origenes.length > 2" @click="eliminarOrigen(i)" class="bg-rose-100 hover:bg-rose-500 text-rose-700 hover:text-white rounded px-1.5 py-0.5 text-xs font-bold">✕</button>
                </div>
              </td>

              <td v-for="(dest, j) in destinos" :key="'c-'+i+'-'+j" @click="toggleDetalle(i, j)" class="p-2.5 border-r border-slate-200 bg-white relative cursor-pointer hover:bg-emerald-50/40">
                <div class="grid grid-cols-2 gap-1.5" @click.stop>
                  <div>
                    <label class="block text-[10px] text-slate-400 uppercase">Dist (km)</label>
                    <input type="number" min="0" step="0.5" v-model.number="rutas[i][j].distancia" @focus="celdaDetalle = { i, j }" class="w-full border border-slate-300 rounded px-1.5 py-1 text-xs font-medium" />
                  </div>
                  <div>
                    <label class="block text-[10px] text-slate-400 uppercase">Tiempo (min)</label>
                    <input type="number" min="0" step="5" v-model.number="rutas[i][j].tiempo" @focus="celdaDetalle = { i, j }" class="w-full border border-slate-300 rounded px-1.5 py-1 text-xs font-medium" />
                  </div>
                </div>

                <div class="mt-2 flex items-center justify-between text-[11px]">
                  <span class="text-emerald-600 font-medium underline decoration-dotted">Ver cálculo</span>
                  <span class="text-slate-600">Costo: <strong class="text-slate-900">{{ desglose(i, j).costoUnitario.toFixed(4) }} Bs</strong></span>
                </div>

                <div v-if="celdaDetalle?.i === i && celdaDetalle?.j === j" @click.stop class="absolute z-30 left-2 right-2 top-full mt-1 bg-slate-900 text-white p-3 rounded-xl shadow-xl border border-emerald-500/50 text-xs space-y-1.5 min-w-[235px]">
                  <div class="flex items-center justify-between border-b border-slate-700 pb-1">
                    <span class="font-bold text-emerald-400">Desglose Costo Unitario</span>
                    <button @click="celdaDetalle = null" class="text-slate-400 hover:text-white font-bold px-1">✕</button>
                  </div>
                  <p>⛽ <strong>Gasolina:</strong> ({{ desglose(i, j).dist }} / {{ desglose(i, j).rendimiento }}) × {{ desglose(i, j).precioGas }} = <span class="text-amber-300 font-semibold">{{ desglose(i, j).costoCombustible.toFixed(2) }} Bs</span></p>
                  <p>⏱️ <strong>Tiempo:</strong> ({{ desglose(i, j).tiempoMin }} / 60 h) × {{ desglose(i, j).costoHora }} = <span class="text-amber-300 font-semibold">{{ desglose(i, j).costoTiempo.toFixed(2) }} Bs</span></p>
                  <p class="border-t border-slate-700 pt-1 text-emerald-300 font-bold">📦 Por saco: {{ desglose(i, j).costoViajeTotal.toFixed(2) }} / {{ desglose(i, j).capacidad }} = {{ desglose(i, j).costoUnitario.toFixed(4) }} Bs</p>
                </div>
              </td>

              <td class="p-2.5 bg-amber-50/70 text-center">
                <input type="number" min="0" v-model.number="orig.oferta" class="w-24 bg-white border border-amber-300 rounded px-2 py-1 text-sm font-bold text-amber-900 text-right" />
              </td>
            </tr>

            <tr class="bg-emerald-50/70 border-t-2 border-emerald-200">
              <td class="p-2.5 font-bold text-emerald-900 border-r border-slate-200">Demanda (Sacos)</td>
              <td v-for="(dest, j) in destinos" :key="'dem-'+j" class="p-2.5 border-r border-slate-200 text-center">
                <input type="number" min="0" v-model.number="dest.demanda" class="w-24 bg-white border border-emerald-300 rounded px-2 py-1 text-sm font-bold text-emerald-900 text-right" />
              </td>
              <td class="p-2.5 bg-slate-100 text-center text-xs text-slate-500 font-semibold">Oferta / Demanda</td>
            </tr>
          </tbody>

          <tfoot class="bg-slate-100 font-bold text-xs text-slate-700 border-t-2 border-slate-300">
            <tr>
              <td class="p-2.5">TOTALES</td>
              <td :colspan="destinos.length" class="p-2.5 text-center">Suma Demanda: <span class="text-emerald-700 text-sm">{{ totalDemanda }} sacos</span></td>
              <td class="p-2.5 text-center">Suma Oferta: <span class="text-amber-700 text-sm">{{ totalOferta }} sacos</span></td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div class="mt-5 flex justify-center">
        <button @click="ejecutarEsquinaNoroeste" class="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base px-8 py-3.5 rounded-xl shadow-lg transition">
          ⚡ Generar Matriz y Calcular Esquina Noroeste
        </button>
      </div>
    </div>

    <!-- RESULTADOS -->
    <div v-if="resultado" class="pt-6 border-t-2 border-dashed border-slate-200 space-y-8">
      <div v-if="resultado.mensajeBalance" class="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-xl text-sm">
        ℹ️ {{ resultado.mensajeBalance }}
      </div>

      <div class="grid sm:grid-cols-3 gap-4">
        <div class="bg-emerald-50 border border-emerald-200 p-4 rounded-xl">
          <p class="text-xs font-semibold text-emerald-700 uppercase">Costo Total de Distribución (Z)</p>
          <p class="text-2xl sm:text-3xl font-extrabold text-emerald-950 mt-1">{{ resultado.costoTotal.toFixed(2) }} Bs</p>
        </div>
        <div class="bg-slate-100 border border-slate-200 p-4 rounded-xl">
          <p class="text-xs font-semibold text-slate-600 uppercase">Sacos Despachados (Reales)</p>
          <p class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">{{ resultado.sacosReales }} unid.</p>
        </div>
        <div class="bg-amber-50 border border-amber-200 p-4 rounded-xl">
          <p class="text-xs font-semibold text-amber-700 uppercase">Total de Viajes Estimados</p>
          <p class="text-2xl sm:text-3xl font-extrabold text-amber-950 mt-1">{{ resultado.totalViajes }} viajes</p>
        </div>
      </div>

      <!-- 1. MATRIZ -->
      <div>
        <h4 class="font-bold text-slate-900 mb-3 text-lg">1. Matriz Resultante (Método de la Esquina Noroeste)</h4>
        <div class="overflow-x-auto border border-slate-300 rounded-xl">
          <table class="w-full text-sm border-collapse">
            <thead class="bg-slate-800 text-white">
              <tr>
                <th class="p-3 text-left">Origen \ Destino</th>
                <th v-for="(colName, j) in resultado.columnas" :key="'rc-'+j" class="p-3 text-center border-l border-slate-700">{{ colName }}</th>
                <th class="p-3 text-center bg-slate-900 border-l border-slate-700">Oferta</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              <tr v-for="(fila, i) in resultado.matriz" :key="'rf-'+i">
                <td class="p-3 font-bold bg-slate-100 border-r border-slate-200">{{ resultado.filas[i] }}</td>
                <td v-for="(celda, j) in fila" :key="'rcell-'+i+'-'+j" :class="celda.asignado > 0 ? 'bg-emerald-50/90' : 'bg-white'" class="p-3 border-r border-slate-200">
                  <div class="flex justify-between text-xs text-slate-500 mb-1">
                    <span>Costo:</span>
                    <span class="font-mono bg-slate-200/80 text-slate-800 px-1.5 py-0.5 rounded">{{ celda.costo.toFixed(4) }} Bs</span>
                  </div>
                  <div v-if="celda.asignado > 0" class="mt-2 text-center">
                    <span class="inline-block bg-emerald-600 text-white font-bold px-2.5 py-1 rounded-lg text-sm">{{ celda.asignado }} sacos</span>
                    <p class="text-[11px] text-emerald-800 font-medium mt-1">Sub: {{ (celda.asignado * celda.costo).toFixed(2) }} Bs <span v-if="!celda.esFicticio">({{ celda.viajes }} viajes)</span></p>
                  </div>
                  <div v-else class="mt-2 text-center text-slate-300 text-xs">—</div>
                </td>
                <td class="p-3 font-bold text-center bg-amber-50/50">{{ resultado.ofertas[i] }}</td>
              </tr>
            </tbody>
            <tfoot class="bg-slate-100 font-bold border-t-2 border-slate-300">
              <tr>
                <td class="p-3">Demanda</td>
                <td v-for="(dem, j) in resultado.demandas" :key="'rd-'+j" class="p-3 text-center border-l border-slate-200">{{ dem }}</td>
                <td class="p-3 text-center bg-slate-200">{{ resultado.totalBalanceado }}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <!-- 2. GRAFO -->
      <GrafoRutas :resultado="resultado" />

      <!-- 3. INTERPRETACIÓN -->
      <div class="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-6 space-y-4">
        <h4 class="font-bold text-slate-900 text-lg">📋 3. Interpretación de Resultados y Plan Operativo de Despacho</h4>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
            <h5 class="font-bold text-sm text-slate-800 uppercase border-b pb-2">Instrucciones de Envío (Qué hacer)</h5>
            <ul class="space-y-2 text-sm text-slate-700">
              <li v-for="(envio, idx) in resultado.enviosReales" :key="'txt-'+idx">
                <strong>{{ idx + 1 }}.</strong> Desde <strong>{{ envio.origen }}</strong> enviar <strong class="text-emerald-700">{{ envio.cantidad }} sacos</strong> hacia <strong>{{ envio.destino }}</strong> ({{ envio.viajes }} {{ envio.viajes === 1 ? 'viaje' : 'viajes' }}, costo: <strong>{{ envio.subtotal.toFixed(2) }} Bs</strong>).
              </li>
            </ul>
            <div v-for="(fict, idx) in resultado.enviosFicticios" :key="'fict-'+idx" class="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-900">
              <span v-if="fict.destino.includes('Ficticio')">⚠️ <strong>Inventario sobrante:</strong> En <strong>{{ fict.origen }}</strong> quedarán <strong>{{ fict.cantidad }} sacos</strong> en bodega.</span>
              <span v-else>⚠️ <strong>Déficit:</strong> <strong>{{ fict.destino }}</strong> quedará con <strong>{{ fict.cantidad }} sacos</strong> pendientes.</span>
            </div>
            <p v-if="resultado.rutaMasCostosa" class="pt-2 border-t text-xs text-slate-600">
              💡 <strong>Conclusión:</strong> Para mover <strong>{{ resultado.sacosReales }} sacos</strong> en <strong>{{ resultado.totalViajes }} viajes</strong>, el costo mínimo es <strong>{{ resultado.costoTotal.toFixed(2) }} Bs</strong> ({{ resultado.costoPromedioSaco.toFixed(4) }} Bs/saco). Mayor impacto: <strong>{{ resultado.rutaMasCostosa.origen }} → {{ resultado.rutaMasCostosa.destino }}</strong> ({{ resultado.rutaMasCostosa.porcentajeCosto.toFixed(1) }}%).
            </p>
          </div>

          <div class="bg-white p-4 rounded-xl border border-slate-200 space-y-4">
            <h5 class="font-bold text-sm text-slate-800 uppercase border-b pb-2">Distribución Visual de Carga y Presupuesto</h5>
            <div v-for="(envio, idx) in resultado.enviosReales" :key="'bar-'+idx" class="space-y-1">
              <div class="flex justify-between text-xs font-semibold">
                <span>{{ envio.origen }} → {{ envio.destino }}</span>
                <span class="text-emerald-700">{{ envio.subtotal.toFixed(2) }} Bs ({{ envio.porcentajeCosto.toFixed(1) }}%)</span>
              </div>
              <div class="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div class="bg-emerald-500 h-3 rounded-full" :style="{ width: envio.porcentajeCosto + '%' }"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- MODAL BONITO PARA GUARDAR ESCENARIO -->
    <div
      v-if="modalGuardarAbierto"
      @click="modalGuardarAbierto = false"
      class="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        @click.stop
        class="bg-white border border-slate-200 rounded-2xl w-full max-w-md p-5 sm:p-6 shadow-2xl space-y-4"
      >
        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
          <div class="flex items-center gap-2">
            <span class="bg-emerald-100 text-emerald-700 p-2 rounded-lg text-base">💾</span>
            <div>
              <h3 class="font-bold text-slate-900 text-base">Guardar Escenario</h3>
              <p class="text-xs text-slate-500">Se descargará un archivo .json con tus datos actuales</p>
            </div>
          </div>
          <button
            @click="modalGuardarAbierto = false"
            class="text-slate-400 hover:text-slate-700 font-bold text-sm px-2 py-1 rounded-lg"
          >
            ✕
          </button>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1.5">
            Nombre del archivo
          </label>
          <div class="flex items-center border border-slate-300 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-emerald-500">
            <input
              type="text"
              v-model="nombreArchivoGuardar"
              @keyup.enter="confirmarGuardarEscenario"
              placeholder="Ej: Escenario_Feria_16_Julio"
              class="w-full px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none"
            />
            <span class="bg-slate-100 text-slate-500 text-xs font-mono px-3 py-2.5 border-l border-slate-200">
              .logisack
            </span>
          </div>
        </div>

        <div class="flex items-center justify-end gap-2 pt-2">
          <button
            @click="modalGuardarAbierto = false"
            type="button"
            class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
          >
            Cancelar
          </button>
          <button
            @click="confirmarGuardarEscenario"
            type="button"
            class="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md shadow-emerald-600/20 transition flex items-center gap-1.5"
          >
            <span>⬇</span>
            <span>Descargar Archivo</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>