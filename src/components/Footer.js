import React from 'react';

// Componente: Pie de página
function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2025 fiTtrack - Tu salud es nuestra meta.</p>
      <p style={styles.small}>Desarrollado por Fernando Devia</p>
    </footer>
  );
}

const styles = {
  footer: {
    textAlign: 'center',
    padding: '20px',
    backgroundColor: '#f4f4f4',
    borderTop: '1px solid #ddd',
    marginTop: 'auto' // Esto ayuda a que se quede abajo
  },
  small: { fontSize: '12px', color: '#666' }
};

export default Footer;