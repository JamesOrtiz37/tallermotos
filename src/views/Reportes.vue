<template>
  <div>
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
      <div>
        <h2 class="text-lg font-semibold text-gray-900">Reportes y Análisis</h2>
        <p class="text-gray-600">Visualiza métricas y genera reportes del taller</p>
      </div>
      <div class="flex space-x-2">
        <button class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Exportar Excel
        </button>
        <button class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          Generar PDF
        </button>
      </div>
    </div>

    <!-- Date Range Filter -->
    <div class="bg-white rounded-lg shadow p-4 mb-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Período</label>
          <select v-model="selectedPeriod" class="w-full border border-gray-300 rounded-md px-3 py-2">
            <option value="week">Esta Semana</option>
            <option value="month">Este Mes</option>
            <option value="quarter">Este Trimestre</option>
            <option value="year">Este Año</option>
            <option value="custom">Personalizado</option>
          </select>
        </div>
        <div v-if="selectedPeriod === 'custom'">
          <label class="block text-sm font-medium text-gray-700 mb-1">Fecha Desde</label>
          <input 
            v-model="customDateFrom" 
            type="date"
            class="w-full border border-gray-300 rounded-md px-3 py-2"
          >
        </div>
        <div v-if="selectedPeriod === 'custom'">
          <label class="block text-sm font-medium text-gray-700 mb-1">Fecha Hasta</label>
          <input 
            v-model="customDateTo" 
            type="date"
            class="w-full border border-gray-300 rounded-md px-3 py-2"
          >
        </div>
      </div>
    </div>

    <!-- KPI Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div v-for="kpi in kpis" :key="kpi.title" class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center">
          <div :class="kpi.iconBg" class="p-2 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" :class="kpi.iconColor" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="kpi.icon" />
            </svg>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">{{ kpi.title }}</p>
            <p class="text-2xl font-semibold text-gray-900">{{ kpi.value }}</p>
            <p :class="kpi.trend > 0 ? 'text-green-600' : 'text-red-600'" class="text-sm">
              {{ kpi.trend > 0 ? '+' : '' }}{{ kpi.trend }}% vs período anterior
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <!-- Revenue Chart -->
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Ingresos por Mes</h3>
        <div class="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
          <p class="text-gray-500">Gráfico de ingresos mensuales</p>
        </div>
      </div>

      <!-- Services Chart -->
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Servicios Más Solicitados</h3>
        <div class="space-y-4">
          <div v-for="service in topServices" :key="service.name" class="flex items-center justify-between">
            <span class="text-sm font-medium text-gray-900">{{ service.name }}</span>
            <div class="flex items-center space-x-2">
              <div class="w-32 bg-gray-200 rounded-full h-2">
                <div :class="service.color" class="h-2 rounded-full" :style="`width: ${service.percentage}%`"></div>
              </div>
              <span class="text-sm text-gray-500">{{ service.count }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Detailed Reports -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Top Customers -->
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Mejores Clientes</h3>
        <div class="space-y-4">
          <div v-for="customer in topCustomers" :key="customer.name" class="flex items-center justify-between">
            <div class="flex items-center space-x-3">
              <div class="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                <span class="text-blue-600 font-semibold text-sm">{{ customer.name.charAt(0) }}</span>
              </div>
              <span class="text-sm font-medium text-gray-900">{{ customer.name }}</span>
            </div>
            <div class="text-right">
              <p class="text-sm font-semibold text-gray-900">${{ customer.total }}</p>
              <p class="text-xs text-gray-500">{{ customer.orders }} órdenes</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Monthly Summary -->
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Resumen Mensual</h3>
        <div class="space-y-4">
          <div class="flex justify-between items-center py-2 border-b border-gray-100">
            <span class="text-sm text-gray-600">Órdenes Completadas</span>
            <span class="text-sm font-semibold text-gray-900">{{ monthlyStats.completedOrders }}</span>
          </div>
          <div class="flex justify-between items-center py-2 border-b border-gray-100">
            <span class="text-sm text-gray-600">Tiempo Promedio</span>
            <span class="text-sm font-semibold text-gray-900">{{ monthlyStats.avgTime }} horas</span>
          </div>
          <div class="flex justify-between items-center py-2 border-b border-gray-100">
            <span class="text-sm text-gray-600">Satisfacción Cliente</span>
            <span class="text-sm font-semibold text-gray-900">{{ monthlyStats.satisfaction }}%</span>
          </div>
          <div class="flex justify-between items-center py-2">
            <span class="text-sm text-gray-600">Margen de Ganancia</span>
            <span class="text-sm font-semibold text-gray-900">{{ monthlyStats.profitMargin }}%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const selectedPeriod = ref('month')
const customDateFrom = ref('')
const customDateTo = ref('')

const kpis = ref([
  {
    title: 'Ingresos Totales',
    value: '$45,230',
    trend: 12.5,
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600'
  },
  {
    title: 'Órdenes Completadas',
    value: '156',
    trend: 8.2,
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600'
  },
  {
    title: 'Nuevos Clientes',
    value: '23',
    trend: 15.3,
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600'
  },
  {
    title: 'Tiempo Promedio',
    value: '2.4h',
    trend: -5.1,
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600'
  }
])

const topServices = ref([
  { name: 'Cambio de Aceite', count: 45, percentage: 85, color: 'bg-blue-500' },
  { name: 'Reparación de Frenos', count: 32, percentage: 65, color: 'bg-green-500' },
  { name: 'Revisión General', count: 28, percentage: 55, color: 'bg-purple-500' },
  { name: 'Cambio de Neumáticos', count: 21, percentage: 40, color: 'bg-yellow-500' },
  { name: 'Diagnóstico', count: 18, percentage: 35, color: 'bg-red-500' }
])

const topCustomers = ref([
  { name: 'Juan Pérez', total: '2,450', orders: 12 },
  { name: 'María García', total: '1,890', orders: 8 },
  { name: 'Carlos López', total: '1,650', orders: 7 },
  { name: 'Ana Martínez', total: '1,420', orders: 6 },
  { name: 'Luis Rodríguez', total: '1,200', orders: 5 }
])

const monthlyStats = ref({
  completedOrders: 156,
  avgTime: 2.4,
  satisfaction: 94,
  profitMargin: 32
})
</script>
