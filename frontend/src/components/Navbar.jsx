import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={estilos.navbar}>
       <div style={estilos.logo}>
        <img 
           src="/imagenes/logo/logo-maluhia.png" 
            alt="Logo Ka Maluhia" 
            style={{height:'70px', marginRight:'15px'}} 
        />
       <div> 
          <h1 style={{margin:0, fontSize:'2rem', color:'#5A3E2B'}}>Ka Maluhia</h1> 
           <p style={{margin:0, fontSize:'0.9rem', color:'#8B6A4F'}}>Un detalle que ilumina historias</p>
        </div>
        </div>
      <div style={estilos.links}>
        <Link to="/" style={estilos.link}>Inicio</Link>
        <Link to="/nosotros" style={estilos.link}>Nosotros</Link>
        <Link to="/catalogo" style={estilos.link}>Catálogo</Link>
        <Link to="/contacto" style={estilos.link}>Contacto</Link>
        <Link to="/admin" style={{...estilos.link, backgroundColor:'#8B4513', color:'white', padding:'8px 12px', borderRadius:'5px'}}>Administración</Link>
      </div>
    </nav>
  )
}

const estilos = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundColor: '#FFF8F0',
    borderBottom: '2px solid #E2C099'
  },
  logo: {
    color: '#5A3E2B'
  },
  links: {
    display: 'flex',
    gap: '1.5rem'
  },
  link: {
    textDecoration: 'none',
    color: '#5A3E2B',
    fontWeight: 'bold'
  }
}