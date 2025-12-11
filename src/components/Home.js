import React from 'react';

function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '50px 20px' }}>
      <h1 style={{ color: '#282c34', fontSize: '3rem' }}>¡Bienvenido a fiTtrack! 💪</h1>
      <p style={{ fontSize: '1.2rem', color: '#555' }}>
        La mejor aplicación para registrar tus actividades físicas y controlar tu peso.
      </p>
      
      {/* Caja decorativa simulando un Dashboard */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '40px' }}>
        <div style={styles.card}>🏃‍♂️ Correr</div>
        <div style={styles.card}>🏋️‍♂️ Pesas</div>
        <div style={styles.card}>🚴‍♂️ Ciclismo</div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    border: '1px solid #ddd',
    borderRadius: '10px',
    padding: '30px',
    width: '150px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    backgroundColor: 'white'
  }
};

export default Home;