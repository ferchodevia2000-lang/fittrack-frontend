import React from 'react';
// 1. Importamos las herramientas de navegación de React Router
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 2. Importamos nuestros componentes creados
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import Login from './components/Login';

// Componente Principal de la Aplicación
function App() {
  return (
    // Router envuelve toda la aplicación para habilitar la navegación
    <Router>
      <div style={styles.appContainer}>
        
        {/* El Navbar se coloca fuera de Routes para que aparezca siempre */}
        <Navbar />

        {/* Sección de contenido cambiante */}
        <div style={styles.content}>
          <Routes>
            {/* Definimos las rutas (URLs) y qué componente muestran */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<h2 style={{textAlign: 'center', marginTop: '50px'}}>Formulario de Registro (Próximamente)</h2>} />
          </Routes>
        </div>

        {/* El Footer también aparece siempre al final */}
        <Footer />
        
      </div>
    </Router>
  );
}

// Estilos para que el Footer siempre se quede abajo
const styles = {
  appContainer: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh', // Ocupa al menos el 100% de la altura de la pantalla
  },
  content: {
    flex: 1, // Empuja el footer hacia abajo si hay poco contenido
  }
};

export default App;