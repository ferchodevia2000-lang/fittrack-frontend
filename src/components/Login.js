import React from 'react';

function Login() {
  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <h2 style={{ textAlign: 'center', color: '#333' }}>Iniciar Sesión</h2>
        <form>
          <div style={{ marginBottom: '15px' }}>
            <label>Correo Electrónico:</label><br/>
            <input type="email" placeholder="usuario@sena.edu.co" style={styles.input} />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label>Contraseña:</label><br/>
            <input type="password" placeholder="******" style={styles.input} />
          </div>
          <button type="button" style={styles.button}>Ingresar</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', marginTop: '50px' },
  formBox: {
    width: '350px',
    padding: '30px',
    border: '1px solid #ccc',
    borderRadius: '10px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    backgroundColor: 'white'
  },
  input: { width: '100%', padding: '10px', marginTop: '5px', borderRadius: '5px', border: '1px solid #ccc' },
  button: {
    width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px'
  }
};

export default Login;