<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  resultado: { type: Object, required: true }
});

const grafoAmpliado = ref(false);

const grafoSVG = computed(() => {
  const filasReales = props.resultado.filas.length;
  const colsReales = props.resultado.columnas.length;
  const maxNodos = Math.max(filasReales, colsReales);

  // Mayor ancho total (960) y nodos más centrados (280 y 680) para que ningún nombre se corte
  const width = 960;
  const height = Math.max(360, maxNodos * 115);
  const xOrigen = 280;
  const xDestino = 680;
  const radioNodo = 24;

  const nodosOrigen = props.resultado.filas.map((nombre, i) => ({
    nombre,
    cantidad: props.resultado.ofertas[i],
    x: xOrigen,
    y: ((i + 1) * height) / (filasReales + 1)
  }));

  const nodosDestino = props.resultado.columnas.map((nombre, j) => ({
    nombre,
    cantidad: props.resultado.demandas[j],
    x: xDestino,
    y: ((j + 1) * height) / (colsReales + 1)
  }));

  const aristas = [];
  const maxAsignado = Math.max(1, ...props.resultado.matriz.flat().map(c => c.asignado));

  for (let i = 0; i < filasReales; i++) {
    for (let j = 0; j < colsReales; j++) {
      const celda = props.resultado.matriz[i][j];
      if (celda.asignado > 0) {
        const o = nodosOrigen[i];
        const d = nodosDestino[j];
        const dx = d.x - o.x;
        const dy = d.y - o.y;
        const dist = Math.hypot(dx, dy) || 1;
        const x2 = d.x - (dx / dist) * (radioNodo + 4);
        const y2 = d.y - (dy / dist) * (radioNodo + 4);

        const factor = (i + j) % 2 === 0 ? 0.42 : 0.58;
        aristas.push({
          x1: o.x,
          y1: o.y,
          x2,
          y2,
          midX: o.x + dx * factor,
          midY: o.y + dy * factor,
          grosor: 2 + (celda.asignado / maxAsignado) * 3.5,
          texto: `${celda.asignado} sacos (${(celda.asignado * celda.costo).toFixed(1)} Bs)`
        });
      }
    }
  }

  return { width, height, nodosOrigen, nodosDestino, aristas };
});
</script>

