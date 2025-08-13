<template>
  <div class="card hover:shadow-lg transition-shadow duration-300">
    <div :class="['w-12 h-12 rounded-lg flex items-center justify-center mb-4', iconBgClass]">
      <!-- Usamos un slot para poder pasar cualquier icono SVG desde el componente padre -->
      <slot></slot>
    </div>
    <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ title }}</h3>
    <p class="text-gray-600">{{ description }}</p>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  iconBgClass: {
    type: String,
    default: 'bg-gray-100' // Un color por defecto si no se especifica
  }
});
</script>