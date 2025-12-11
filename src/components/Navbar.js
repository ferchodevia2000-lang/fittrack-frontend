import React from 'react';
import { Link } from 'react-router-dom';

// Componente: Barra de Navegación
function Navbar() {
  return (
    <nav style={styles.nav}>
      {/* Logo del proyecto */}
      <h2 style={styles.logo}>fiTtrack 🏃‍♂️</h2>
      
      {/* Enlaces de navegación */}
      <ul style={styles.menu}>
        <li><Link to="/" style={styles.link}>Inicio</Link></li>
        <li><Link to="/login" style={styles.link}>Ingresar</Link></li>
        <li><Link to="/registro" style={styles.link}>Registro</Link></li>
      </ul>
    </nav>
  );
}

// Estilos sencillos (CSS en JS) para que se vea bien
const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 30px',
    backgroundColor: '#282c34', // Color oscuro elegante
    color: 'white',
    boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
  },
  logo: { margin: 0, fontSize: '24px' },
  menu: { 
    listStyle: 'none', 
    display: 'flex', 
    gap: '20px', 
    margin: 0, 
    padding: 0 
  },
  link: { 
    color: 'white', 
    textDecoration: 'none', 
    fontSize: '18px',
    fontWeight: '500' 
  }
};

export default Navbar;