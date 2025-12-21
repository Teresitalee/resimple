// App.jsx (Modificado)
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import MapPage from './views/MapPage';
import Dashboard from './views/Dashboard';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Redirección por defecto */}
        <Route path="/" element={<Navigate to="/mappage" />} />

        {/* Rutas */}
        <Route path="/mappage" element={<MapPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </>
  );
}

export default App;