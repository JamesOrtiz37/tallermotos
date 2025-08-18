<template>
  <a 
    :href="to"
    @click.prevent="navigate"
    class="flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors"
    :class="isCurrentRoute ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-100'"
  >
    <svg xmlns="http://www.w3.org/2000/svg" class="mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="icon" />
    </svg>
    {{ label }}
  </a>
</template>

<script setup>
import { ref, watch, defineProps } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const props = defineProps({
  to: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  label: {
    type: String,
    required: true
  }
})

const route = useRoute()
const router = useRouter()
const isCurrentRoute = ref(false)

watch(() => route.path, (newPath) => {
  isCurrentRoute.value = newPath === props.to
}, { immediate: true })

const navigate = () => {
  router.push(props.to)
}
</script>