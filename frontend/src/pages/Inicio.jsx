import { Link } from 'react-router-dom';

export default function Inicio() {
  return (
    <div style={estilos.contenedor}>
      <div style={estilos.banner}>
        <h1 style={estilos.titulo}>Ka Maluhia</h1>
        <p style={estilos.frase}>Un detalle que ilumina historias</p>
        <img  
           src="/imagenes/productos/vela-virgen.jpg" 
           alt="Velas artesanales Ka Maluhia" 
           style={estilos.imagen} 
        />
        <Link to="/catalogo" style={estilos.boton}>Ver Productos</Link>
      </div>
    </div>
  )
}

const estilos = {
  contenedor: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem'
  },
  banner: {
    textAlign: 'center'
  },
  titulo: {
    fontSize: '3rem',
    color: '#5A3E2B',
    marginBottom: '0.5rem'
  },
  frase: {
    fontSize: '1.3rem',
    color: '#8B6A4F',
    marginBottom: '2rem'
  },
  imagen: {
  width: '100%',
  maxWidth: '800px',  
  height: 'auto',     
  maxHeight: '400px', 
  objectFit: 'contain',
  borderRadius: '10px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  marginBottom: '2rem',
  backgroundColor: '#FFF8F0' 
  },
  boton: {
    padding: '12px 30px',
    backgroundColor: '#D27D2D',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: 'bold'
  }
}