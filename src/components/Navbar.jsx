import { NavLink } from 'react-router-dom';
import '../styles/main.css'
import logo from '../assets/Logo-ReSimple.svg';

const Navbar = () => {
    return (
        <nav className="navbar">
            {/* 1. Logo a la izquierda */}
            <div className="nav-logo">
                <img src={logo} alt="Logo ReSimple" />
            </div>
            {/* Espaciador para equilibrar el logo de la derecha */}
            <div className="nav-spacer"></div>

            {/* Botones de navegación al centro */}
            <div className="nav-container">
                <NavLink to="/mappage" className={({ isActive }) => isActive ? 'nav-btn active' : 'nav-btn'}>
                    <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    Home Filtros Mapa
                </NavLink>
                <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-btn active' : 'nav-btn'}>
                    <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="3" width="7" height="9"></rect>
                        <rect x="14" y="3" width="7" height="5"></rect>
                        <rect x="14" y="12" width="7" height="9"></rect>
                        <rect x="3" y="16" width="7" height="5"></rect>
                    </svg>
                    Dashboard KPISs
                </NavLink>
            </div>
        </nav>
    );
};

export default Navbar;