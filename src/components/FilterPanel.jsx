import React, { useState, useEffect } from 'react';
import '../styles/main.css'

const initialState = {
    idPoint: '',
    typePoint: '',
    namePoint: '',
    minCapacity: '',
    maxCapacity: '',
    selectedMaterials: [],
    highlightNearest: false,
    comuna: '',
};

const FilterPanel = ({ onApply, activeFilters, comunas }) => {
    const materialOptions = ["PLASTICO", "VIDRIO", "PAPEL", "CARTON", "METAL", "PILAS"];
    const [fields, setFields] = useState({
        ...initialState,
        comuna: activeFilters.comuna || ''
    });

    const handleChange = (e) => setFields({ ...fields, [e.target.name]: e.target.value });

    // Lógica para los Checkboxes
    const handleCheckChange = (material) => {
        const isSelected = fields.selectedMaterials.includes(material);
        const updated = isSelected
            ? fields.selectedMaterials.filter(m => m !== material)
            : [...fields.selectedMaterials, material];

        setFields({ ...fields, selectedMaterials: updated });
    };

    useEffect(() => {
        setFields(prev => ({ ...prev, highlightNearest: activeFilters.highlightNearest }));
    }, [activeFilters.highlightNearest]);

    const handleClear = () => {
        setFields(initialState);
        onApply(initialState);
    };

    return (
        <div className="filter-panel" style={{ padding: '10px', background: '#fff', borderBottom: '1px solid #ccc', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div className="filters-search-group">
                {/* SELECT DE COMUNAS DENTRO DEL PANEL */}
                <select
                    name="comuna"
                    value={fields.comuna}
                    onChange={handleChange}
                    className="filters-search-group__input"
                >
                    <option value="">Todas las comunas</option>
                    {comunas.map(c => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
                <input
                    className="filters-search-group__input"
                    name="idPoint"
                    placeholder="ID Punto"
                    value={fields.idPoint}
                    onChange={handleChange}
                />
                <input
                    className="filters-search-group__input"
                    name="typePoint"
                    placeholder="Tipo"
                    value={fields.typePoint}
                    onChange={handleChange}
                />
                <input
                    className="filters-search-group__input"
                    name="namePoint"
                    placeholder="Nombre"
                    value={fields.namePoint}
                    onChange={handleChange}
                />

                <div className="filters-search-group__row">
                    <input
                        className="filters-search-group__input filters-search-group__input--short"
                        name="minCapacity"
                        type="number"
                        placeholder="Min Cap"
                        value={fields.minCapacity}
                        onChange={handleChange}
                    />
                    <input
                        className="filters-search-group__input filters-search-group__input--short"
                        name="maxCapacity"
                        type="number"
                        placeholder="Max Cap"
                        value={fields.maxCapacity}
                        onChange={handleChange}
                    />
                </div>
            </div>

            {/* Listado de Checkboxes de Materiales */}
            <div className="filters-check-group">
                <span className="filters-check-group__title">Materiales a filtrar:</span>
                <div className="filters-check-group__container">
                    {materialOptions.map((mat) => (
                        <label key={mat} className="filters-check-group__label">
                            <input
                                type="checkbox"
                                className="filters-check-group__input"
                                checked={fields.selectedMaterials.includes(mat)}
                                onChange={() => handleCheckChange(mat)}
                            />
                            <span className="filters-check-group__text">{mat}</span>
                        </label>
                    ))}
                </div>
                <div className='filter-actions__btn'>
                    <button onClick={() => onApply(fields)} className='filter-actions__btn filter-actions__btn--submit'>
                        Aplicar Filtros
                    </button>
                    <button onClick={handleClear} className='filter-actions__btn filter-actions__btn--reset'>
                        Resetear Todo
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FilterPanel;