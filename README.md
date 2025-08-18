# Taller Motos - Vue.js + Tailwind CSS

Una aplicación web moderna para un taller de motocicletas, construida con Vue.js 3, Tailwind CSS 3 y Vite.

## 🚀 Características

- **Vue.js 3**: Framework progresivo para interfaces de usuario
- **Tailwind CSS 3**: Framework CSS utility-first para diseño moderno
- **Vite**: Herramienta de build rápida y moderna
- **Diseño Responsivo**: Optimizado para todos los dispositivos
- **Componentes Reutilizables**: Arquitectura modular y mantenible

## 🛠️ Tecnologías Utilizadas

- Vue.js 3.4+
- Tailwind CSS 3.4+
- Vite 5.0+
- JavaScript ES6+

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd tallermotos
```

2. Instala las dependencias:
```bash
npm install
```

## 🚀 Desarrollo

Para iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 🏗️ Build

Para crear una versión de producción:

```bash
npm run build
```

Para previsualizar la build:

```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
tallermotos/
├── src/
│   ├── components/     # Componentes Vue
│   ├── views/          # Vistas de la aplicación
│   ├── router/         # Configuración del router
│   ├── App.vue        # Componente principal
│   ├── main.js        # Punto de entrada
│   └── style.css      # Estilos con Tailwind
├── index.html         # HTML principal
├── vite.config.js     # Configuración de Vite
├── tailwind.config.js # Configuración de Tailwind
└── package.json       # Dependencias y scripts
```

## 🎨 Vistas de la Aplicación

- **Dashboard**: Vista principal con estadísticas y resumen.
- **Órdenes de Trabajo**: Gestión de las órdenes de trabajo.
- **Clientes**: Gestión de los clientes del taller.
- **Vehículos**: Gestión de los vehículos de los clientes.
- **Inventario**: Control del inventario de repuestos y productos.
- **Facturación**: Creación y gestión de facturas.
- **Reportes**: Visualización de reportes y estadísticas.
- **Configuración**: Ajustes y configuración de la aplicación.

## 🔧 Personalización

### Colores
Los colores principales se pueden modificar en `src/style.css` usando las clases de Tailwind CSS.

### Componentes
Los componentes están organizados en `src/components/` y pueden ser reutilizados en toda la aplicación.

## 📱 Compatibilidad

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 Licencia

Este proyecto está bajo la licencia ISC.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue o pull request para sugerencias y mejoras.