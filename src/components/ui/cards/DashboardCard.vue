<template>
  <div class="bg-card border border-border rounded-xl shadow-soft p-8 hover:shadow-md transition-all duration-300">
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <h3 class="text-2xl font-bold text-card-foreground">{{ data.title }}</h3>
      <div class="text-sm text-muted-foreground">
        Due: {{ formatDate(data.deadline) }}
      </div>
    </div>

    <!-- Progress Overview -->
    <div class="mb-8">
      <div class="flex items-center justify-between mb-2">
        <span class="text-sm font-medium text-card-foreground">Overall Progress</span>
        <span class="text-sm text-muted-foreground">{{ data.progress }}%</span>
      </div>
      <div class="w-full bg-muted rounded-full h-3">
        <div 
          class="bg-primary h-3 rounded-full transition-all duration-500"
          :style="{ width: data.progress + '%' }"
        ></div>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <div class="text-center p-4 bg-muted/50 rounded-lg">
        <div class="text-2xl font-bold text-card-foreground">{{ data.totalTasks }}</div>
        <div class="text-xs text-muted-foreground">Total Tasks</div>
      </div>
      <div class="text-center p-4 bg-success/10 rounded-lg">
        <div class="text-2xl font-bold text-success">{{ data.completedTasks }}</div>
        <div class="text-xs text-muted-foreground">Completed</div>
      </div>
      <div class="text-center p-4 bg-warning/10 rounded-lg">
        <div class="text-2xl font-bold text-warning">{{ data.inProgress }}</div>
        <div class="text-xs text-muted-foreground">In Progress</div>
      </div>
      <div class="text-center p-4 bg-muted/50 rounded-lg">
        <div class="text-2xl font-bold text-card-foreground">{{ data.pending }}</div>
        <div class="text-xs text-muted-foreground">Pending</div>
      </div>
    </div>

    <!-- Team Section -->
    <div class="flex items-center justify-between">
      <div>
        <h4 class="text-lg font-semibold text-card-foreground mb-2">Team Members</h4>
        <div class="flex -space-x-2">
          <img 
            v-for="member in data.team" 
            :key="member.name"
            :src="member.avatar" 
            :alt="member.name"
            :title="member.name"
            class="w-10 h-10 rounded-full border-2 border-card shadow-sm hover:scale-110 transition-transform cursor-pointer"
          />
          <div class="w-10 h-10 rounded-full border-2 border-card bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground">
            +3
          </div>
        </div>
      </div>
      
      <!-- Actions -->
      <div class="flex space-x-2">
        <button class="p-2 text-muted-foreground hover:text-card-foreground hover:bg-accent rounded-lg transition-colors">
          <ChartBarIcon class="w-5 h-5" />
        </button>
        <button class="p-2 text-muted-foreground hover:text-card-foreground hover:bg-accent rounded-lg transition-colors">
          <Cog6ToothIcon class="w-5 h-5" />
        </button>
        <button class="p-2 text-muted-foreground hover:text-card-foreground hover:bg-accent rounded-lg transition-colors">
          <EllipsisHorizontalIcon class="w-5 h-5" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { 
  ChartBarIcon,
  Cog6ToothIcon,
  EllipsisHorizontalIcon 
} from '@heroicons/vue/24/outline'

defineProps({
  data: {
    type: Object,
    required: true
  }
})

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  })
}
</script>
