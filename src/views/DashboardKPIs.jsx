import React, { useMemo } from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import {
    Chart as ChartJS, CategoryScale, LinearScale, BarElement,
    Title, Tooltip, Legend, ArcElement
} from 'chart.js';
import '../styles/dashboardKPIs.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

const generateBarData = (dataObject, label, color = '#00a859') => ({
    labels: Object.keys(dataObject),
    datasets: [{
        label: label,
        data: Object.values(dataObject),
        backgroundColor: color,
        borderRadius: 5,
    }],
});

const generatePieData = (dataObject) => ({
    labels: Object.keys(dataObject),
    datasets: [{
        data: Object.values(dataObject),
        backgroundColor: ['#00a859', '#36a2eb', '#ffce56', '#ff6384', '#9966ff', '#4bc0c0'],
    }],
});

const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom' } },
};

const DashboardKPIs = ({ points }) => {
    const stats = useMemo(() => {
        const data = {
            byComuna: {},
            byCompany: {},
            byType: {},
            byMaterial: { PLASTICO: 0, PAPEL: 0, CARTON: 0, VIDRIO: 0, METAL: 0 },
            maxCapCompany: {},
            maxCapComuna: {},
            totalCapacity: 0
        };

        points.forEach(p => {
            const { companyPoint, typePoint, capacity, materials, communeInfo } = p.properties;

            const comuna = communeInfo?.communeName || 'N/A';
            const company = companyPoint || 'Sin Empresa';
            const type = typePoint || 'N/A';
            const cap = Number(capacity) || 0;

            data.totalCapacity += cap;

            // 1. Cantidad de puntos por empresa
            data.byCompany[company] = (data.byCompany[company] || 0) + 1;

            // 2. Cantidad de puntos por comuna
            data.byComuna[comuna] = (data.byComuna[comuna] || 0) + 1;

            // 3. Cantidad de puntos por tipo
            data.byType[type] = (data.byType[type] || 0) + 1;

            // 4. Cantidad por Material
            (materials || []).forEach(m => {
                if (data.byMaterial.hasOwnProperty(m)) data.byMaterial[m]++;
            });

            // 5. Capacidad máxima por Company (companyPoint)
            data.maxCapCompany[company] = Math.max(data.maxCapCompany[company] || 0, cap);

            // 6. Capacidad máxima por Comuna
            data.maxCapComuna[comuna] = Math.max(data.maxCapComuna[comuna] || 0, cap);
        });

        return data;
    }, [points]);

    return (
        <div className="dashboard-view">
            <header className="dashboard-view__header">
                <h2 className="dashboard-view__title">Análisis de Red ReSimple</h2>
                <div className="dashboard-view__total-card">
                    <span>Capacidad Total Instalada:</span>
                    <strong>{stats.totalCapacity.toLocaleString()} kg</strong>
                </div>
            </header>

            <div className="dashboard-view__grid">
                {/* KPI 1: Puntos por Comuna */}
                <div className="dashboard-view__chart-card">
                    <h3 className="dashboard-view__chart-subtitle">Puntos por Comuna</h3>
                    <div className="dashboard-view__canvas-wrapper">
                        <Bar data={generateBarData(stats.byComuna, 'Puntos')} options={chartOptions} />
                    </div>
                </div>

                {/* KPI 2: Puntos por Empresa */}
                <div className="dashboard-view__chart-card">
                    <h3 className="dashboard-view__chart-subtitle">Puntos por Empresa</h3>
                    <div className="dashboard-view__canvas-wrapper">
                        <Bar data={generateBarData(stats.byCompany, 'Puntos', '#36a2eb')} options={chartOptions} />
                    </div>
                </div>

                {/* KPI 3: Puntos por Tipo */}
                <div className="dashboard-view__chart-card">
                    <h3 className="dashboard-view__chart-subtitle">Puntos por Tipo</h3>
                    <div className="dashboard-view__canvas-wrapper">
                        <Pie data={generatePieData(stats.byType)} options={chartOptions} />
                    </div>
                </div>

                {/* KPI 4: Puntos por Material */}
                <div className="dashboard-view__chart-card">
                    <h3 className="dashboard-view__chart-subtitle">Distribución de Materiales</h3>
                    <div className="dashboard-view__canvas-wrapper">
                        <Pie data={generatePieData(stats.byMaterial)} options={chartOptions} />
                    </div>
                </div>

                {/* KPI 5: Capacidad Máx por Empresa */}
                <div className="dashboard-view__chart-card">
                    <h3 className="dashboard-view__chart-subtitle">Capacidad Máx por Empresa (kg)</h3>
                    <div className="dashboard-view__canvas-wrapper">
                        <Bar data={generateBarData(stats.maxCapCompany, 'Capacidad Max', '#ffce56')} options={chartOptions} />
                    </div>
                </div>

                {/* KPI 6: Capacidad Máx por Comuna */}
                <div className="dashboard-view__chart-card">
                    <h3 className="dashboard-view__chart-subtitle">Capacidad Máx por Comuna (kg)</h3>
                    <div className="dashboard-view__canvas-wrapper">
                        <Bar data={generateBarData(stats.maxCapComuna, 'Capacidad Max', '#ff6384')} options={chartOptions} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardKPIs;