<template>
  <div class="bg-card border border-border rounded-xl shadow-soft hover:shadow-md transition-all duration-300 p-6 text-center group">
    <!-- Avatar Section -->
    <div class="relative mb-4 inline-block">
      <img 
        :src="profile.avatar" 
        :alt="profile.name"
        class="w-20 h-20 rounded-full mx-auto border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300"
      />
      <!-- Verified Badge -->
      <div v-if="profile.verified" class="absolute -bottom-1 -right-1 bg-success rounded-full p-1">
        <CheckIcon class="w-4 h-4 text-white" />
      </div>
      <!-- Online Status -->
      <div class="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-success rounded-full border-2 border-card"></div>
    </div>

    <!-- Profile Info -->
    <div class="mb-4">
      <h3 class="text-xl font-semibold text-card-foreground mb-1 flex items-center justify-center">
        {{ profile.name }}
        <CheckIcon v-if="profile.verified" class="w-4 h-4 text-success ml-1" />
      </h3>
      <p class="text-muted-foreground mb-3">{{ profile.role }}</p>
      
      <!-- Bio -->
      <p class="text-sm text-muted-foreground mb-4 line-clamp-2">
        {{ profile.bio }}
      </p>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-3 gap-4 mb-6 py-4 border-t border-b border-border">
      <div>
        <div class="text-xl font-bold text-card-foreground">{{ profile.followers }}</div>
        <div class="text-xs text-muted-foreground">Followers</div>
      </div>
      <div>
        <div class="text-xl font-bold text-card-foreground">{{ profile.following }}</div>
        <div class="text-xs text-muted-foreground">Following</div>
      </div>
      <div>
        <div class="text-xl font-bold text-card-foreground">{{ profile.posts }}</div>
        <div class="text-xs text-muted-foreground">Posts</div>
      </div>
    </div>

    <!-- Tags -->
    <div v-if="profile.tags" class="mb-6">
      <div class="flex flex-wrap justify-center gap-1">
        <span 
          v-for="tag in profile.tags" 
          :key="tag"
          class="px-2 py-1 text-xs bg-accent text-accent-foreground rounded-md"
        >
          {{ tag }}
        </span>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="flex gap-2">
      <button 
        @click="$emit('follow', profile)"
        class="flex-1 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors active:scale-95"
      >
        Follow
      </button>
      <button 
        @click="$emit('message', profile)"
        class="flex-1 border border-border text-card-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-muted transition-colors active:scale-95"
      >
        Message
      </button>
    </div>

    <!-- Social Links (if available) -->
    <div v-if="profile.socialLinks" class="flex justify-center space-x-2 mt-4 pt-4 border-t border-border">
      <a 
        v-for="link in profile.socialLinks" 
        :key="link.platform"
        :href="link.url"
        class="p-2 text-muted-foreground hover:text-primary transition-colors rounded-full hover:bg-accent"
      >
        <component :is="getSocialIcon(link.platform)" class="w-4 h-4" />
      </a>
    </div>
  </div>
</template>

<script setup>
import { CheckIcon } from '@heroicons/vue/24/solid'

defineProps({
  profile: {
    type: Object,
    required: true
  }
})

defineEmits(['follow', 'message'])

const getSocialIcon = (platform) => {
  // You can import and return specific social media icons here
  // For now, returning CheckIcon as placeholder
  return CheckIcon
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
