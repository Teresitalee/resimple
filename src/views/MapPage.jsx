import React, { useState, useEffect, useMemo } from 'react';
import { Map, Marker, NavigationControl } from 'react-map-gl/mapbox';
import Sidebar from '../components/Sidebar';
import FilterPanel from '../components/FilterPanel';
import { fetchRecyclingPoints } from '../services/fetchPoints';
import 'mapbox-gl/dist/mapbox-gl.css';

const MAPBOX_TOKEN = 'pk.eyJ1IjoiZ2ZvdGlub3MiLCJhIjoiY21qY3psaXhrMDE0dDNncTNxaWthNGowZyJ9.4I50H1zXE296kNiq5gtJZA';

const getDistance = (p1, p2) => {
    return Math.sqrt(Math.pow(p1[0] - p2[0], 2) + Math.pow(p1[1] - p2[1], 2));
};

const MapPage = () => {
    const [points, setPoints] = useState([]);
    const [viewState, setViewState] = useState({
        longitude: -70.6483,
        latitude: -33.4569,
        zoom: 10
    });

    const [activeFilters, setActiveFilters] = useState({
        comuna: '',
        idPoint: '',
        typePoint: '',
        namePoint: '',
        minCapacity: '',
        maxCapacity: '',
        selectedMaterials: []
    });

    useEffect(() => {
        fetchRecyclingPoints()
            .then(data => {
                setPoints(data || []);
            })
            .catch(err => {
                alert("Error de conexión, intenta nuevamente");
                console.error(err);
            });
    }, []);

    const [highlightNearest, setHighlightNearest] = useState(false);

    const filteredPoints = useMemo(() => {
        if (!Array.isArray(points)) return [];

        return points.filter(feature => {
            const p = feature.properties;
            const coords = feature.geometry.coordinates;

            // Validación crucial para evitar error (NaN, NaN)
            if (!coords || isNaN(coords[0]) || isNaN(coords[1])) return false;

            // NUEVO: Filtro de Materiales Múltiples
            // Verificamos que cada material seleccionado esté presente en el array p.materials del punto
            const matchMaterials = (activeFilters.selectedMaterials || []).length === 0 ||
                activeFilters.selectedMaterials.every(mat => (p.materials || []).includes(mat));

            // Filtro de Materiales (Lógica AND: debe tener todos los seleccionados)
            const selected = activeFilters.selectedMaterials || [];
            const pointMats = p.materials || [];

            // Filtro Comuna
            const matchComuna = activeFilters.comuna === '' ||
                p.communeInfo?.communeName === activeFilters.comuna;

            // Filtro Nombre Parcial (Requisito: Búsqueda no exacta)
            const matchName = (p.namePoint || "").toLowerCase()
                .includes(activeFilters.namePoint.toLowerCase());

            // Filtro ID
            const matchId = activeFilters.idPoint === '' ||
                p.idPoint?.toString() === activeFilters.idPoint;

            // Filtro Capacidad
            const cap = p.capacity || 0;
            const min = activeFilters.minCapacity === '' ? 0 : parseInt(activeFilters.minCapacity);
            const max = activeFilters.maxCapacity === '' ? Infinity : parseInt(activeFilters.maxCapacity);

            return matchComuna && matchName && matchId && (cap >= min && cap <= max);
        });
    }, [points, activeFilters]);

    const nearestPointId = useMemo(() => {
        if (!highlightNearest || !activeFilters.comuna || filteredPoints.length === 0) return null;

        // Tomamos el centro de la comuna del primer punto encontrado (según estructura Postman)
        const center = filteredPoints[0].properties.communeInfo.communeCenterPoint;
        if (!center) return null;

        let closest = filteredPoints[0];
        let minDest = getDistance(filteredPoints[0].geometry.coordinates, center);

        filteredPoints.forEach(p => {
            const d = getDistance(p.geometry.coordinates, center);
            if (d < minDest) {
                minDest = d;
                closest = p;
            }
        });
        return closest.properties.idPoint;
    }, [highlightNearest, activeFilters.comuna, filteredPoints]);


    const handleComunaChange = (comuna) => {
        setActiveFilters(prev => ({ ...prev, comuna }));
        // Si se deselecciona la comuna, apagamos el destacado
        if (!comuna) {
            setHighlightNearest(false);
        }

        const feature = points.find(f => f.properties?.communeInfo?.communeName === comuna);
        if (feature) {
            setViewState({
                longitude: feature.geometry.coordinates[0],
                latitude: feature.geometry.coordinates[1],
                zoom: 13,
                transitionDuration: 1000
            });
        }
    };

    // Función para destacar un punto desde el Sidebar
    const handleSelectPoint = (feature) => {
        setViewState({
            longitude: feature.geometry.coordinates[0],
            latitude: feature.geometry.coordinates[1],
            zoom: 16,
            transitionDuration: 1000
        });
    };

    // Extraer nombres de comunas para el Sidebar
    const comunasUnicas = [...new Set(points.map(f => f.properties?.communeInfo?.communeName))].filter(Boolean);

    return (
        <div style={{ display: 'flex', height: '100vh', width: '100vw' }}>
            <Sidebar
                comunas={comunasUnicas}
                onSelectComuna={handleComunaChange}
                visiblePoints={filteredPoints}
                onPointClick={handleSelectPoint}
            />

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <FilterPanel onApply={(f) => setActiveFilters(prev => ({ ...prev, ...f }))} />
                <div style={{ padding: '10px', background: '#f9f9f9', borderBottom: '1px solid #ccc' }}>
                    <label style={{ cursor: 'pointer', fontWeight: 'bold' }}>
                        <input
                            type="radio"
                            checked={highlightNearest}
                            onClick={() => {
                                if (activeFilters.comuna) {
                                    setHighlightNearest(!highlightNearest);
                                }
                            }}
                            disabled={!activeFilters.comuna}
                            readOnly
                        />
                        Ver punto más cercano al centro de {activeFilters.comuna || "la comuna"}
                    </label>
                </div>

                <div style={{ flex: 1, position: 'relative' }}>
                    <Map {...viewState} onMove={evt => setViewState(evt.viewState)} style={{ width: '100%', height: '100%' }} mapStyle="mapbox://styles/mapbox/streets-v11" mapboxAccessToken={MAPBOX_TOKEN}>
                        <NavigationControl position="top-right" />
                        {filteredPoints.map((feature, index) => {
                            const isNearest = feature.properties.idPoint === nearestPointId;
                            return (
                                <Marker key={feature.properties.idPoint || index} longitude={feature.geometry.coordinates[0]} latitude={feature.geometry.coordinates[1]} anchor="bottom">
                                    <div style={{
                                        fontSize: isNearest ? '45px' : '30px',
                                        cursor: 'pointer',
                                        filter: isNearest ? 'drop-shadow(0 0 10px gold)' : 'none',
                                        transform: isNearest ? 'scale(1.2)' : 'none',
                                        transition: 'all 0.3s ease'
                                    }}>
                                        {isNearest ? '⭐' : '♻️'}
                                    </div>
                                </Marker>
                            );
                        })}
                    </Map>
                </div>
            </div>
        </div>
    );
};

export default MapPage;