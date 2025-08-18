<template>
  <div>
    <!-- Header -->
    <div class="mb-6">
      <h2 class="text-lg font-semibold text-gray-900">Configuración del Sistema</h2>
      <p class="text-gray-600">Administra la configuración general del taller</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Settings Menu -->
      <div class="lg:col-span-1">
        <div class="bg-white rounded-lg shadow">
          <nav class="space-y-1 p-4">
            <button 
              v-for="section in configSections" 
              :key="section.id"
              @click="activeSection = section.id"
              :class="activeSection === section.id ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'"
              class="w-full flex items-center px-3 py-2 text-sm font-medium rounded-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="section.icon" />
              </svg>
              {{ section.name }}
            </button>
          </nav>
        </div>
      </div>

      <!-- Settings Content -->
      <div class="lg:col-span-2">
        <div class="bg-white rounded-lg shadow p-6">
          <!-- General Settings -->
          <div v-if="activeSection === 'general'">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Configuración General</h3>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Nombre del Taller</label>
                <input 
                  v-model="settings.general.workshopName" 
                  type="text"
                  class="w-full border border-gray-300 rounded-md px-3 py-2"
                >
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
                <textarea 
                  v-model="settings.general.address" 
                  rows="3"
                  class="w-full border border-gray-300 rounded-md px-3 py-2"
                ></textarea>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                  <input 
                    v-model="settings.general.phone" 
                    type="tel"
                    class="w-full border border-gray-300 rounded-md px-3 py-2"
                  >
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input 
                    v-model="settings.general.email" 
                    type="email"
                    class="w-full border border-gray-300 rounded-md px-3 py-2"
                  >
                </div>
              </div>
            </div>
          </div>

          <!-- Business Hours -->
          <div v-if="activeSection === 'hours'">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Horarios de Atención</h3>
            <div class="space-y-4">
              <div v-for="day in settings.businessHours" :key="day.day" class="flex items-center space-x-4">
                <div class="w-24">
                  <span class="text-sm font-medium text-gray-700">{{ day.day }}</span>
                </div>
                <div class="flex items-center space-x-2">
                  <input 
                    v-model="day.enabled" 
                    type="checkbox"
                    class="rounded border-gray-300"
                  >
                  <span class="text-sm text-gray-600">Abierto</span>
                </div>
                <div v-if="day.enabled" class="flex items-center space-x-2">
                  <input 
                    v-model="day.openTime" 
                    type="time"
                    class="border border-gray-300 rounded-md px-2 py-1 text-sm"
                  >
                  <span class="text-gray-500">a</span>
                  <input 
                    v-model="day.closeTime" 
                    type="time"
                    class="border border-gray-300 rounded-md px-2 py-1 text-sm"
                  >
                </div>
              </div>
            </div>
          </div>

          <!-- Notifications -->
          <div v-if="activeSection === 'notifications'">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Notificaciones</h3>
            <div class="space-y-4">
              <div v-for="notification in settings.notifications" :key="notification.id" class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-medium text-gray-900">{{ notification.title }}</p>
                  <p class="text-sm text-gray-500">{{ notification.description }}</p>
                </div>
                <input 
                  v-model="notification.enabled" 
                  type="checkbox"
                  class="rounded border-gray-300"
                >
              </div>
            </div>
          </div>

          <!-- Users -->
          <div v-if="activeSection === 'users'">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-lg font-semibold text-gray-900">Usuarios del Sistema</h3>
              <button class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm">
                Nuevo Usuario
              </button>
            </div>
            <div class="space-y-4">
              <div v-for="user in settings.users" :key="user.id" class="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div class="flex items-center space-x-3">
                  <div class="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <span class="text-blue-600 font-semibold">{{ user.name.charAt(0) }}</span>
                  </div>
                  <div>
                    <p class="text-sm font-medium text-gray-900">{{ user.name }}</p>
                    <p class="text-sm text-gray-500">{{ user.email }}</p>
                  </div>
                </div>
                <div class="flex items-center space-x-2">
                  <span :class="getRoleClass(user.role)" class="px-2 py-1 text-xs font-semibold rounded-full">
                    {{ user.role }}
                  </span>
                  <button class="text-blue-600 hover:text-blue-900 text-sm">Editar</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Save Button -->
          <div class="mt-6 flex justify-end">
            <button 
              @click="saveSettings"
              class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md"
            >
              Guardar Cambios
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeSection = ref('general')

const configSections = ref([
  {
    id: 'general',
    name: 'General',
    icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z'
  },
  {
    id: 'hours',
    name: 'Horarios',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
  },
  {
    id: 'notifications',
    name: 'Notificaciones',
    icon: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9'
  },
  {
    id: 'users',
    name: 'Usuarios',
    icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z'
  }
])

const settings = ref({
  general: {
    workshopName: 'TallerPro',
    address: 'Calle Principal 123, Ciudad, País',
    phone: '+34 666 123 456',
    email: 'info@tallerpro.com'
  },
  businessHours: [
    { day: 'Lunes', enabled: true, openTime: '08:00', closeTime: '18:00' },
    { day: 'Martes', enabled: true, openTime: '08:00', closeTime: '18:00' },
    { day: 'Miércoles', enabled: true, openTime: '08:00', closeTime: '18:00' },
    { day: 'Jueves', enabled: true, openTime: '08:00', closeTime: '18:00' },
    { day: 'Viernes', enabled: true, openTime: '08:00', closeTime: '18:00' },
    { day: 'Sábado', enabled: true, openTime: '09:00', closeTime: '14:00' },
    { day: 'Domingo', enabled: false, openTime: '', closeTime: '' }
  ],
  notifications: [
    {
      id: 1,
      title: 'Nuevas órdenes',
      description: 'Recibir notificación cuando se cree una nueva orden',
      enabled: true
    },
    {
      id: 2,
      title: 'Órdenes completadas',
      description: 'Notificar cuando se complete una orden de trabajo',
      enabled: true
    },
    {
      id: 3,
      title: 'Stock bajo',
      description: 'Alertar cuando el inventario esté por debajo del mínimo',
      enabled: true
    },
    {
      id: 4,
      title: 'Facturas vencidas',
      description: 'Recordatorio de facturas pendientes de pago',
      enabled: false
    }
  ],
  users: [
    {
      id: 1,
      name: 'Ali Husni',
      email: 'ali@tallerpro.com',
      role: 'Administrador'
    },
    {
      id: 2,
      name: 'Carlos Méndez',
      email: 'carlos@tallerpro.com',
      role: 'Mecánico'
    },
    {
      id: 3,
      name: 'Ana López',
      email: 'ana@tallerpro.com',
      role: 'Recepcionista'
    }
  ]
})

const getRoleClass = (role) => {
  switch(role) {
    case 'Administrador': return 'bg-purple-100 text-purple-800'
    case 'Mecánico': return 'bg-blue-100 text-blue-800'
    case 'Recepcionista': return 'bg-green-100 text-green-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

const saveSettings = () => {
  console.log('Guardando configuración:', settings.value)
  // Aquí iría la lógica para guardar en el backend
  alert('Configuración guardada exitosamente')
}
</script>
