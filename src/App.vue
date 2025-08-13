<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <!-- Header -->
    <Header />

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Hero Section -->
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">
          Tu moto en las mejores manos
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Servicio técnico especializado en motocicletas con más de 15 años de experiencia. 
          Reparación, mantenimiento y personalización de tu moto.
        </p>
      </div>

      <!-- Services Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        <ServiceCard
          v-for="service in services"
          :key="service.title"
          :title="service.title"
          :description="service.description"
          :icon-bg-class="service.iconBgClass"
        >
          <!-- El contenido aquí dentro se inyecta en el <slot> del hijo -->
          <svg :class="['w-6 h-6', service.iconTextClass]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="service.iconPath1"></path>
            <path v-if="service.iconPath2" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="service.iconPath2"></path>
          </svg>
        </ServiceCard>
      </div>

      <!-- CTA Section -->
      <div class="text-center">
        <button class="btn-primary text-lg px-8 py-3">
          Agendar Cita
        </button>
      </div>
    </main>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Header from './components/Header.vue';
import Footer from './components/Footer.vue';
import ServiceCard from './components/ServiceCard.vue';

const services = ref([
  {
    title: 'Mantenimiento',
    description: 'Servicio completo de mantenimiento preventivo y correctivo para tu moto.',
    iconBgClass: 'bg-blue-100',
    iconTextClass: 'text-blue-600',
    iconPath1: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z',
    iconPath2: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z'
  },
  {
    title: 'Reparación',
    description: 'Diagnóstico y reparación de problemas mecánicos y eléctricos.',
    iconBgClass: 'bg-green-100',
    iconTextClass: 'text-green-600',
    iconPath1: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    iconPath2: null
  },
  {
    title: 'Personalización',
    description: 'Modificaciones estéticas y de rendimiento para tu moto.',
    iconBgClass: 'bg-purple-100',
    iconTextClass: 'text-purple-600',
    iconPath1: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z',
    iconPath2: null
  }
]);
</script>