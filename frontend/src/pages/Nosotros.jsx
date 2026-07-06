export default function Nosotros() {
  return (
    <div style={estilos.contenedor}>
      <h2 style={estilos.titulo}>Sobre Nosotros</h2>
      
      <div style={estilos.seccion}>
        <h3>📖 Nuestra Historia</h3>
        <p>Ka Maluhia nació del amor por el arte y la calma que transmiten las velas. Empezamos como un pequeño emprendimiento familiar, creando piezas únicas hechas a mano, con materiales naturales y mucho cariño. Cada vela cuenta una historia y busca brindar calidez, paz y bienestar a tu hogar.</p>
      </div>

      <div style={estilos.fila}>
        <div style={estilos.tarjeta}>
          <h3>🎯 Misión</h3>
          <p>Elaborar velas artesanales de alta calidad, diseñadas para crear ambientes especiales, ofreciendo productos únicos, sostenibles y llenos de significado para cada cliente, impulsando el emprendimiento local.</p>
        </div>

        <div style={estilos.tarjeta}>
          <h3>👁️ Visión</h3>
          <p>Ser reconocidos como el emprendimiento líder en creación de velas artesanales en la región, expandiendo nuestra marca manteniendo siempre la calidad artesanal, la calidez en el trato y el amor por lo que hacemos.</p>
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
    fontSize: '2.2rem',
    marginBottom: '3rem'
  },
  seccion: {
    marginBottom: '2.5rem',
    padding: '1.5rem',
    backgroundColor: '#FFF8F0',
    borderRadius: '10px'
  },
  fila: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '2rem'
  },
  tarjeta: {
    padding: '1.5rem',
    backgroundColor: '#FFF8F0',
    borderRadius: '10px',
    border: '1px solid #E2C099'
  }
}