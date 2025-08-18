<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <sidebar-component></sidebar-component>
    
    <!-- Main Content -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Header -->
      <header class="bg-white shadow-sm z-10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p class="text-gray-600">Bienvenido, {{ userName }}</p>
          </div>
          <div class="flex items-center space-x-4">
            <button class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Nueva Orden
            </button>
            <button class="relative p-2 text-gray-400 hover:text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span class="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400"></span>
            </button>
          </div>
        </div>
      </header>

      <!-- Main Content Area -->
      <main class="flex-1 overflow-y-auto bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <!-- Stats Cards -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div class="bg-white rounded-xl shadow p-6">
              <div class="flex justify-between items-start">
                <div>
                  <p class="text-gray-500 text-sm">Vehículos</p>
                  <p class="text-2xl font-bold mt-1">{{ stats.vehicles.value }}</p>
                  <p :class="stats.vehicles.trend > 0 ? 'text-green-600' : 'text-red-600'" class="text-sm mt-1">
                    {{ stats.vehicles.trend > 0 ? '+' : '' }}{{ stats.vehicles.trend }}%
                  </p>
                </div>
                <div class="bg-blue-100 p-3 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </div>

            <div class="bg-white rounded-xl shadow p-6">
              <div class="flex justify-between items-start">
                <div>
                  <p class="text-gray-500 text-sm">Ingresos</p>
                  <p class="text-2xl font-bold mt-1">${{ stats.revenue.value.toLocaleString() }}</p>
                  <p :class="stats.revenue.trend > 0 ? 'text-green-600' : 'text-red-600'" class="text-sm mt-1">
                    {{ stats.revenue.trend > 0 ? '+' : '' }}{{ stats.revenue.trend }}%
                  </p>
                </div>
                <div class="bg-green-100 p-3 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>

            <div class="bg-white rounded-xl shadow p-6">
              <div class="flex justify-between items-start">
                <div>
                  <p class="text-gray-500 text-sm">Rentabilidad</p>
                  <p class="text-2xl font-bold mt-1">{{ stats.profitability.value }}%</p>
                  <p :class="stats.profitability.trend > 0 ? 'text-green-600' : 'text-red-600'" class="text-sm mt-1">
                    {{ stats.profitability.trend > 0 ? '+' : '' }}{{ stats.profitability.trend }}%
                  </p>
                </div>
                <div class="bg-purple-100 p-3 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
            </div>

            <div class="bg-white rounded-xl shadow p-6">
              <div class="flex justify-between items-start">
                <div>
                  <p class="text-gray-500 text-sm">Facturas</p>
                  <p class="text-2xl font-bold mt-1">{{ stats.invoices.value }}</p>
                  <p :class="stats.invoices.trend > 0 ? 'text-green-600' : 'text-red-600'" class="text-sm mt-1">
                    {{ stats.invoices.trend > 0 ? '+' : '' }}{{ stats.invoices.trend }}%
                  </p>
                </div>
                <div class="bg-yellow-100 p-3 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <!-- Charts Section -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <!-- Invoice Statistics -->
            <div class="bg-white rounded-xl shadow p-6">
              <h2 class="text-lg font-semibold text-gray-900 mb-4">Estadísticas de Facturas</h2>
              <div class="flex justify-center">
                <div class="relative w-64 h-64">
                  <canvas ref="invoiceChart"></canvas>
                </div>
              </div>
              <div class="flex justify-center mt-4 space-x-6">
                <div class="flex items-center">
                  <div class="w-4 h-4 bg-green-500 rounded-full mr-2"></div>
                  <span class="text-sm text-gray-600">Pagadas: {{ invoiceStats.paid }}</span>
                </div>
                <div class="flex items-center">
                  <div class="w-4 h-4 bg-red-500 rounded-full mr-2"></div>
                  <span class="text-sm text-gray-600">Vencidas: {{ invoiceStats.overdue }}</span>
                </div>
                <div class="flex items-center">
                  <div class="w-4 h-4 bg-yellow-500 rounded-full mr-2"></div>
                  <span class="text-sm text-gray-600">Pendientes: {{ invoiceStats.unpaid }}</span>
                </div>
              </div>
            </div>

            <!-- Sales Analytics -->
            <div class="bg-white rounded-xl shadow p-6">
              <h2 class="text-lg font-semibold text-gray-900 mb-4">Análisis de Ventas</h2>
              <div class="h-64">
                <canvas ref="salesChart"></canvas>
              </div>
              <div class="mt-4 text-center">
                <p class="text-sm text-gray-600">Ventas en Abril: <span class="font-semibold">${{ salesData.april.toLocaleString() }}</span></p>
              </div>
            </div>
          </div>

          <!-- Recent Invoices -->
          <div class="bg-white rounded-xl shadow overflow-hidden">
            <div class="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h2 class="text-lg font-semibold text-gray-900">Órdenes Recientes</h2>
              <button class="text-sm text-blue-600 hover:text-blue-800">Ver todas</button>
            </div>
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID Orden</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehículo/Servicio</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr v-for="invoice in recentInvoices" :key="invoice.id">
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ invoice.id }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ invoice.customer }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ invoice.service }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ invoice.date }}</td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <span :class="getStatusClass(invoice.status)" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                        {{ invoice.status }}
                      </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${{ invoice.total }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { Chart } from 'chart.js';
import SidebarComponent from '../components/Layout/SidebarComponent.vue';

export default {
  name: 'DashboardView',
  components: {
    SidebarComponent
  },
  setup() {
    const userName = ref('Ali Husni');
    
    const stats = ref({
      vehicles: { value: '1.456', trend: 4.6 },
      revenue: { value: 3345, trend: -0.10 },
      profitability: { value: 60, trend: -0.2 },
      invoices: { value: '1.135', trend: 11.5 }
    });

    const invoiceStats = ref({
      paid: 234,
      overdue: 514,
      unpaid: 345
    });

    const salesData = ref({
      april: 3154
    });

    const recentInvoices = ref([
      { id: '#065499', customer: 'Eren Yeager', service: '1x Toyota Corolla - Cambio de aceite', date: '12/05/2023', status: 'Completado', total: '85.00' },
      { id: '#065498', customer: 'Mikasa Ackerman', service: '1x Honda Civic - Frenos', date: '11/05/2023', status: 'En Progreso', total: '220.50' },
      { id: '#065497', customer: 'Armin Arlert', service: '1x Ford Focus - Neumáticos', date: '10/05/2023', status: 'Pendiente', total: '320.00' },
      { id: '#065496', customer: 'Levi Ackerman', service: '1x BMW X5 - Revisión general', date: '09/05/2023', status: 'Completado', total: '450.75' },
      { id: '#065495', customer: 'Hange Zoë', service: '1x Mercedes C-Class - Diagnóstico', date: '08/05/2023', status: 'Cancelado', total: '120.00' }
    ]);

    const invoiceChart = ref(null);
    const salesChart = ref(null);

    const getStatusClass = (status) => {
      switch(status) {
        case 'Completado': return 'bg-green-100 text-green-800';
        case 'En Progreso': return 'bg-blue-100 text-blue-800';
        case 'Pendiente': return 'bg-yellow-100 text-yellow-800';
        case 'Cancelado': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
      }
    };

    onMounted(() => {
      // Invoice Statistics Pie Chart
      const ctxInvoice = invoiceChart.value.getContext('2d');
      new Chart(ctxInvoice, {
        type: 'pie',
        data: {
          labels: ['Pagadas', 'Vencidas', 'Pendientes'],
          datasets: [{
            data: [invoiceStats.value.paid, invoiceStats.value.overdue, invoiceStats.value.unpaid],
            backgroundColor: ['#10B981', '#EF4444', '#F59E0B'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            }
          }
        }
      });

      // Sales Analytics Line Chart
      const ctxSales = salesChart.value.getContext('2d');
      new Chart(ctxSales, {
        type: 'line',
        data: {
          labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
          datasets: [{
            label: 'Ventas ($)',
            data: [2100, 2800, 2400, salesData.value.april, 2900, 3200],
            borderColor: '#3B82F6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            tension: 0.4,
            fill: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                callback: function(value) {
                  return '$' + value;
                }
              }
            }
          }
        }
      });
    });

    return {
      userName,
      stats,
      invoiceStats,
      salesData,
      recentInvoices,
      invoiceChart,
      salesChart,
      getStatusClass
    };
  }
};
</script>
