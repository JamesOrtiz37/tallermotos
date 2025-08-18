<template>
  <div class="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
    <h1 class="text-2xl font-bold text-center mb-6 text-gray-800">
      Contador Vue.js
    </h1>
    
    <div class="text-center mb-6">
      <span class="text-4xl font-bold text-blue-600">{{ count }}</span>
    </div>
    
    <div class="flex gap-4 justify-center mb-6">
      <button 
        @click="decrement"
        class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
        :disabled="count <= 0"
      >
        Decrementar
      </button>
      
      <button 
        @click="increment"
        class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
      >
        Incrementar
      </button>
    </div>
    
    <div class="text-center">
      <button 
        @click="reset"
        class="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
      >
        Reiniciar
      </button>
    </div>
    
    <div class="mt-4 text-sm text-gray-600 text-center">
      <p v-if="count === 0">¡Comienza a contar!</p>
      <p v-else-if="count > 10">¡Vas muy bien! 🎉</p>
      <p v-else>Sigue contando...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const count = ref(0)

const increment = () => {
  count.value++
}

const decrement = () => {
  if (count.value > 0) {
    count.value--
  }
}

const reset = () => {
  count.value = 0
}

// Computed property example
const isEven = computed(() => count.value % 2 === 0)
</script>

<style scoped>
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
