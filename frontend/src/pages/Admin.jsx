import { useState, useEffect } from 'react';
import api from '../services/api';

export default function Admin() {
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({ nombre: '', descripcion: '', precio: '', imagen: '' });
  const [editandoId, setEditandoId] = useState(null);

  const cargar = async () => {
    const res = await api.get('/productos');
    setProductos(res.data);
  };

  useEffect(() => { cargar() }, []);

  const cambio = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

const enviar = async (e) => {
  e.preventDefault();
  try {
    // 🛠️ SOLUCIÓN: Convertimos el precio a NÚMERO antes de enviar
    const datosAEnviar = {
      ...form,
      precio: Number(form.precio) // 
    };

    if(editandoId) {
      await api.put(`/productos/${editandoId}`, datosAEnviar);
      setEditandoId(null);
    } else {
      await api.post('/productos', datosAEnviar);
    }
      setForm({ nombre: '', descripcion: '', precio: '', imagen: '' });
      cargar();
      alert('✅ Operación realizada con éxito');
    } catch (error) {
      alert('❌ Error al procesar');
    }
  };

  const editar = (prod) => {
    setEditandoId(prod._id);
    setForm(prod);
    window.scrollTo(0,0);
  };

  const eliminar = async (id) => {
    if(window.confirm('¿Seguro que quieres eliminar este producto?')) {
      await api.delete(`/productos/${id}`);
      cargar();
    }
  };

  return (
    <div style={estilos.contenedor}>
      <h2 style={estilos.titulo}>⚙️ Panel de Administración</h2>

      <div style={estilos.formulario}>
        <h3>{editandoId ? '✏️ Editar Producto' : '➕ Agregar Nuevo Producto'}</h3>
        <form onSubmit={enviar}>
          <input type="text" name="nombre" placeholder="Nombre del producto" value={form.nombre} onChange={cambio} style={estilos.input} required />
          <textarea name="descripcion" placeholder="Descripción corta" value={form.descripcion} onChange={cambio} style={{...estilos.input, minHeight:'80px'}} required />
          <input type="number" name="precio" placeholder="Precio $" value={form.precio} onChange={cambio} style={estilos.input} required />
          <input type="text" name="imagen" placeholder="Enlace URL de la imagen" value={form.imagen} onChange={cambio} style={estilos.input} required />
          
          <div style={{display:'flex', gap:'10px'}}>
            <button type="submit" style={estilos.btnGuardar}>{editandoId ? 'Actualizar' : 'Guardar'}</button>
            {editandoId && <button type="button" onClick={() => {setEditandoId(null); setForm({nombre:'',descripcion:'',precio:'',imagen:''})}} style={estilos.btnCancelar}>Cancelar</button>}
          </div>
        </form>
      </div>

      <div style={estilos.lista}>
        <h3>📋 Productos Registrados</h3>
        {productos.length === 0 ? <p>No hay productos.</p> :
        <table style={estilos.tabla}>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map(prod => (
              <tr key={prod._id}>
                <td>{prod.nombre}</td>
                <td>$ {prod.precio.toLocaleString('es-CO')}</td>
                <td>
                  <button onClick={() => editar(prod)} style={estilos.btnEditar}>Editar</button>
                  <button onClick={() => eliminar(prod._id)} style={estilos.btnEliminar}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        }
      </div>
    </div>
  )
}

const estilos = {
  contenedor: {
    maxWidth: '1000px,',
    margin: '0 auto',
    padding: '2rem'
  },
  titulo: {
    textAlign: 'center',
    color: '#5A3E2B',
    marginBottom: '2rem'
  },
  formulario: {
    backgroundColor: '#FFF',
    padding: '1.5rem',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '2rem'
  },
  input: {
    width: '100%',
    padding: '10px',
    margin: '8px 0',
    border: '1px solid #ddd',
    borderRadius: '6px'
  },
  btnGuardar: {
    padding: '10px 20px',
    backgroundColor: '#2ECC71',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  btnCancelar: {
    padding: '10px 20px',
    backgroundColor: '#95A5A6',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  lista: {
    backgroundColor: '#FFF',
    padding: '1.5rem',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  },
  tabla: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '1rem'
  },
  th: {
    backgroundColor: '#FFF8F0',
    padding: '10px',
    textAlign: 'left',
    borderBottom: '2px solid #E2C099'
  },
  td: {
    padding: '10px',
    borderBottom: '1px solid #eee'
  },
  btnEditar: {
    padding: '5px 12px',
    backgroundColor: '#F39C12',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    marginRight: '5px',
    cursor: 'pointer'
  },
  btnEliminar: {
    padding: '5px 12px',
    backgroundColor: '#E74C3C',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  }
}