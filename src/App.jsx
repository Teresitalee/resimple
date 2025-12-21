import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MapPage from './views/MapPage';
import DashboardKPIs from './views/DashboardKPIs';

function App() {
  const [points, setPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilters, setActiveFilters] = useState({
    idPoint: '',
    namePoint: '',
    selectedMaterials: [],
    minCapacity: '',
    maxCapacity: '',
    comuna: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://api.jsonbin.io/v3/b/6942b2d6d0ea881f402f9768', {
          headers: {
            'X-Access-Key': '$2a$10$eNLdtQaoo2Z5c4Y4cN2lPu31TZDqNGU/4u/8uEVFXzw4egfvZ186y',
            'Content-Type': 'application/json'
          }
        });
        const data = await response.json();
        const features = data.record.features || data.record;
        setPoints(features);
        setLoading(false);
      } catch (error) {
        console.error("Error cargando puntos:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Lógica de filtrado centralizada
  // Centralizamos el filtrado para que afecte a Mapa y Dashboard por igual
  const filteredPoints = useMemo(() => {
    return points.filter(p => {
      const props = p.properties;
      const matchComuna = !activeFilters.comuna || props.communeInfo?.communeName === activeFilters.comuna;
      const matchMaterials = activeFilters.selectedMaterials.length === 0 ||
        activeFilters.selectedMaterials.every(m => (props.materials || []).includes(m));
      // ... agregar lógica de capacidad e ID aquí
      return matchComuna && matchMaterials;
    });
  }, [points, activeFilters]);

  if (loading) return <div className="loading-screen">Cargando Red de Reciclaje...</div>;

  return (
    <>
      <Navbar />
      <Routes>

        <Route
          path="/mappage"
          element={
            <MapPage
              points={points}
              filteredPoints={filteredPoints}
              activeFilters={activeFilters}
              setActiveFilters={setActiveFilters}
            />
          }
        />
        <Route
          path="/dashboard"
          element={<DashboardKPIs points={filteredPoints} />}
        />
        {/* 4. Manejo de errores (Rutas no encontradas) */}
        <Route path="*" element={<div>Página no encontrada - 404</div>} />
        <Route path="*" element={<MapPage />} />
      </Routes>
    </>
  );
}

export default App;