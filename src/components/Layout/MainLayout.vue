<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <SidebarComponent />
    
    <!-- Main Content -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Header -->
      <Header />
      
      <!-- Main Content Area -->
      <main class="flex-1 overflow-y-auto bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <router-view />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import SidebarComponent from './SidebarComponent.vue'
import Header from './Header.vue'
</script>
