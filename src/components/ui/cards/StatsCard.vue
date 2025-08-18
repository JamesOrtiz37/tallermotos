<template>
  <div class="bg-card border border-border rounded-xl shadow-soft hover:shadow-md transition-all duration-300 p-6 group">
    <div class="flex items-center justify-between mb-4">
      <!-- Icon -->
      <div :class="getIconBgClass(stat.color)" class="p-3 rounded-lg transition-transform group-hover:scale-110">
        <component :is="getIconComponent(stat.icon)" class="w-6 h-6 text-white" />
      </div>
      
      <!-- Trend Indicator -->
      <div :class="getTrendClass(stat.trend)" class="flex items-center text-sm font-medium">
        <component :is="getTrendIcon(stat.trend)" class="w-4 h-4 mr-1" />
        {{ Math.abs(stat.change) }}%
      </div>
    </div>

    <!-- Value -->
    <div class="mb-2">
      <h3 class="text-3xl font-bold text-card-foreground mb-1">
        {{ stat.value }}
      </h3>
      <p class="text-muted-foreground">{{ stat.title }}</p>
    </div>

    <!-- Progress Bar -->
    <div class="w-full bg-muted rounded-full h-2 mb-3">
      <div 
        :class="getProgressClass(stat.color)"
        class="h-2 rounded-full transition-all duration-500 ease-out"
        :style="{ width: getProgressWidth() }"
      ></div>
    </div>

    <!-- Additional Info -->
    <div class="text-xs text-muted-foreground">
      <span>Compared to last month</span>
    </div>
  </div>
</template>

<script setup>
import { 
  ChartBarIcon,
  UsersIcon,
  ShoppingCartIcon,
  CurrencyDollarIcon,
  ArrowUpIcon,
  ArrowDownIcon
} from '@heroicons/vue/24/outline'

defineProps({
  stat: {
    type: Object,
    required: true
  }
})

const getIconComponent = (iconName) => {
  const icons = {
    'chart-up': ChartBarIcon,
    'chart-bar': ChartBarIcon,
    'users': UsersIcon,
    'shopping-cart': ShoppingCartIcon,
    'target': ChartBarIcon,
    'dollar': CurrencyDollarIcon
  }
  return icons[iconName] || ChartBarIcon
}

const getIconBgClass = (color) => {
  const classes = {
    'green': 'bg-green-500',
    'blue': 'bg-blue-500',
    'purple': 'bg-purple-500',
    'orange': 'bg-orange-500',
    'red': 'bg-red-500'
  }
  return classes[color] || 'bg-primary'
}

const getTrendClass = (trend) => {
  return trend === 'up' ? 'text-success' : 'text-destructive'
}

const getTrendIcon = (trend) => {
  return trend === 'up' ? ArrowUpIcon : ArrowDownIcon
}

const getProgressClass = (color) => {
  const classes = {
    'green': 'bg-green-500',
    'blue': 'bg-blue-500',
    'purple': 'bg-purple-500',
    'orange': 'bg-orange-500',
    'red': 'bg-red-500'
  }
  return classes[color] || 'bg-primary'
}

const getProgressWidth = () => {
  // Simulate progress based on value - you can customize this logic
  return Math.min(Math.random() * 100, 100) + '%'
}
</script>
