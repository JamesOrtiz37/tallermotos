<template>
  <div class="bg-white rounded-lg shadow-lg overflow-hidden transition duration-300 hover:shadow-xl cursor-pointer" @click="$emit('click')">
    <div :class="['p-6 flex flex-col items-center text-center', iconBgClass]">
      <div class="mb-4">
        <slot></slot>
      </div>
      <h3 class="text-xl font-bold text-gray-900 mb-2">{{ title }}</h3>
      <p class="text-gray-600">{{ description }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  description: String,
  iconBgClass: String
});

defineEmits(['click']);
</script>
