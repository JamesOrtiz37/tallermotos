<template>
  <div class="container mx-auto px-4 py-8">
    <!-- Header Section -->
    <div class="mb-12 text-center">
      <h1 class="text-4xl font-bold text-foreground mb-4 animate-fade-in">
        Enhanced Card System
      </h1>
      <p class="text-lg text-muted-foreground max-w-3xl mx-auto animate-slide-up">
        Modern, accessible, and responsive card components built with Vue 3, Tailwind CSS, and Context7 best practices
      </p>
    </div>

    <!-- Card Type Selector -->
    <div class="mb-8 flex flex-wrap justify-center gap-2">
      <button 
        v-for="type in cardTypes" 
        :key="type.id"
        @click="selectedType = type.id"
        :class="[
          'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
          selectedType === type.id 
            ? 'bg-primary text-primary-foreground shadow-md' 
            : 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
        ]"
      >
        {{ type.name }}
      </button>
    </div>

    <!-- Dynamic Card Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
      <!-- Product Cards -->
      <template v-if="selectedType === 'all' || selectedType === 'product'">
        <ProductCard 
          v-for="product in products" 
          :key="product.id"
          :product="product"
          @add-to-cart="handleAddToCart"
          class="animate-scale-in"
        />
      </template>

      <!-- Stats Cards -->
      <template v-if="selectedType === 'all' || selectedType === 'stats'">
        <StatsCard 
          v-for="stat in stats" 
          :key="stat.id"
          :stat="stat"
          class="animate-scale-in"
        />
      </template>

      <!-- Profile Cards -->
      <template v-if="selectedType === 'all' || selectedType === 'profile'">
        <ProfileCard 
          v-for="profile in profiles" 
          :key="profile.id"
          :profile="profile"
          @follow="handleFollow"
          @message="handleMessage"
          class="animate-scale-in"
        />
      </template>

      <!-- Feature Cards -->
      <template v-if="selectedType === 'all' || selectedType === 'feature'">
        <FeatureCard 
          v-for="feature in features" 
          :key="feature.id"
          :feature="feature"
          @upgrade="handleUpgrade"
          class="animate-scale-in"
        />
      </template>
    </div>

    <!-- Large Format Cards -->
    <div v-if="selectedType === 'all' || selectedType === 'large'" class="space-y-8">
      <h2 class="text-2xl font-bold text-foreground mb-6">Large Format Cards</h2>
      
      <!-- Horizontal Card -->
      <HorizontalCard 
        :item="horizontalCardData"
        class="animate-slide-up"
      />

      <!-- Dashboard Card -->
      <DashboardCard 
        :data="dashboardData"
        class="animate-slide-up"
      />
    </div>

    <!-- Interactive Demo -->
    <div v-if="selectedType === 'all' || selectedType === 'interactive'" class="mt-12">
      <h2 class="text-2xl font-bold text-foreground mb-6">Interactive Demo</h2>
      <InteractiveCard 
        :theme="selectedTheme"
        @theme-change="selectedTheme = $event"
        class="animate-bounce-in"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import ProductCard from './cards/ProductCard.vue'
import StatsCard from './cards/StatsCard.vue'
import ProfileCard from './cards/ProfileCard.vue'
import FeatureCard from './cards/FeatureCard.vue'
import HorizontalCard from './cards/HorizontalCard.vue'
import DashboardCard from './cards/DashboardCard.vue'
import InteractiveCard from './cards/InteractiveCard.vue'

// Card type selector
const selectedType = ref('all')
const selectedTheme = ref('light')

const cardTypes = [
  { id: 'all', name: 'All Cards' },
  { id: 'product', name: 'Products' },
  { id: 'stats', name: 'Statistics' },
  { id: 'profile', name: 'Profiles' },
  { id: 'feature', name: 'Features' },
  { id: 'large', name: 'Large Format' },
  { id: 'interactive', name: 'Interactive' }
]

// Sample data
const products = reactive([
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 99.99,
    originalPrice: 129.99,
    image: '/src/assets/img/honda-cbr600rr-2024-port.jpg',
    rating: 4.5,
    reviews: 128,
    badge: 'Best Seller',
    inStock: true,
    colors: ['black', 'white', 'blue']
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 199.99,
    image: '/src/assets/img/honda-cbr600rr-2024-port.jpg',
    rating: 4.7,
    reviews: 89,
    badge: 'New',
    inStock: false,
    colors: ['black', 'silver']
  },
  {
    id: 3,
    name: 'Bluetooth Speaker',
    price: 79.99,
    image: '/src/assets/img/honda-cbr600rr-2024-port.jpg',
    rating: 4.3,
    reviews: 256,
    inStock: true,
    colors: ['red', 'blue', 'green']
  },
  {
    id: 4,
    name: 'Laptop Stand',
    price: 49.99,
    image: '/src/assets/img/honda-cbr600rr-2024-port.jpg',
    rating: 4.8,
    reviews: 342,
    badge: 'Editor\'s Choice',
    inStock: true,
    colors: ['silver', 'black']
  }
])