<template>
  <div>
    <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
      <h4 class="font-bold text-slate-900 text-lg">2. Grafo de Rutas Activas de Distribución</h4>
      <button @click="grafoAmpliado = true" class="text-xs bg-slate-800 hover:bg-slate-700 text-emerald-300 font-semibold px-3 py-1.5 rounded-lg transition">
        🔍 Ampliar Grafo
      </button>
    </div>
    <p class="text-xs text-slate-500 mb-3">
      Representación visual de las asignaciones óptimas (Orígenes → Destinos). <strong>Toca la gráfica para verla en grande.</strong>
    </p>

    <div @click="grafoAmpliado = true" class="bg-slate-900 rounded-2xl p-3 sm:p-5 flex justify-center border border-slate-800 cursor-zoom-in hover:ring-2 hover:ring-emerald-500 transition">
      <svg :viewBox="`0 0 ${grafoSVG.width} ${grafoSVG.height}`" preserveAspectRatio="xMidYMid meet" class="w-full h-auto max-h-[540px]">
        <defs>
          <marker id="arrowhead" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="10" refX="10" refY="5" orient="auto">
            <polygon points="0 0, 12 5, 0 10" fill="#34d399" />
          </marker>
        </defs>
        <g v-for="(arista, idx) in grafoSVG.aristas" :key="'edge-'+idx">
          <line :x1="arista.x1" :y1="arista.y1" :x2="arista.x2" :y2="arista.y2" stroke="#34d399" :stroke-width="arista.grosor" stroke-opacity="0.85" marker-end="url(#arrowhead)" />
          <rect :x="arista.midX - 72" :y="arista.midY - 14" width="144" height="28" rx="6" fill="#0f172a" stroke="#34d399" stroke-width="1.2" />
          <text :x="arista.midX" :y="arista.midY + 4" text-anchor="middle" fill="#ecfdf5" font-size="11" font-weight="bold">{{ arista.texto }}</text>
        </g>
        <g v-for="(nodo, idx) in grafoSVG.nodosOrigen" :key="'no-'+idx">
          <circle :cx="nodo.x" :cy="nodo.y" r="24" fill="#f59e0b" stroke="#fef3c7" stroke-width="2.5" />
          <text :x="nodo.x" :y="nodo.y + 4" text-anchor="middle" fill="#451a03" font-size="11" font-weight="bold">O{{ idx + 1 }}</text>
          <text :x="nodo.x - 32" :y="nodo.y - 4" text-anchor="end" fill="#f8fafc" font-size="12" font-weight="bold">{{ nodo.nombre }}</text>
          <text :x="nodo.x - 32" :y="nodo.y + 12" text-anchor="end" fill="#fbbf24" font-size="11">Oferta: {{ nodo.cantidad }}</text>
        </g>
        <g v-for="(nodo, idx) in grafoSVG.nodosDestino" :key="'nd-'+idx">
          <circle :cx="nodo.x" :cy="nodo.y" r="24" fill="#3b82f6" stroke="#dbeafe" stroke-width="2.5" />
          <text :x="nodo.x" :y="nodo.y + 4" text-anchor="middle" fill="#eff6ff" font-size="11" font-weight="bold">D{{ idx + 1 }}</text>
          <text :x="nodo.x + 32" :y="nodo.y - 4" text-anchor="start" fill="#f8fafc" font-size="12" font-weight="bold">{{ nodo.nombre }}</text>
          <text :x="nodo.x + 32" :y="nodo.y + 12" text-anchor="start" fill="#93c5fd" font-size="11">Demanda: {{ nodo.cantidad }}</text>
        </g>
      </svg>
    </div>

    <!-- MODAL AMPLIADO SIN RECORTE LATERAL -->
    <div v-if="grafoAmpliado" @click="grafoAmpliado = false" class="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-2 sm:p-6">
      <div @click.stop class="bg-slate-900 border border-emerald-500/40 rounded-2xl w-full max-w-6xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        <div class="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800 shrink-0">
          <div>
            <h4 class="text-white font-bold text-sm sm:text-base">Grafo de Rutas Activas — Vista Ampliada</h4>
            <p class="text-[11px] text-slate-400">Desliza horizontalmente para recorrer de extremo a extremo.</p>
          </div>
          <button @click="grafoAmpliado = false" class="bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs px-3 py-1.5 rounded-lg shrink-0">✕ Cerrar</button>
        </div>

        <!-- Se quitó justify-center para que el scroll horizontal inicie en 0 (borde izquierdo) y no corte los textos -->
        <div class="overflow-x-auto overflow-y-auto p-4 flex-1">
          <div class="min-w-[860px] mx-auto">
            <svg :viewBox="`0 0 ${grafoSVG.width} ${grafoSVG.height}`" preserveAspectRatio="xMidYMid meet" class="w-full h-auto block">
              <defs>
                <marker id="arrowhead-modal" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="10" refX="10" refY="5" orient="auto">
                  <polygon points="0 0, 12 5, 0 10" fill="#34d399" />
                </marker>
              </defs>
              <g v-for="(arista, idx) in grafoSVG.aristas" :key="'medge-'+idx">
                <line :x1="arista.x1" :y1="arista.y1" :x2="arista.x2" :y2="arista.y2" stroke="#34d399" :stroke-width="arista.grosor" stroke-opacity="0.85" marker-end="url(#arrowhead-modal)" />
                <rect :x="arista.midX - 72" :y="arista.midY - 14" width="144" height="28" rx="6" fill="#0f172a" stroke="#34d399" stroke-width="1.2" />
                <text :x="arista.midX" :y="arista.midY + 4" text-anchor="middle" fill="#ecfdf5" font-size="11" font-weight="bold">{{ arista.texto }}</text>
              </g>
              <g v-for="(nodo, idx) in grafoSVG.nodosOrigen" :key="'mno-'+idx">
                <circle :cx="nodo.x" :cy="nodo.y" r="24" fill="#f59e0b" stroke="#fef3c7" stroke-width="2.5" />
                <text :x="nodo.x" :y="nodo.y + 4" text-anchor="middle" fill="#451a03" font-size="11" font-weight="bold">O{{ idx + 1 }}</text>
                <text :x="nodo.x - 32" :y="nodo.y - 4" text-anchor="end" fill="#f8fafc" font-size="12" font-weight="bold">{{ nodo.nombre }}</text>
                <text :x="nodo.x - 32" :y="nodo.y + 12" text-anchor="end" fill="#fbbf24" font-size="11">Oferta: {{ nodo.cantidad }}</text>
              </g>
              <g v-for="(nodo, idx) in grafoSVG.nodosDestino" :key="'mnd-'+idx">
                <circle :cx="nodo.x" :cy="nodo.y" r="24" fill="#3b82f6" stroke="#dbeafe" stroke-width="2.5" />
                <text :x="nodo.x" :y="nodo.y + 4" text-anchor="middle" fill="#eff6ff" font-size="11" font-weight="bold">D{{ idx + 1 }}</text>
                <text :x="nodo.x + 32" :y="nodo.y - 4" text-anchor="start" fill="#f8fafc" font-size="12" font-weight="bold">{{ nodo.nombre }}</text>
                <text :x="nodo.x + 32" :y="nodo.y + 12" text-anchor="start" fill="#93c5fd" font-size="11">Demanda: {{ nodo.cantidad }}</text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>