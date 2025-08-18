<template>
  <div class="container mx-auto px-4 py-8">
    <!-- Header Section -->
    <div class="mb-8 text-center">
      <h1 class="text-4xl font-bold text-foreground mb-4">Responsive Card Layout</h1>
      <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
        A collection of responsive cards built with Vue 3 and Tailwind CSS, demonstrating modern design patterns
      </p>
    </div>

    <!-- Cards Grid Layout -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
      <!-- Basic Card -->
      <div class="bg-card border border-border rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
        <div class="h-48 bg-gradient-to-br from-primary to-secondary overflow-hidden">
          <img 
            src="/src/assets/img/honda-cbr600rr-2024-port.jpg" 
            alt="Featured content"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div class="p-6">
          <h3 class="text-xl font-semibold text-card-foreground mb-2">Basic Card</h3>
          <p class="text-muted-foreground mb-4">
            Simple card with image, title, and description. Perfect for showcasing content.
          </p>
          <button class="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
            Learn More
          </button>
        </div>
      </div>

      <!-- Stats Card -->
      <div class="bg-card border border-border rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">
        <div class="flex items-center justify-between mb-4">
          <div class="p-3 bg-accent rounded-lg">
            <svg class="w-6 h-6 text-accent-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
            </svg>
          </div>
          <span class="text-sm text-success font-medium">+12.5%</span>
        </div>
        <h3 class="text-2xl font-bold text-card-foreground">24,563</h3>
        <p class="text-muted-foreground">Total Users</p>
        <div class="mt-4 bg-muted rounded-full h-2">
          <div class="bg-primary h-2 rounded-full w-3/4"></div>
        </div>
      </div>

      <!-- Profile Card -->
      <div class="bg-card border border-border rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 text-center">
        <div class="relative mb-4">
          <div class="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
            <span class="text-2xl font-bold text-primary-foreground">JD</span>
          </div>
          <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-success rounded-full border-2 border-card"></div>
        </div>
        <h3 class="text-xl font-semibold text-card-foreground mb-1">John Doe</h3>
        <p class="text-muted-foreground mb-4">Frontend Developer</p>
        <div class="flex gap-2 justify-center">
          <button class="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm hover:bg-primary/90 transition-colors">
            Follow
          </button>
          <button class="border border-border text-card-foreground px-4 py-2 rounded-lg text-sm hover:bg-muted transition-colors">
            Message
          </button>
        </div>
      </div>

      <!-- Feature Card -->
      <div class="bg-gradient-to-br from-primary to-secondary text-primary-foreground rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 relative overflow-hidden">
        <div class="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full transform translate-x-16 -translate-y-16"></div>
        <div class="relative z-10">
          <div class="w-12 h-12 bg-white/20 rounded-lg mb-4 flex items-center justify-center">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
          </div>
          <h3 class="text-xl font-semibold mb-2">Premium Feature</h3>
          <p class="text-primary-foreground/80 mb-4">
            Unlock advanced functionality with our premium plan.
          </p>
          <button class="bg-white text-primary px-4 py-2 rounded-lg font-medium hover:bg-white/90 transition-colors">
            Upgrade Now
          </button>
        </div>
      </div>
    </div>

    <!-- Large Feature Cards -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
      <!-- Horizontal Card -->
      <div class="bg-card border border-border rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
        <div class="md:flex">
          <div class="md:shrink-0">
            <div class="h-48 w-full md:h-full md:w-48 bg-gradient-to-br from-accent to-primary"></div>
          </div>
          <div class="p-8">
            <div class="text-sm font-semibold tracking-wide text-primary uppercase">Workshop</div>
            <h3 class="mt-1 text-xl font-medium text-card-foreground">Vue 3 & Tailwind CSS</h3>
            <p class="mt-2 text-muted-foreground">
              Learn how to build modern, responsive components using Vue 3 composition API and Tailwind CSS utility classes.
            </p>
            <div class="mt-4 flex items-center space-x-4">
              <span class="text-sm text-muted-foreground">2 hours</span>
              <span class="text-sm text-muted-foreground">•</span>
              <span class="text-sm text-muted-foreground">Intermediate</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Card -->
      <div class="bg-card border border-border rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
        <div class="flex items-start justify-between mb-6">
          <div>
            <h3 class="text-2xl font-bold text-card-foreground mb-2">Ready to get started?</h3>
            <p class="text-muted-foreground">
              Join thousands of developers building amazing applications with our tools.
            </p>
          </div>
          <div class="p-3 bg-primary/10 rounded-lg">
            <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
          </div>
        </div>
        
        <div class="space-y-4">
          <div class="flex items-center space-x-3">
            <div class="w-2 h-2 bg-success rounded-full"></div>
            <span class="text-card-foreground">Free forever plan</span>
          </div>
          <div class="flex items-center space-x-3">
            <div class="w-2 h-2 bg-success rounded-full"></div>
            <span class="text-card-foreground">No credit card required</span>
          </div>
          <div class="flex items-center space-x-3">
            <div class="w-2 h-2 bg-success rounded-full"></div>
            <span class="text-card-foreground">24/7 support</span>
          </div>
        </div>

        <button class="w-full bg-primary text-primary-foreground py-3 rounded-lg font-medium mt-6 hover:bg-primary/90 transition-colors">
          Start Building Today
        </button>
      </div>
    </div>

    <!-- Small Cards Grid -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div 
        v-for="(metric, index) in metrics" 
        :key="index"
        class="bg-card border border-border rounded-lg p-4 hover:shadow-lg transition-all duration-300 cursor-pointer group"
        @click="selectMetric(index)"
        :class="{ 'border-primary bg-primary/5': selectedMetric === index }"
      >
        <div class="flex items-center justify-between mb-2">
          <component 
            :is="'div'" 
            v-html="metric.icon" 
            class="text-muted-foreground group-hover:text-primary transition-colors"
            :class="{ 'text-primary': selectedMetric === index }"
          ></component>
          <span class="text-xs text-success font-medium" v-if="metric.change">{{ metric.change }}</span>
        </div>
        <div class="text-2xl font-bold text-card-foreground mb-1">{{ metric.value }}</div>
        <div class="text-sm text-muted-foreground">{{ metric.label }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Reactive data
const selectedMetric = ref(0)

const metrics = ref([
  {
    icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path></svg>',
    value: '2.4k',
    label: 'Users',
    change: '+5.2%'
  },
  {
    icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>',
    value: '18.7k',
    label: 'Views',
    change: '+12.1%'
  },
  {
    icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path></svg>',
    value: '$4.2k',
    label: 'Revenue',
    change: '+8.3%'
  },
  {
    icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>',
    value: '94.1%',
    label: 'Success',
    change: '+2.1%'
  }
])

// Methods
const selectMetric = (index) => {
  selectedMetric.value = index
}
</script>

<style scoped>
/* Additional custom styles if needed */
.container {
  max-width: 1280px;
}

/* Smooth hover animations */
.group:hover .group-hover\:scale-105 {
  transform: scale(1.05);
}

/* Custom scrollbar for potential overflow */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: hsl(var(--muted));
}

::-webkit-scrollbar-thumb {
  background: hsl(var(--muted-foreground));
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: hsl(var(--primary));
}
</style>
