import React, { useState, useMemo, useEffect } from 'react';
import { fetchRecyclingPoints } from './services/fetchPoints';
import Navbar from './components/Navbar';
import { Routes, Route, Navigate } from 'react-router-dom';
import MapPage from './views/MapPage';
import DashboardKPIs from './views/DashboardKPIs';

function App() {
  const [points, setPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilters, setActiveFilters] = useState({
    idPoint: '',

    namePoint: '',
    minCapacity: '',
    maxCapacity: '',
    comuna: '',
    selectedMaterials: [],
    highlightNearest: false
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchRecyclingPoints();
        setPoints(data);
      } catch (err) {
        setError("No se pudo cargar la red de reciclaje. Inténtalo más tarde.");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const filteredPoints = useMemo(() => {
    return points.filter(p => {
      const props = p.properties;
      const matchComuna = !activeFilters.comuna || props.communeInfo?.communeName === activeFilters.comuna;
      const matchMaterials = activeFilters.selectedMaterials.length === 0 ||
        activeFilters.selectedMaterials.some(m => (props.materials || []).includes(m));
      return matchComuna && matchMaterials;
    });
  }, [points, activeFilters]);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <p>Cargando Red de Reciclaje...</p>
      </div>
    );
  }

  if (error) return <div className="error-screen">{error}</div>;

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/mappage" element={
          <MapPage
            points={points}
            filteredPoints={filteredPoints}
            activeFilters={activeFilters}
            setActiveFilters={setActiveFilters}
          />
        } />
        <Route path="/dashboard" element={<DashboardKPIs points={filteredPoints} />} />
        <Route path="/" element={<Navigate to="/mappage" />} />
        <Route path="*" element={
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <h1>404</h1>
            <p>Lo sentimos, la página que buscas no existe.</p>
            <button onClick={() => window.location.href = '/mappage'}>Volver al Mapa</button>
          </div>
        } />
      </Routes>
    </>
  );
}

export default App;