<template>
  <div :class="getCardClass()" class="rounded-xl shadow-soft transition-all duration-500 p-8 relative overflow-hidden">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-10">
      <div class="absolute top-0 right-0 w-40 h-40 bg-current rounded-full transform translate-x-20 -translate-y-20"></div>
      <div class="absolute bottom-0 left-0 w-32 h-32 bg-current rounded-full transform -translate-x-16 translate-y-16"></div>
    </div>

    <div class="relative z-10">
      <!-- Header -->
      <div class="flex items-center justify-between mb-6">
        <h3 class="text-2xl font-bold">Interactive Demo Card</h3>
        <div class="flex space-x-2">
          <button 
            v-for="themeOption in themes" 
            :key="themeOption.id"
            @click="$emit('themeChange', themeOption.id)"
            :class="[
              'w-6 h-6 rounded-full border-2 border-white shadow-md transition-all',
              theme === themeOption.id ? 'scale-125 ring-2 ring-white/50' : 'hover:scale-110'
            ]"
            :style="{ backgroundColor: themeOption.color }"
          ></button>
        </div>
      </div>

      <!-- Content -->
      <p class="mb-6 opacity-90">
        This interactive card demonstrates theme switching and dynamic styling. 
        Click the color buttons above to change themes in real-time.
      </p>

      <!-- Features -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div class="flex items-center">
          <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3">
            <SparklesIcon class="w-4 h-4" />
          </div>
          <span class="text-sm">Real-time theming</span>
        </div>
        <div class="flex items-center">
          <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3">
            <BoltIcon class="w-4 h-4" />
          </div>
          <span class="text-sm">Smooth animations</span>
        </div>
        <div class="flex items-center">
          <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3">
            <PaintBrushIcon class="w-4 h-4" />
          </div>
          <span class="text-sm">Dynamic styling</span>
        </div>
        <div class="flex items-center">
          <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3">
            <DevicePhoneMobileIcon class="w-4 h-4" />
          </div>
          <span class="text-sm">Responsive design</span>
        </div>
      </div>

      <!-- Interactive Elements -->
      <div class="flex space-x-3">
        <button class="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors backdrop-blur-sm">
          Learn More
        </button>
        <button class="bg-white text-gray-900 hover:bg-white/90 px-4 py-2 rounded-lg transition-colors font-medium">
          Get Started
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { 
  SparklesIcon,
  BoltIcon,
  PaintBrushIcon,
  DevicePhoneMobileIcon 
} from '@heroicons/vue/24/outline'

const props = defineProps({
  theme: {
    type: String,
    default: 'blue'
  }
})

defineEmits(['themeChange'])

const themes = [
  { id: 'blue', color: '#3B82F6' },
  { id: 'purple', color: '#8B5CF6' },
  { id: 'green', color: '#10B981' },
  { id: 'pink', color: '#EC4899' },
  { id: 'orange', color: '#F97316' }
]

const getCardClass = () => {
  const themeClasses = {
    blue: 'bg-gradient-to-br from-blue-500 to-blue-700 text-white',
    purple: 'bg-gradient-to-br from-purple-500 to-purple-700 text-white',
    green: 'bg-gradient-to-br from-green-500 to-green-700 text-white',
    pink: 'bg-gradient-to-br from-pink-500 to-pink-700 text-white',
    orange: 'bg-gradient-to-br from-orange-500 to-orange-700 text-white'
  }
  return themeClasses[props.theme] || themeClasses.blue
}
</script>
