<script setup>
defineEmits(['cerrar']);
</script>

<template>
  <div class="bg-blue-50/80 border border-blue-200 rounded-xl p-5 text-xs sm:text-sm text-slate-700 space-y-4">
    <div class="flex items-center justify-between border-b border-blue-200 pb-2">
      <h3 class="font-bold text-blue-950 text-sm sm:text-base">📖 Definición de los Parámetros de Entrada</h3>
      <button @click="$emit('cerrar')" class="text-blue-700 hover:text-blue-950 font-bold text-xs">Ocultar</button>
    </div>

    <div class="grid md:grid-cols-2 gap-4">
      <div class="bg-white p-3.5 rounded-lg border border-blue-100 space-y-2">
        <p class="font-bold text-xs uppercase tracking-wider text-blue-800">Bloque A: Datos del Vehículo</p>
        <ul class="space-y-1.5 text-xs leading-relaxed">
          <li><strong>Precio Gasolina (Bs/L):</strong> Costo actual por litro de combustible utilizado por el vehículo de reparto.</li>
          <li><strong>Rendimiento (km/L):</strong> Cantidad promedio de kilómetros que recorre el camión con un litro de combustible.</li>
          <li><strong>Costo Tiempo/Chofer (Bs/h):</strong> Costo operativo por cada hora de ruta (salario del conductor y desgaste por tiempo).</li>
          <li><strong>Capacidad (Sacos/Viaje):</strong> Límite máximo de sacos que puede transportar el camión en un solo viaje.</li>
        </ul>
      </div>

      <div class="bg-white p-3.5 rounded-lg border border-blue-100 space-y-2">
        <p class="font-bold text-xs uppercase tracking-wider text-blue-800">Bloque B: Matriz de Rutas y Cantidades</p>
        <ul class="space-y-1.5 text-xs leading-relaxed">
          <li><strong>Origen / Destino:</strong> Nombres editables de las plantas/depósitos de salida y los mercados/clientes de entrega.</li>
          <li><strong>Dist (km):</strong> Distancia vial en kilómetros entre un origen específico y un destino específico.</li>
          <li><strong>Tiempo (min):</strong> Tiempo estimado de recorrido en minutos considerando tráfico y ruta.</li>
          <li><strong>Oferta (Sacos):</strong> Cantidad total de sacos disponibles para despachar en cada origen.</li>
          <li><strong>Demanda (Sacos):</strong> Cantidad total de sacos solicitados por cada cliente o destino.</li>
        </ul>
      </div>
    </div>
  </div>
</template>