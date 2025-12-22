import React, { useState, useEffect, useMemo } from 'react';
import { Map, Marker, NavigationControl } from 'react-map-gl/mapbox';
import Sidebar from '../components/Sidebar';
import FilterPanel from '../components/FilterPanel';
import 'mapbox-gl/dist/mapbox-gl.css';

const MAPBOX_TOKEN = 'pk.eyJ1IjoiZ2ZvdGlub3MiLCJhIjoiY21qY3psaXhrMDE0dDNncTNxaWthNGowZyJ9.4I50H1zXE296kNiq5gtJZA';

const getDistance = (p1, p2) => {
    return Math.sqrt(Math.pow(p1[0] - p2[0], 2) + Math.pow(p1[1] - p2[1], 2));
};

const MapPage = ({ points, filteredPoints, activeFilters, setActiveFilters, }) => {
    const [viewState, setViewState] = useState({
        longitude: -70.6483,
        latitude: -33.4569,
        zoom: 10
    });

    const nearestPointId = useMemo(() => {
        // Si no hay comuna seleccionada o el botón está apagado, no calcular
        if (!activeFilters.highlightNearest || !activeFilters.comuna || filteredPoints.length === 0) return null;

        // Obtener el centro de la comuna desde la propiedad communeCenterPoint de los datos
        const center = filteredPoints[0].properties.communeInfo?.communeCenterPoint;

        if (!center || center.length < 2) return null;

        let closestId = null;
        let minDest = Infinity;

        filteredPoints.forEach(p => {
            // p.geometry.coordinates son las coordenadas del punto de reciclaje
            const d = getDistance(p.geometry.coordinates, center);
            if (d < minDest) {
                minDest = d;
                closestId = p.properties.idPoint;
            }
        });

        return closestId;
    }, [activeFilters.highlightNearest, activeFilters.comuna, filteredPoints]);

    useEffect(() => {
        if (activeFilters.highlightNearest && nearestPointId) {
            const point = filteredPoints.find(p => p.properties.idPoint === nearestPointId);
            if (point) {
                setViewState({
                    longitude: point.geometry.coordinates[0],
                    latitude: point.geometry.coordinates[1],
                    zoom: 14,
                    transitionDuration: 1500
                });
            }
        }
    }, [nearestPointId, activeFilters.highlightNearest]);

    const handleComunaChange = (comuna) => {
        setActiveFilters(prev => ({
            ...prev,
            comuna,
            highlightNearest: false
        }));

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
                <FilterPanel
                    onApply={(f) => setActiveFilters(prev => ({ ...prev, ...f }))}
                    activeFilters={activeFilters}
                    comunas={comunasUnicas}
                />
                <div style={{ padding: '10px' }}>
                    <label>
                        <input
                            type="radio"
                            checked={Boolean(activeFilters.highlightNearest)}
                            onChange={() => {
                                if (activeFilters.comuna) {
                                    setActiveFilters(prev => ({
                                        ...prev,
                                        highlightNearest: !prev.highlightNearest
                                    }));
                                }
                            }}
                            onClick={() => {
                                if (activeFilters.highlightNearest) {
                                    setActiveFilters(prev => ({ ...prev, highlightNearest: false }));
                                }
                            }}
                            disabled={!activeFilters.comuna}
                        />
                        Punto más cercano en {activeFilters.comuna || "seleccione comuna"}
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