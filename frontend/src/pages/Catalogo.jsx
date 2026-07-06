import { useState, useEffect } from 'react';
import api from '../services/api';

export default function Catalogo() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const respuesta = await api.get('/productos');
        setProductos(respuesta.data);
      } catch (error) {
        console.error("Error cargando productos:", error);
      }
    };
    cargarProductos();
  }, []);

  const solicitarInfo = (producto) => {
    const mensaje = `Hola, me interesa este producto: ${producto.nombre} - Precio: $${producto.precio}. ¿Me puedes dar más información?`;
    const url = `https://wa.me/573115621404?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  };

  return (
    <div style={estilos.contenedor}>
      <h2 style={estilos.titulo}>Nuestras Velas Artesanales</h2>
      
      <div style={estilos.grid}>
        {productos.length === 0 ? (
          <p style={{textAlign:'center', width:'100%', color:'#888'}}>Aún no hay productos registrados.</p>
        ) : (
          productos.map(prod => (
            <div key={prod._id} style={estilos.tarjeta}>
              <img 
                src={prod.imagen || 'https://via.placeholder.com/300x200/FFF8F0/5A3E2B?text=Vela+Artesanal'} 
                alt={prod.nombre} 
                style={estilos.img} 
              />
              <h3>{prod.nombre}</h3>
              <p style={estilos.precio}>$ {prod.precio.toLocaleString('es-CO')}</p>
              <p style={estilos.desc}>{prod.descripcion}</p>
              <button onClick={() => solicitarInfo(prod)} style={estilos.boton}>📩 Solicitar Información</button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

const estilos = {
  contenedor: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: ' '
  },
  titulo: {
titulo: {
   textAlign: 'center',
   color: '#5A3E2B',
   fontSize: '2.2rem',
   marginBottom: '3rem',
   marginTop: '3rem' 
},
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '2rem'
  },
  tarjeta: {
    border: '1px solid #E2C099',
    borderRadius: '12px', padding: '1rem',
    textAlign: 'center',
    backgroundColor: '#FFF',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
  },
  img: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '1rem'
  },
  precio: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#D27D2D'
  },
  desc: {
    color: '#666',
    fontSize: '0.9rem',
    margin: '1rem 0',
    minHeight: '40px'
  },
  boton: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#25D366',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold'
  }
}