// CargaManual.js
import { useState } from 'react';
import './CargaManual.css';
import { inventarioPorMaterial, listaMateriales } from '../utils/calculos';

function CargaManual({ datos, onAgregar }) {
  const materiales = listaMateriales(datos);

  const [codigo, setCodigo] = useState('');
  const [tipo, setTipo] = useState('entrada');
  const [cantidad, setCantidad] = useState('');
  const [fecha, setFecha] = useState('');
  const [error ,setError] = useState('');

  const manejarEnvio = (e) => {
    e.preventDefault();
    
    // 1. Validar
    if (!codigo) {
      setError('Selecciona un material.');
      return;
    }
    if (!cantidad || Number(cantidad) <= 0) {
      setError('La cantidad debe ser mayor que 0.');
      return;
    }
    if (!fecha) {
      setError('Selecciona una fecha.');
      return;
    }
    if (tipo === 'salida') {
      const inventario = inventarioPorMaterial(datos);
      const item = inventario.find((i) => i.codigo === codigo);
      const disponible = item ? item.stock : 0;

      if (Number(cantidad) > disponible) {
        setError(`Stock insuficiente. Disponible: ${disponible.toLocaleString()} ${item.unidad}.`);
        return;
      }
    }

    // 2. Buscar la ficha del material
    const ficha = materiales.find((m) => m.codigo === codigo);

    // 3. Construir el registro
    const nuevo = { ...ficha, fecha, tipo, cantidad: Number(cantidad) };

    // 4. Enviarlo a App.js
    onAgregar(nuevo);

    // 5. Limpiar
    setCantidad('');
    setError('');
  };

  

  return (
    <section className="CargaManual">
      <h2>Registrar movimiento</h2>
      <form onSubmit={manejarEnvio}>
        <label>
          Material
          <select value={codigo} onChange={(e) => setCodigo(e.target.value)}>
             <option value="">Seleccionar...</option>
             {materiales.map((m) => (
              <option key={m.codigo} value={m.codigo}>
               {m.codigo} - {m.material}
              </option>
             ))}
          </select>
        </label>

        <label>
          Tipo
            <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
              <option value="entrada">Entrada</option>
              <option value="salida">Salida</option>
            </select>
          </label>

        <label>
          Cantidad
          <input
            type="number"
            min="1"
            value={cantidad}
            onChange={(e) => setCantidad(e.target.value)}
          />
        </label>

        <label>
          Fecha
          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
          />
        </label>

        {error && <p className="Carga-error">{error}</p>}

        <button type="submit">Registrar</button>
      </form>
    
    </section>
  
  );
}
export default CargaManual;