const stats = reactive([
  {
    id: 1,
    title: 'Total Revenue',
    value: '2.4M',
    change: 12.5,
    trend: 'up',
    icon: 'chart-up',
    color: 'green'
  },
  {
    id: 2,
    title: 'Active Users',
    value: '18.7K',
    change: -2.1,
    trend: 'down',
    icon: 'users',
    color: 'blue'
  },
  {
    id: 3,
    title: 'Orders',
    value: '3.2K',
    change: 8.3,
    trend: 'up',
    icon: 'shopping-cart',
    color: 'purple'
  },
  {
    id: 4,
    title: 'Conversion Rate',
    value: '94.1%',
    change: 1.2,
    trend: 'up',
    icon: 'target',
    color: 'orange'
  }
])

const profiles = reactive([
  {
    id: 1,
    name: 'Alice Johnson',
    role: 'Product Designer',
    avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    verified: true,
    followers: '2.3K',
    following: '892',
    posts: '156',
    bio: 'Passionate about creating beautiful and functional user experiences.',
    tags: ['UI/UX', 'Design Systems', 'Figma']
  },
  {
    id: 2,
    name: 'Bob Smith',
    role: 'Frontend Developer',
    avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
    verified: false,
    followers: '1.8K',
    following: '654',
    posts: '89',
    bio: 'Vue.js enthusiast building modern web applications.',
    tags: ['Vue.js', 'JavaScript', 'CSS']
  },
  {
    id: 3,
    name: 'Carol Davis',
    role: 'Marketing Manager',
    avatar: 'https://randomuser.me/api/portraits/women/3.jpg',
    verified: true,
    followers: '4.1K',
    following: '1.2K',
    posts: '234',
    bio: 'Digital marketing expert with a focus on growth strategies.',
    tags: ['Marketing', 'Growth', 'Analytics']
  }
])

const features = reactive([
  {
    id: 1,
    title: 'Advanced Analytics',
    description: 'Get detailed insights into your business performance with real-time analytics.',
    icon: 'chart-bar',
    gradient: 'from-blue-500 to-purple-600',
    features: ['Real-time tracking', 'Custom dashboards', 'Export reports'],
    price: 'Premium'
  },
  {
    id: 2,
    title: 'Team Collaboration',
    description: 'Work together seamlessly with advanced collaboration tools.',
    icon: 'users',
    gradient: 'from-green-500 to-teal-600',
    features: ['Real-time editing', 'Comments', 'Version history'],
    price: 'Pro'
  },
  {
    id: 3,
    title: 'API Integration',
    description: 'Connect with your favorite tools through our robust API.',
    icon: 'code',
    gradient: 'from-orange-500 to-red-600',
    features: ['REST API', 'Webhooks', 'SDK support'],
    price: 'Enterprise'
  }
])

const horizontalCardData = reactive({
  title: 'Vue 3 + Tailwind CSS Workshop',
  category: 'Frontend Development',
  description: 'Learn how to build modern, responsive applications using Vue 3 Composition API and Tailwind CSS utility classes.',
  duration: '3 hours',
  level: 'Intermediate',
  students: '1,234',
  rating: 4.9,
  instructor: 'John Doe',
  image: '/src/assets/img/honda-cbr600rr-2024-port.jpg'
})

const dashboardData = reactive({
  title: 'Project Overview',
  totalTasks: 47,
  completedTasks: 32,
  inProgress: 8,
  pending: 7,
  team: [
    { name: 'Alice', avatar: 'https://randomuser.me/api/portraits/women/1.jpg' },
    { name: 'Bob', avatar: 'https://randomuser.me/api/portraits/men/2.jpg' },
    { name: 'Carol', avatar: 'https://randomuser.me/api/portraits/women/3.jpg' }
  ],
  deadline: '2024-02-15',
  progress: 68
})

// Event handlers
const handleAddToCart = (product) => {
  console.log('Adding to cart:', product.name)
  // Add toast notification or cart logic here
}

const handleFollow = (profile) => {
  console.log('Following:', profile.name)
  // Add follow logic here
}

const handleMessage = (profile) => {
  console.log('Messaging:', profile.name)
  // Add messaging logic here
}

const handleUpgrade = (feature) => {
  console.log('Upgrading to:', feature.title)
  // Add upgrade logic here
}
</script>

<style scoped>
/* Additional component-specific styles if needed */
.container {
  max-width: 1400px;
}

/* Ensure smooth animations */
.animate-scale-in {
  animation-delay: calc(var(--index) * 0.1s);
}
</style>
