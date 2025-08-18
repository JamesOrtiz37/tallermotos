<template>
  <div class="min-h-screen bg-gray-50">
    <div class="p-6">
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Configuración</h1>
        <p class="text-gray-600">Configuración general del sistema</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Settings Menu -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-lg shadow-sm border">
            <nav class="space-y-1 p-4">
              <button
                v-for="section in settingSections"
                :key="section.id"
                @click="activeSection = section.id"
                :class="[
                  'w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  activeSection === section.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                ]"
              >
                <div class="flex items-center space-x-3">
                  <component :is="section.icon" class="w-5 h-5" />
                  <span>{{ section.name }}</span>
                </div>
              </button>
            </nav>
          </div>
        </div>

        <!-- Settings Content -->
        <div class="lg:col-span-2">
          <!-- General Settings -->
          <div v-if="activeSection === 'general'" class="bg-white rounded-lg shadow-sm border p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-6">Configuración General</h3>
            <form @submit.prevent="saveGeneralSettings" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Nombre del Taller</label>
                  <input v-model="settings.general.shopName" type="text" class="w-full border border-gray-300 rounded-lg px-3 py-2">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
                  <input v-model="settings.general.phone" type="tel" class="w-full border border-gray-300 rounded-lg px-3 py-2">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input v-model="settings.general.email" type="email" class="w-full border border-gray-300 rounded-lg px-3 py-2">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Sitio Web</label>
                  <input v-model="settings.general.website" type="url" class="w-full border border-gray-300 rounded-lg px-3 py-2">
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Dirección</label>
                <textarea v-model="settings.general.address" rows="3" class="w-full border border-gray-300 rounded-lg px-3 py-2"></textarea>
              </div>
              <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Guardar Cambios
              </button>
            </form>
          </div>

          <!-- User Management -->
          <div v-if="activeSection === 'users'" class="bg-white rounded-lg shadow-sm border p-6">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-lg font-semibold text-gray-900">Gestión de Usuarios</h3>
              <button @click="showUserModal = true" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Agregar Usuario
              </button>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Usuario</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rol</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-200">
                  <tr v-for="user in users" :key="user.id">
                    <td class="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {{ user.name }}
                    </td>
                    <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                      {{ user.email }}
                    </td>
                    <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                      {{ user.role }}
                    </td>
                    <td class="px-4 py-4 whitespace-nowrap">
                      <span :class="user.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'" class="px-2 py-1 text-xs font-medium rounded-full">
                        {{ user.active ? 'Activo' : 'Inactivo' }}
                      </span>
                    </td>
                    <td class="px-4 py-4 whitespace-nowrap text-sm font-medium">
                      <button @click="editUser(user)" class="text-blue-600 hover:text-blue-900 mr-3">Editar</button>
                      <button @click="toggleUserStatus(user)" class="text-purple-600 hover:text-purple-900">
                        {{ user.active ? 'Desactivar' : 'Activar' }}
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Notifications -->
          <div v-if="activeSection === 'notifications'" class="bg-white rounded-lg shadow-sm border p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-6">Configuración de Notificaciones</h3>
            <form @submit.prevent="saveNotificationSettings" class="space-y-6">
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-sm font-medium text-gray-900">Notificaciones por Email</h4>
                    <p class="text-sm text-gray-500">Recibir notificaciones importantes por correo</p>
                  </div>
                  <input v-model="settings.notifications.email" type="checkbox" class="h-4 w-4 text-blue-600 rounded">
                </div>
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-sm font-medium text-gray-900">Recordatorios de Citas</h4>
                    <p class="text-sm text-gray-500">Enviar recordatorios automáticos a clientes</p>
                  </div>
                  <input v-model="settings.notifications.appointments" type="checkbox" class="h-4 w-4 text-blue-600 rounded">
                </div>
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-sm font-medium text-gray-900">Alertas de Stock Bajo</h4>
                    <p class="text-sm text-gray-500">Notificar cuando el inventario esté bajo</p>
                  </div>
                  <input v-model="settings.notifications.lowStock" type="checkbox" class="h-4 w-4 text-blue-600 rounded">
                </div>
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-sm font-medium text-gray-900">Facturas Vencidas</h4>
                    <p class="text-sm text-gray-500">Alertas sobre facturas pendientes de pago</p>
                  </div>
                  <input v-model="settings.notifications.overdueInvoices" type="checkbox" class="h-4 w-4 text-blue-600 rounded">
                </div>
              </div>
              <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Guardar Configuración
              </button>
            </form>
          </div>

          <!-- Backup -->
          <div v-if="activeSection === 'backup'" class="bg-white rounded-lg shadow-sm border p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-6">Respaldo y Restauración</h3>
            <div class="space-y-6">
              <div class="border border-gray-200 rounded-lg p-4">
                <h4 class="text-sm font-medium text-gray-900 mb-2">Respaldo Automático</h4>
                <p class="text-sm text-gray-500 mb-4">Los respaldos se realizan automáticamente cada día a las 2:00 AM</p>
                <div class="flex items-center space-x-4">
                  <span class="text-sm text-gray-600">Último respaldo:</span>
                  <span class="text-sm font-medium text-gray-900">{{ lastBackup }}</span>
                  <span class="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">Exitoso</span>
                </div>
              </div>
              <div class="border border-gray-200 rounded-lg p-4">
                <h4 class="text-sm font-medium text-gray-900 mb-2">Respaldo Manual</h4>
                <p class="text-sm text-gray-500 mb-4">Crear un respaldo inmediato de todos los datos</p>
                <button @click="createBackup" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  Crear Respaldo
                </button>
              </div>
              <div class="border border-gray-200 rounded-lg p-4">
                <h4 class="text-sm font-medium text-gray-900 mb-2">Restaurar Datos</h4>
                <p class="text-sm text-gray-500 mb-4">Restaurar datos desde un archivo de respaldo</p>
                <input type="file" accept=".backup" class="mb-4">
                <button class="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700">
                  Restaurar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- User Modal -->
    <div v-if="showUserModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 class="text-lg font-semibold mb-4">Agregar Usuario</h3>
        <form @submit.prevent="addUser">
          <div class="space-y-4">
            <input v-model="newUser.name" type="text" placeholder="Nombre completo" required class="w-full border border-gray-300 rounded-lg px-3 py-2">
            <input v-model="newUser.email" type="email" placeholder="Email" required class="w-full border border-gray-300 rounded-lg px-3 py-2">
            <select v-model="newUser.role" required class="w-full border border-gray-300 rounded-lg px-3 py-2">
              <option value="">Seleccionar rol</option>
              <option value="Administrador">Administrador</option>
              <option value="Mecánico">Mecánico</option>
              <option value="Recepcionista">Recepcionista</option>
            </select>
            <input v-model="newUser.password" type="password" placeholder="Contraseña" required class="w-full border border-gray-300 rounded-lg px-3 py-2">
          </div>
          <div class="flex justify-end space-x-3 mt-6">
            <button @click="showUserModal = false" type="button" class="px-4 py-2 text-gray-600 hover:text-gray-800">Cancelar</button>
            <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Agregar</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeSection = ref('general')
