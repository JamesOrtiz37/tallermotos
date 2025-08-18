<template>
  <header class="bg-white shadow-sm z-10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">{{ currentTitle }}</h1>
        <p class="text-gray-600">Bienvenido, {{ userName }}</p>
      </div>
      <div class="flex items-center space-x-4">
        <button 
          @click="handleNewOrder"
          class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Nueva Orden
        </button>
        <button class="relative p-2 text-gray-400 hover:text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span class="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400"></span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const userName = ref('Ali Husni')
const currentTitle = ref('Dashboard')

const titles = {
  '/': 'Dashboard',
  '/ordenes': 'Órdenes de Trabajo',
  '/clientes': 'Clientes',
  '/vehiculos': 'Vehículos',
  '/inventario': 'Inventario',
  '/facturacion': 'Facturación',
  '/reportes': 'Reportes',
  '/configuracion': 'Configuración'
}

watch(() => route.path, (newPath) => {
  currentTitle.value = titles[newPath] || 'TallerPro'
}, { immediate: true })

const handleNewOrder = () => {
  console.log('Nueva orden solicitada')
}
</script>
