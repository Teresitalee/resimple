# ♻️ Red de Reciclaje - Proyecto Resimple

Aplicación interactiva para visualizar puntos de reciclaje utilizando React, Mapbox y filtros avanzados.

## 🚀 Funcionalidades
* **Mapa Interactivo**: Visualización de puntos mediante GeoJSON.
* **Filtros Inteligentes**: Búsqueda por comuna, materiales (lógica OR) y capacidad.
* **Punto más cercano**: Localización automática basada en el centro de la comuna.
* **Dashboard de KPIs**: Gráficos y estadísticas sobre los puntos filtrados.

## 🛠️ Instalación
1. Clonar el repositorio.
2. Ejecutar `npm install`.
3. Crear un archivo `.env` con tu `MAPBOX_TOKEN`.
4. Iniciar con `npm run dev`.

## 📡 API Reference
Los datos se consumen desde un servicio externo (JSONBin) que retorna un objeto con `features`.

## 🌐 Demo en Vivo
Puedes ver la aplicación funcionando aquí: 
🚀 **[Ver Proyecto en Netlify](https://tu-sitio-aqui.netlify.app)**