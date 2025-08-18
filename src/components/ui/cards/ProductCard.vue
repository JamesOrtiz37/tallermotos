<template>
  <div class="group bg-card border border-border rounded-xl shadow-soft hover:shadow-glow transition-all duration-300 overflow-hidden">
    <!-- Product Image -->
    <div class="relative h-48 bg-muted overflow-hidden">
      <img 
        :src="product.image" 
        :alt="product.name"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      
      <!-- Badge -->
      <div v-if="product.badge" class="absolute top-3 left-3">
        <span :class="getBadgeClass(product.badge)" class="px-2 py-1 text-xs font-medium rounded-md">
          {{ product.badge }}
        </span>
      </div>

      <!-- Stock Status -->
      <div class="absolute top-3 right-3">
        <div :class="product.inStock ? 'bg-success' : 'bg-destructive'" class="w-3 h-3 rounded-full"></div>
      </div>

      <!-- Quick Actions -->
      <div class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
        <div class="flex space-x-2">
          <button class="bg-white/90 hover:bg-white text-gray-900 p-2 rounded-full transition-colors">
            <HeartIcon class="w-4 h-4" />
          </button>
          <button class="bg-white/90 hover:bg-white text-gray-900 p-2 rounded-full transition-colors">
            <EyeIcon class="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>

    <!-- Product Info -->
    <div class="p-6">
      <h3 class="text-lg font-semibold text-card-foreground mb-2 line-clamp-2">
        {{ product.name }}
      </h3>

      <!-- Rating -->
      <div class="flex items-center mb-3">
        <div class="flex items-center">
          <StarIcon 
            v-for="star in 5" 
            :key="star"
            :class="star <= Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'"
            class="w-4 h-4 fill-current"
          />
        </div>
        <span class="text-sm text-muted-foreground ml-2">
          {{ product.rating }} ({{ product.reviews }})
        </span>
      </div>

      <!-- Price -->
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center space-x-2">
          <span class="text-xl font-bold text-card-foreground">
            ${{ product.price }}
          </span>
          <span v-if="product.originalPrice" class="text-sm text-muted-foreground line-through">
            ${{ product.originalPrice }}
          </span>
        </div>
        <div v-if="product.originalPrice" class="text-sm font-medium text-destructive">
          {{ Math.round((1 - product.price / product.originalPrice) * 100) }}% OFF
        </div>
      </div>

      <!-- Colors -->
      <div v-if="product.colors" class="flex items-center space-x-2 mb-4">
        <span class="text-sm text-muted-foreground">Colors:</span>
        <div class="flex space-x-1">
          <div 
            v-for="color in product.colors" 
            :key="color"
            :class="getColorClass(color)"
            class="w-4 h-4 rounded-full border-2 border-white shadow-sm cursor-pointer hover:scale-110 transition-transform"
          ></div>
        </div>
      </div>

      <!-- Add to Cart Button -->
      <button 
        @click="$emit('addToCart', product)"
        :disabled="!product.inStock"
        :class="[
          'w-full py-2 px-4 rounded-lg font-medium transition-all duration-200',
          product.inStock 
            ? 'bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95' 
            : 'bg-muted text-muted-foreground cursor-not-allowed'
        ]"
      >
        {{ product.inStock ? 'Add to Cart' : 'Out of Stock' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { HeartIcon, EyeIcon, StarIcon } from '@heroicons/vue/24/outline'

defineProps({
  product: {
    type: Object,
    required: true
  }
})

defineEmits(['addToCart'])

const getBadgeClass = (badge) => {
  const classes = {
    'Best Seller': 'bg-success text-success-foreground',
    'New': 'bg-primary text-primary-foreground',
    'Sale': 'bg-destructive text-destructive-foreground',
    'Editor\'s Choice': 'bg-purple-500 text-white'
  }
  return classes[badge] || 'bg-muted text-muted-foreground'
}

const getColorClass = (color) => {
  const classes = {
    'black': 'bg-black',
    'white': 'bg-white border-gray-300',
    'blue': 'bg-blue-500',
    'red': 'bg-red-500',
    'green': 'bg-green-500',
    'silver': 'bg-gray-400'
  }
  return classes[color] || 'bg-gray-500'
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
