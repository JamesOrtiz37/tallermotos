<template>
  <div class="p-4 border-t border-gray-200">
    <div class="flex items-center space-x-3">
      <img :src="userAvatar" alt="User" class="h-10 w-10 rounded-full">
      <div class="flex-1 min-w-0">
        <p class="text-sm font-medium text-gray-900 truncate">{{ userName }}</p>
        <p class="text-xs text-gray-500 truncate">Administrador</p>
      </div>
      <button 
        @click="logout"
        class="text-gray-400 hover:text-gray-500"
        title="Cerrar sesión"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const userName = ref('Ali Husni')
const userAvatar = ref('https://randomuser.me/api/portraits/men/32.jpg')

const logout = () => {
  // Implementar lógica de logout
  console.log('Cerrando sesión...')
}
</script>
