export default function Footer() {
  return (
    <footer style={estilos.footer}>
      <p>🕯️ Ka Maluhia - Velas Artesanales © 2026</p>
      <p>Proyecto de etapa productiva - ADSO SENA</p>
    </footer>
  )
}

const estilos = {
  footer: {
    marginTop: '3rem',
    padding: '1.5rem',
    textAlign: 'center',
    backgroundColor: '#FFF8F0',
    color: '#5A3E2B',
    borderTop: '2px solid #E2C099'
  }
}