<script setup>
import { ref } from 'vue';
import SimuladorNoroeste from './components/SimuladorNoroeste.vue';

const menuAbierto = ref(false);

function cerrarMenu() {
  menuAbierto.value = false;
}
</script>

<template>
  <div>
    <!-- BARRA DE NAVEGACIÓN CON MENÚ HAMBURGUESA RESPONSIVO -->
    <nav class="sticky top-0 z-50 bg-slate-900/95 backdrop-blur text-white shadow-md">
      <div class="max-w-6xl mx-auto px-3 sm:px-4 py-3 flex items-center justify-between">
        <a href="#" @click="cerrarMenu" class="font-bold text-emerald-400 tracking-wide text-sm sm:text-base">
          📦 LogiSack | Esquina Noroeste
        </a>

        <!-- Botón Hamburguesa (visible solo en celular) -->
        <button
          @click="menuAbierto = !menuAbierto"
          aria-label="Abrir menú de navegación"
          class="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
        >
          <svg v-if="!menuAbierto" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Enlaces horizontales (visible en tablet/PC) -->
        <div class="hidden md:flex items-center gap-4 text-sm font-medium">
          <a href="#introduccion" class="hover:text-emerald-400 transition">1. Introducción</a>
          <a href="#problema" class="hover:text-emerald-400 transition">2. Problema</a>
          <a href="#objetivo" class="hover:text-emerald-400 transition">3. Objetivo</a>
          <a href="#marco-teorico" class="hover:text-emerald-400 transition">4. Marco Teórico</a>
          <a href="#aplicacion" class="hover:text-emerald-400 transition">5. Aplicación</a>          
          <a href="#conclusiones" class="hover:text-emerald-400 transition">6. Conclusiones</a>
        </div>
      </div>

      <!-- Menú desplegable en celular -->
      <div v-if="menuAbierto" class="md:hidden bg-slate-900 border-t border-slate-800 px-3 py-3 space-y-2 text-sm font-medium">
        <a href="#introduccion" @click="cerrarMenu" class="block py-2 px-3 rounded-lg hover:bg-slate-800 hover:text-emerald-400 transition">
          1. Introducción
        </a>
        <a href="#problema" @click="cerrarMenu" class="block py-2 px-3 rounded-lg hover:bg-slate-800 hover:text-emerald-400 transition">
          2. Definición del Problema
        </a>
        <a href="#objetivo" @click="cerrarMenu" class="block py-2 px-3 rounded-lg hover:bg-slate-800 hover:text-emerald-400 transition">
          3. Objetivo General
        </a>
        <a href="#marco-teorico" @click="cerrarMenu" class="block py-2 px-3 rounded-lg hover:bg-slate-800 hover:text-emerald-400 transition">
          4. Marco Teórico
        </a>
        <a href="#aplicacion" @click="cerrarMenu" class="block py-2 px-3 rounded-lg hover:bg-slate-800 hover:text-emerald-400 transition">
          5. Aplicación: Simulador LogiSack
        </a>
        <a href="#conclusiones" @click="cerrarMenu" class="block py-2 px-3 rounded-lg hover:bg-slate-800 hover:text-emerald-400 transition">
          6. Conclusiones
        </a>
      </div>
    </nav>

    <!-- HERO -->
    <header class="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white py-12 sm:py-14 px-4">
      <div class="max-w-5xl mx-auto text-center">
        <span class="inline-block bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold px-3 py-1 rounded-full mb-4">
          Análisis de Algoritmos • Gestión 2-2026
        </span>
        <h1 class="text-2xl sm:text-5xl font-extrabold tracking-tight mb-4">
          LogiSack: Optimización de Distribución de Sacos mediante el Método de la Esquina Noroeste
        </h1>
        <p class="text-slate-300 max-w-2xl mx-auto text-sm sm:text-lg mb-8">
          Modelo algorítmico aplicado a la logística de transporte terrestre integrando costos reales de combustible, tiempo de recorrido y capacidad de carga.
        </p>
        <a href="#aplicacion" class="inline-block bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-3 rounded-lg shadow-lg transition transform hover:-translate-y-0.5 text-sm sm:text-base">
          Probar Simulador Interactivo ↓
        </a>
      </div>
    </header>

    <main class="max-w-5xl mx-auto px-2.5 sm:px-4 py-6 sm:py-10 space-y-8 sm:space-y-12">
      <!-- 1. INTRODUCCIÓN -->
      <section id="introduccion" class="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-8 scroll-mt-20">
        <div class="flex items-center gap-3 mb-4">
          <span class="bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-lg text-sm">01</span>
          <h2 class="text-xl sm:text-2xl font-bold text-slate-900">Introducción</h2>
        </div>
        <p class="text-slate-600 leading-relaxed text-sm sm:text-lg">
          El propósito de este proyecto es aplicar el <strong>Método de la Esquina Noroeste</strong> mediante la aplicación web <strong>LogiSack</strong> para optimizar la logística de distribución en una fábrica de sacos. Actualmente, muchos negocios productivos realizan sus despachos sin una planificación matemática, lo que eleva innecesariamente sus gastos de combustible y tiempos de entrega. Con esta herramienta, desarrollada a partir de los algoritmos vistos en la materia de Análisis de Algoritmos, se calcula de forma inmediata y precisa cuántas unidades deben enviarse desde cada punto de producción o almacenamiento hacia cada cliente o mercado, integrando variables reales como el costo de combustible, el tiempo de recorrido y la capacidad del vehículo para minimizar el costo total de transporte.
        </p>
      </section>

      <!-- 2. DEFINICIÓN DEL PROBLEMA -->
      <section id="problema" class="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-8 scroll-mt-20">
        <div class="flex items-center gap-3 mb-4">
          <span class="bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-lg text-sm">02</span>
          <h2 class="text-xl sm:text-2xl font-bold text-slate-900">Definición del Problema</h2>
        </div>
        <p class="text-slate-600 leading-relaxed text-sm sm:text-base mb-4">
          En el sector manufacturero y comercial —específicamente en la producción y venta mayorista de sacos—, uno de los mayores desafíos operativos es la <strong>distribución eficiente de la mercadería</strong>. Cuando una fábrica cuenta con más de un punto de despacho (planta principal y depósitos) y debe abastecer a múltiples clientes o centros de abasto (ferias, mercados mayoristas y empresas), la asignación de carga suele realizarse de manera empírica ("al ojo" o según el orden de llegada de los pedidos).
        </p>
        <p class="text-slate-600 leading-relaxed text-sm sm:text-base mb-6">
          Esta falta de optimización provoca rutas ineficientes, viajes con carga incompleta, mayor consumo de combustible y pagos excesivos por concepto de fletes y horas de operación, lo cual reduce directamente el margen de ganancia del negocio.
        </p>
        <div class="bg-amber-50 border-l-4 border-amber-500 p-3.5 sm:p-4 rounded-r-lg">
          <h3 class="font-bold text-amber-900 text-xs sm:text-sm uppercase tracking-wider mb-1">Respaldo de Investigación</h3>
          <p class="text-amber-800 text-xs sm:text-sm leading-relaxed">
            De acuerdo con análisis del sector industrial y logístico en Bolivia (reportes de la Cámara Nacional de Industrias y estudios sobre transporte de carga en el eje troncal La Paz – El Alto), los costos operativos de transporte, el congestionamiento vehicular y las variaciones en insumos energéticos representan uno de los principales factores que encarecen el producto final y restan competitividad a las PyMEs, haciendo indispensable el uso de modelos matemáticos de optimización logística.
          </p>
        </div>
      </section>

      <!-- 3. OBJETIVO GENERAL -->
      <section id="objetivo" class="bg-emerald-900 text-white rounded-2xl shadow-sm p-4 sm:p-8 scroll-mt-20">
        <div class="flex items-center gap-3 mb-3">
          <span class="bg-emerald-500 text-slate-950 font-bold px-3 py-1 rounded-lg text-sm">03</span>
          <h2 class="text-xl sm:text-2xl font-bold">Objetivo General</h2>
        </div>
        <p class="text-emerald-50 text-sm sm:text-lg leading-relaxed">
          Desarrollar e implementar una aplicación web interactiva basada en el algoritmo de la <strong>Esquina Noroeste</strong> para optimizar la asignación de envíos y reducir los costos de distribución de una fábrica de sacos, integrando parámetros operativos reales y aplicando los conocimientos adquiridos en la materia de <strong>Análisis de Algoritmos</strong> durante la gestión <strong>2-2026</strong>.
        </p>
      </section>

      <!-- 4. MARCO TEÓRICO -->
      <section id="marco-teorico" class="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-8 scroll-mt-20 space-y-5 sm:space-y-6">
        <div class="flex items-center gap-3">
          <span class="bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-lg text-sm">04</span>
          <h2 class="text-xl sm:text-2xl font-bold text-slate-900">Marco Teórico</h2>
        </div>

        <div class="grid md:grid-cols-2 gap-4 sm:gap-6">
          <div class="bg-slate-50 p-4 sm:p-5 rounded-xl border border-slate-200">
            <h3 class="font-bold text-base sm:text-lg text-slate-900 mb-2">4.1. El Problema del Transporte</h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
              Modelo de Programación Lineal que busca determinar el plan óptimo de envío desde $m$ orígenes (oferta $O_i$) hacia $n$ destinos (demanda $D_j$), minimizando el costo total de transporte:
            </p>
            <div class="bg-white p-2.5 sm:p-3 rounded border border-slate-200 text-center text-xs sm:text-sm overflow-x-auto">
              $$\min Z = \sum_{i=1}^{m} \sum_{j=1}^{n} c_{ij} \cdot x_{ij}$$
            </div>
            <p class="text-xs text-slate-500 mt-2">
              Si $\sum O_i \neq \sum D_j$, el sistema añade una fila o columna ficticia con costo $0$ para equilibrar el modelo.
            </p>
          </div>

          <div class="bg-slate-50 p-4 sm:p-5 rounded-xl border border-slate-200">
            <h3 class="font-bold text-base sm:text-lg text-slate-900 mb-2">4.2. Cálculo de Costos Unitarios ($c_{ij}$)</h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-2">
              Cada celda de la matriz se calcula a partir del costo de combustible por distancia ($d_{ij}$), el costo operativo por tiempo ($t_{ij}$) y la capacidad de carga ($\text{Cap}$):
            </p>
            <div class="bg-white p-2.5 sm:p-3 rounded border border-slate-200 text-center text-xs sm:text-sm overflow-x-auto">
              $$c_{ij} = \frac{\left(\frac{d_{ij}}{R} \times P_c\right) + \left(\frac{t_{ij}}{60} \times C_h\right)}{\text{Cap}}$$
            </div>
          </div>
        </div>

        <div class="bg-slate-50 p-4 sm:p-5 rounded-xl border border-slate-200">
          <h3 class="font-bold text-base sm:text-lg text-slate-900 mb-2">4.3. Algoritmo de la Esquina Noroeste — Complejidad $O(m + n)$</h3>
          <ol class="list-decimal list-inside text-xs sm:text-sm text-slate-600 space-y-1.5">
            <li><strong>Inicio:</strong> Seleccionar la celda superior izquierda (posición $[1,1]$, esquina "noroeste") disponible.</li>
            <li><strong>Asignación:</strong> Asignar $x_{ij} = \min(O_i, D_j)$ para satisfacer lo máximo posible sin exceder oferta ni demanda.</li>
            <li><strong>Actualización:</strong> Restar $x_{ij}$ a $O_i$ y $D_j$. Si $O_i = 0$ se avanza hacia abajo (sur); si $D_j = 0$ se avanza hacia la derecha (este).</li>
            <li><strong>Repetición:</strong> Continuar hasta cubrir todas las demandas y calcular el costo total $Z$ y los viajes necesarios.</li>
          </ol>
        </div>
      </section>

      <!-- 5. COMPONENTE INTERACTIVO -->
      <SimuladorNoroeste />

      <!-- 6. CONCLUSIONES -->
      <section id="conclusiones" class="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-8 scroll-mt-20">
        <div class="flex items-center gap-3 mb-5 sm:mb-6">
          <span class="bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-lg text-sm">06</span>
          <h2 class="text-xl sm:text-2xl font-bold text-slate-900">Conclusiones</h2>
        </div>
        <div class="grid md:grid-cols-2 gap-4 sm:gap-6">
          <div class="bg-slate-50 p-4 sm:p-5 rounded-xl border border-slate-200">
            <h3 class="font-bold text-emerald-800 mb-2 text-sm sm:text-base">1. Utilidad en la Vida Real</h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Se demuestra que los algoritmos vistos en clase tienen impacto directo en un negocio real. La herramienta resuelve en milisegundos la planificación de despachos de una fábrica de sacos, eliminando decisiones empíricas y cuantificando con exactitud el gasto en combustible, tiempo y viajes.
            </p>
          </div>
          <div class="bg-slate-50 p-4 sm:p-5 rounded-xl border border-slate-200">
            <h3 class="font-bold text-emerald-800 mb-2 text-sm sm:text-base">2. Escalabilidad a Otros Rubros</h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Aunque se validó con la producción de sacos, la arquitectura del sistema es genérica y adaptable a cualquier emprendimiento o empresa con múltiples puntos de entrega, como distribuidoras de alimentos, ferreterías, farmacias o tiendas de comercio electrónico.
            </p>
          </div>
          <div class="bg-slate-50 p-4 sm:p-5 rounded-xl border border-slate-200">
            <h3 class="font-bold text-emerald-800 mb-2 text-sm sm:text-base">3. Supuesto de Flota Homogénea</h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              El modelo opera bajo una capacidad de carga estándar por vehículo. En caso de incorporar una flota mixta (vehículos de distinto tonelaje y rendimiento), se requeriría extender el problema hacia un modelo de Programación Lineal Entera con múltiples medios de transporte o un Problema de Enrutamiento de Vehículos (VRP).
            </p>
          </div>
          <div class="bg-slate-50 p-4 sm:p-5 rounded-xl border border-slate-200">
            <h3 class="font-bold text-emerald-800 mb-2 text-sm sm:text-base">4. Criterio Técnico y Mejora</h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              El Método de la Esquina Noroeste garantiza una solución factible rápida ($O(m+n)$) cumpliendo toda la oferta y demanda. Como mejora futura para maximizar aún más el ahorro, puede combinarse con el <strong>Método de Vogel</strong> o <strong>MODI</strong> para hallar el óptimo global absoluto.
            </p>
          </div>
        </div>
      </section>
    </main>

    <footer class="bg-slate-900 text-slate-400 text-center py-6 px-4 text-xs sm:text-sm">
      <p>Proyecto Final <strong>LogiSack</strong> — Materia: <strong>Análisis de Algoritmos</strong> (Gestión 2-2026)</p>
      <p class="mt-1 text-slate-500">Desarrollado por Adriana • Vue 3 + Vite + Tailwind CSS</p>
    </footer>
  </div>
</template>