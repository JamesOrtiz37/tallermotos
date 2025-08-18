<template>
  <div class="bg-white rounded-xl shadow p-6">
    <div class="flex justify-between items-start">
      <div>
        <p class="text-gray-500 text-sm">{{ title }}</p>
        <p class="text-2xl font-bold mt-1">{{ value }}</p>
        <p :class="trendClass" class="text-sm mt-1">
          {{ trend > 0 ? '+' : '' }}{{ trend }}%
        </p>
      </div>
      <div :class="iconBgClass" class="p-3 rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" :class="iconColorClass" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="icon" />
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: String,
  value: String,
  trend: Number,
  icon: String,
  color: String
})

const trendClass = computed(() => 
  props.trend > 0 ? 'text-green-600' : 'text-red-600'
)

const iconBgClass = computed(() => {
  const colorMap = {
    blue: 'bg-blue-100',
    green: 'bg-green-100',
    purple: 'bg-purple-100',
    yellow: 'bg-yellow-100'
  }
  return colorMap[props.color] || 'bg-gray-100'
})

const iconColorClass = computed(() => {
  const colorMap = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    purple: 'text-purple-600',
    yellow: 'text-yellow-600'
  }
  return colorMap[props.color] || 'text-gray-600'
})
</script>
