<template>
  <div :class="getGradientClass()" class="text-white rounded-xl shadow-glow hover:shadow-glow-lg transition-all duration-300 p-6 relative overflow-hidden group">
    <!-- Background Pattern -->
    <div class="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full transform translate-x-16 -translate-y-16 group-hover:scale-110 transition-transform duration-500"></div>
    <div class="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full transform -translate-x-12 translate-y-12 group-hover:scale-110 transition-transform duration-500"></div>
    
    <div class="relative z-10">
      <!-- Icon -->
      <div class="w-12 h-12 bg-white/20 rounded-lg mb-4 flex items-center justify-center group-hover:bg-white/30 transition-colors">
        <component :is="getIconComponent(feature.icon)" class="w-6 h-6" />
      </div>

      <!-- Content -->
      <h3 class="text-xl font-semibold mb-2">{{ feature.title }}</h3>
      <p class="text-white/80 mb-4 text-sm">{{ feature.description }}</p>

      <!-- Features List -->
      <ul class="space-y-2 mb-6">
        <li v-for="item in feature.features" :key="item" class="flex items-center text-sm">
          <CheckIcon class="w-4 h-4 mr-2 text-white/80" />
          {{ item }}
        </li>
      </ul>

      <!-- Price & CTA -->
      <div class="flex items-center justify-between">
        <div class="text-lg font-bold">{{ feature.price }}</div>
        <button 
          @click="$emit('upgrade', feature)"
          class="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-white/90 transition-colors active:scale-95"
        >
          Upgrade
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { 
  ChartBarIcon,
  UsersIcon,
  CodeBracketIcon,
  CheckIcon 
} from '@heroicons/vue/24/outline'

defineProps({
  feature: {
    type: Object,
    required: true
  }
})

defineEmits(['upgrade'])

const getIconComponent = (iconName) => {
  const icons = {
    'chart-bar': ChartBarIcon,
    'users': UsersIcon,
    'code': CodeBracketIcon
  }
  return icons[iconName] || ChartBarIcon
}

const getGradientClass = () => {
  return `bg-gradient-to-br ${props.feature.gradient}`
}

const props = defineProps({
  feature: {
    type: Object,
    required: true
  }
})
</script>
