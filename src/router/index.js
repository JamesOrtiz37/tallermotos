import { createRouter, createWebHistory } from "vue-router"
import DashboardView from "../views/DashboardView.vue"
import OrdenesView from "../views/OrdenesView.vue"
import ClientesView from "../views/ClientesView.vue"
import VehiculosView from "../views/VehiculosView.vue"
import InventarioView from "../views/InventarioView.vue"
import FacturacionView from "../views/FacturacionView.vue"
import ReportesView from "../views/ReportesView.vue"
import ConfiguracionView from "../views/ConfiguracionView.vue"
import CardLayoutView from "../views/CardLayoutView.vue"
import EnhancedCardsView from "../views/EnhancedCardsView.vue"

const routes = [
  {
    path: "/",
    redirect: "/dashboard",
  },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: DashboardView,
  },
  {
    path: "/ordenes",
    name: "Ordenes",
    component: OrdenesView,
  },
  {
    path: "/clientes",
    name: "Clientes",
    component: ClientesView,
  },
  {
    path: "/vehiculos",
    name: "Vehiculos",
    component: VehiculosView,
  },
  {
    path: "/inventario",
    name: "Inventario",
    component: InventarioView,
  },
  {
    path: "/facturacion",
    name: "Facturacion",
    component: FacturacionView,
  },
  {
    path: "/reportes",
    name: "Reportes",
    component: ReportesView,
  },
  {
    path: "/configuracion",
    name: "Configuracion",
    component: ConfiguracionView,
  },
  {
    path: "/cards",
    name: "CardLayout",
    component: CardLayoutView,
  },
  {
    path: "/enhanced-cards",
    name: "EnhancedCards",
    component: EnhancedCardsView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
