<template>
  <div class="min-h-screen bg-gray-50">
    <div class="p-6">
      <div class="mb-8 flex justify-between items-center">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Facturación</h1>
          <p class="text-gray-600">Gestión de facturas y pagos</p>
        </div>
        <button @click="showCreateModal = true" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Nueva Factura
        </button>
      </div>

      <!-- Summary Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="bg-white p-6 rounded-lg shadow-sm border">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Facturado Este Mes</p>
              <p class="text-2xl font-bold text-green-600">${{ summary.monthlyBilled.toLocaleString() }}</p>
            </div>
            <div class="p-3 bg-green-100 rounded-full">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-sm border">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Pendiente de Cobro</p>
              <p class="text-2xl font-bold text-yellow-600">${{ summary.pending.toLocaleString() }}</p>
            </div>
            <div class="p-3 bg-yellow-100 rounded-full">
              <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-sm border">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Facturas Vencidas</p>
              <p class="text-2xl font-bold text-red-600">{{ summary.overdue }}</p>
            </div>
            <div class="p-3 bg-red-100 rounded-full">
              <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="bg-white p-4 rounded-lg shadow-sm border mb-6">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            v-model="filters.search"
            type="text"
            placeholder="Buscar facturas..."
            class="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
          <select v-model="filters.status" class="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500">
            <option value="">Todos los estados</option>
            <option value="Pagada">Pagada</option>
            <option value="Pendiente">Pendiente</option>
            <option value="Vencida">Vencida</option>
          </select>
          <input
            v-model="filters.dateFrom"
            type="date"
            class="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          >
          <input
            v-model="filters.dateTo"
            type="date"
            class="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          >
        </div>
      </div>

      <!-- Invoices Table -->
      <div class="bg-white rounded-lg shadow-sm border">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Factura</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vencimiento</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Monto</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr v-for="invoice in filteredInvoices" :key="invoice.id">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  #{{ invoice.number }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ invoice.client }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ invoice.date }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ invoice.dueDate }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  ${{ invoice.amount.toLocaleString() }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span :class="getStatusClass(invoice.status)" class="px-2 py-1 text-xs font-medium rounded-full">
                    {{ invoice.status }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button @click="viewInvoice(invoice)" class="text-blue-600 hover:text-blue-900 mr-3">Ver</button>
                  <button @click="downloadInvoice(invoice)" class="text-green-600 hover:text-green-900 mr-3">PDF</button>
                  <button v-if="invoice.status !== 'Pagada'" @click="markAsPaid(invoice)" class="text-purple-600 hover:text-purple-900">Marcar Pagada</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Create Invoice Modal -->
    <div v-if="showCreateModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h3 class="text-lg font-semibold mb-4">Nueva Factura</h3>
        <form @submit.prevent="createInvoice">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input v-model="newInvoice.client" type="text" placeholder="Cliente" required class="border border-gray-300 rounded-lg px-3 py-2">
            <input v-model="newInvoice.date" type="date" required class="border border-gray-300 rounded-lg px-3 py-2">
            <input v-model="newInvoice.dueDate" type="date" required class="border border-gray-300 rounded-lg px-3 py-2">
            <input v-model="newInvoice.amount" type="number" step="0.01" placeholder="Monto" required class="border border-gray-300 rounded-lg px-3 py-2">
          </div>
          <textarea v-model="newInvoice.description" placeholder="Descripción de servicios..." rows="3" class="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"></textarea>
          <div class="flex justify-end space-x-3">
            <button @click="showCreateModal = false" type="button" class="px-4 py-2 text-gray-600 hover:text-gray-800">Cancelar</button>
            <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Crear Factura</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const showCreateModal = ref(false)
const filters = ref({
  search: '',
  status: '',
  dateFrom: '',
  dateTo: ''
})

const summary = ref({
  monthlyBilled: 2450000,
  pending: 850000,
  overdue: 3
})

const newInvoice = ref({
  client: '',
  date: '',
  dueDate: '',
  amount: 0,
  description: ''
})

const invoices = ref([
  { id: 1, number: '2024-001', client: 'Juan Pérez', date: '2024-01-15', dueDate: '2024-02-15', amount: 150000, status: 'Pagada' },
  { id: 2, number: '2024-002', client: 'María García', date: '2024-01-14', dueDate: '2024-02-14', amount: 85000, status: 'Pendiente' },
  { id: 3, number: '2024-003', client: 'Carlos López', date: '2024-01-10', dueDate: '2024-01-25', amount: 220000, status: 'Vencida' },
  { id: 4, number: '2024-004', client: 'Ana Martínez', date: '2024-01-12', dueDate: '2024-02-12', amount: 95000, status: 'Pagada' },
  { id: 5, number: '2024-005', client: 'Luis Rodríguez', date: '2024-01-08', dueDate: '2024-01-20', amount: 180000, status: 'Vencida' }
])

const filteredInvoices = computed(() => {
  return invoices.value.filter(invoice => {
    const matchesSearch = invoice.client.toLowerCase().includes(filters.value.search.toLowerCase()) ||
                         invoice.number.toLowerCase().includes(filters.value.search.toLowerCase())
    const matchesStatus = !filters.value.status || invoice.status === filters.value.status
    const matchesDateFrom = !filters.value.dateFrom || invoice.date >= filters.value.dateFrom
    const matchesDateTo = !filters.value.dateTo || invoice.date <= filters.value.dateTo
    
    return matchesSearch && matchesStatus && matchesDateFrom && matchesDateTo
  })
})

const getStatusClass = (status) => {
  const classes = {
    'Pagada': 'bg-green-100 text-green-800',
    'Pendiente': 'bg-yellow-100 text-yellow-800',
    'Vencida': 'bg-red-100 text-red-800'
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const createInvoice = () => {
  const nextNumber = `2024-${String(invoices.value.length + 1).padStart(3, '0')}`
  invoices.value.push({
    id: invoices.value.length + 1,
    number: nextNumber,
    status: 'Pendiente',
    ...newInvoice.value
  })
  newInvoice.value = { client: '', date: '', dueDate: '', amount: 0, description: '' }
  showCreateModal.value = false
}

const viewInvoice = (invoice) => {
  console.log('Ver factura:', invoice)
}

const downloadInvoice = (invoice) => {
  console.log('Descargar PDF:', invoice)
}

const markAsPaid = (invoice) => {
  invoice.status = 'Pagada'
}
</script>