import React from 'react';

const Sidebar = ({ comunas, onSelectComuna, visiblePoints, onPointClick }) => {
    return (
        <div className="location-sidebar">
            <h2 className="location-sidebar__main-title">Puntos de ubicación</h2>

            <div className="location-sidebar__filter">
                <label className="location-sidebar__label">Comuna:</label>
                <select
                    className="location-sidebar__select"
                    onChange={(e) => onSelectComuna(e.target.value)}
                >
                    <option value="">Todas las comunas</option>
                    {comunas.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
            </div>

            <hr className="location-sidebar__divider" />

            <h3 className="location-sidebar__subtitle">
                Puntos Encontrados <span>({visiblePoints.length})</span>
            </h3>

            <div className="location-sidebar__list">
                {visiblePoints.map((point, index) => (
                    <div
                        key={point.properties.idPoint || index}
                        className="location-sidebar__card"
                        onClick={() => onPointClick(point)}
                    >
                        <strong className="location-sidebar__card-name">
                            {point.properties.namePoint}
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