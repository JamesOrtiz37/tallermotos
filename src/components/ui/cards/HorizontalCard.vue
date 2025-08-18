<template>
  <div class="bg-card border border-border rounded-xl shadow-soft overflow-hidden hover:shadow-md transition-all duration-300">
    <div class="md:flex">
      <!-- Image Section -->
      <div class="md:shrink-0">
        <img 
          :src="item.image" 
          :alt="item.title"
          class="h-48 w-full md:h-full md:w-64 object-cover"
        />
      </div>
      
      <!-- Content Section -->
      <div class="p-8 flex-1">
        <!-- Category Badge -->
        <div class="text-sm font-semibold tracking-wide text-primary uppercase mb-2">
          {{ item.category }}
        </div>
        
        <!-- Title -->
        <h3 class="text-2xl font-bold text-card-foreground mb-3">
          {{ item.title }}
        </h3>
        
        <!-- Description -->
        <p class="text-muted-foreground mb-4">
          {{ item.description }}
        </p>
        
        <!-- Meta Information -->
        <div class="flex flex-wrap items-center gap-4 mb-6 text-sm text-muted-foreground">
          <div class="flex items-center">
            <ClockIcon class="w-4 h-4 mr-1" />
            {{ item.duration }}
          </div>
          <div class="flex items-center">
            <AcademicCapIcon class="w-4 h-4 mr-1" />
            {{ item.level }}
          </div>
          <div class="flex items-center">
            <UsersIcon class="w-4 h-4 mr-1" />
            {{ item.students }} students
          </div>
          <div class="flex items-center">
            <StarIcon class="w-4 h-4 mr-1 text-yellow-400 fill-current" />
            {{ item.rating }}
          </div>
        </div>
        
        <!-- Instructor & CTA -->
        <div class="flex items-center justify-between">
          <div class="text-sm">
            <span class="text-muted-foreground">Instructor: </span>
            <span class="font-medium text-card-foreground">{{ item.instructor }}</span>
          </div>
          <button class="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { 
  ClockIcon,
  AcademicCapIcon,
  UsersIcon,
  StarIcon 
} from '@heroicons/vue/24/outline'

defineProps({
  item: {
    type: Object,
    required: true
  }
})
</script>
