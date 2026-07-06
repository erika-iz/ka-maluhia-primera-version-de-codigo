import { useState } from 'react';
import api from '../services/api';

export default function Contacto() {
  const [formulario, setFormulario] = useState({ nombre: '', correo: '', celular: '' });
  const [mensaje, setMensaje] = useState('');

  const cambiarDatos = (e) => {
    setFormulario({...formulario, [e.target.name]: e.target.value});
  };

  const enviarFormulario = async (e) => {
    e.preventDefault();
    try {
      await api.post('/clientes', formulario);
      setMensaje('✅ ¡Gracias! Tus datos se enviaron correctamente.');
      setFormulario({ nombre: '', correo: '', celular: '' });
    } catch (error) {
      setMensaje('❌ Hubo un error al enviar. Intenta nuevamente.');
    }
  };

  return (
    <div style={estilos.contenedor}>
      <h2 style={estilos.titulo}>Contáctanos</h2>

      <div style={estilos.fila}>
        <div style={estilos.redes}>
          <h3>También puedes encontrarnos</h3>
          <div style={estilos.botonRed} onClick={() => window.open('https://wa.me/573115621404', '_blank')}>
            🟢 WhatsApp: 3115621404
          </div>
          <div style={estilos.botonRed} onClick={() => window.open('https://www.instagram.com/ka_maluhia.24?igsh=MXF6N3NvOGN3dDV4eA==', '_blank')}>
            📷 Instagram: @KaMaluhia
          </div>
          <div style={estilos.botonRed} onClick={() => window.open('https://www.tiktok.com/@kamaluhia.24?_r=1&_t=ZS-974ixYrU2Td', '_blank')}>
            👍 tiktok: Ka Maluhia Velas
          </div>
        </div>

        <div style={estilos.formulario}>
          <h3>Escríbenos</h3>
          {mensaje && <p style={{color: mensaje.includes('✅') ? 'green' : 'red', textAlign:'center'}}>{mensaje}</p>}
          <form onSubmit={enviarFormulario}>
            <input 
              type="text" 
              name="nombre" 
              placeholder="Tu nombre completo" 
              value={formulario.nombre} 
              onChange={cambiarDatos} 
              style={estilos.input} 
              required 
            />
            <input 
              type="email" 
              name="correo" 
              placeholder="Tu correo electrónico" 
              value={formulario.correo} 
              onChange={cambiarDatos} 
              style={estilos.input} 
              required 
            />
            <input 
              type="tel" 
              name="celular" 
              placeholder="Tu número de celular" 
              value={formulario.celular} 
              onChange={cambiarDatos} 
              style={estilos.input} 
              required 
            />
            <button type="submit" style={estilos.enviar}>Enviar Datos</button>
          </form>
        </div>
      </div>
    </div>
  )
}

const estilos = {
  contenedor: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '2rem'
  },
  titulo: {
    textAlign: 'center',
    color: '#5A3E2B',
    marginBottom: '3rem'
  },
  fila: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '3rem'
  },
  redes: {
    padding: '1.5rem',
    backgroundColor: '#FFF8F0',
    borderRadius: '10px'
  },
  botonRed: {
    padding: '12px',
    margin: '10px 0',
    backgroundColor: 'white',
    border: '1px solid #E2C099',
    borderRadius: '8px',
    cursor: 'pointer',
    textAlign: 'center'
  },
  formulario: {
    padding: '1.5rem',
    backgroundColor: '#FFF8F0',
    borderRadius: '10px'
  },
  input: {
    width: '100%',
    padding: '12px',
    margin: '8px 0',
    border: '1px solid #ddd',
    borderRadius: '6px'
  },
  enviar: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#5A3E2B',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    marginTop: '10px',
    fontWeight: 'bold'
  }
}