const showUserModal = ref(false)
const lastBackup = ref('2024-01-16 02:00:00')

const settingSections = ref([
  { id: 'general', name: 'General', icon: 'svg' },
  { id: 'users', name: 'Usuarios', icon: 'svg' },
  { id: 'notifications', name: 'Notificaciones', icon: 'svg' },
  { id: 'backup', name: 'Respaldos', icon: 'svg' }
])

const settings = ref({
  general: {
    shopName: 'TallerPro',
    phone: '+57 300 123 4567',
    email: 'info@tallerpro.com',
    website: 'https://tallerpro.com',
    address: 'Calle 123 #45-67, Bogotá, Colombia'
  },
  notifications: {
    email: true,
    appointments: true,
    lowStock: true,
    overdueInvoices: true
  }
})

const users = ref([
  { id: 1, name: 'Admin Principal', email: 'admin@tallerpro.com', role: 'Administrador', active: true },
  { id: 2, name: 'Carlos Méndez', email: 'carlos@tallerpro.com', role: 'Mecánico', active: true },
  { id: 3, name: 'Ana López', email: 'ana@tallerpro.com', role: 'Recepcionista', active: true },
  { id: 4, name: 'Luis García', email: 'luis@tallerpro.com', role: 'Mecánico', active: false }
])

const newUser = ref({
  name: '',
  email: '',
  role: '',
  password: ''
})

const saveGeneralSettings = () => {
  console.log('Guardando configuración general:', settings.value.general)
  alert('Configuración guardada exitosamente')
}

const saveNotificationSettings = () => {
  console.log('Guardando configuración de notificaciones:', settings.value.notifications)
  alert('Configuración de notificaciones guardada')
}

const addUser = () => {
  users.value.push({
    id: users.value.length + 1,
    active: true,
    ...newUser.value
  })
  newUser.value = { name: '', email: '', role: '', password: '' }
  showUserModal.value = false
}

const editUser = (user) => {
  console.log('Editar usuario:', user)
}

const toggleUserStatus = (user) => {
  user.active = !user.active
}

const createBackup = () => {
  console.log('Creando respaldo manual...')
  alert('Respaldo creado exitosamente')
}
</script>
