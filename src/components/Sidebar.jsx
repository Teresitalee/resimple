import React, { useEffect, useState } from 'react';

const Sidebar = ({ visiblePoints, onPointClick }) => {
    const [searchTerm, setSearchTerm] = useState("");
    useEffect(() => {
        if (visiblePoints.length === 0) {
            setSearchTerm(""); // Ahora setSearchTerm sí existe
        }
    }, [visiblePoints]);

    return (
        <div className="location-sidebar">
            <h2 className="location-sidebar__main-title">Detalle de puntos de ubicación</h2>
            <hr className="location-sidebar__divider" />
            <h3 className="location-sidebar__subtitle">
                Puntos Encontrados <strong>({visiblePoints.length})</strong>
            </h3>
            <div className="location-sidebar__list">
                {visiblePoints.map((point, index) => (
                    <div
                        key={point.properties.idPoint || index}
                        className="location-sidebar__card"
                        onClick={() => onPointClick(point)}
                    >
                        <strong className="location-sidebar__card-name">
                            ♻️ {point.properties.namePoint}
                        </strong>
                        <div className="location-sidebar__card-info">
                            ID: {point.properties.idPoint} | Cap: {point.properties.capacity}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Sidebar;