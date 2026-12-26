// CargaManual.js
import { useState, useMemo, useRef } from 'react';
import './CargaManual.css';
import { inventarioPorMaterial, listaMateriales } from '../utils/calculos';

const FORMULARIO_INICIAL = { codigo: '', tipo: 'entrada', cantidad: '', fecha: '' };
  
function validarMovimiento({ codigo, tipo, cantidad, fecha }, datos) {
  if (!codigo) return 'Selecciona un material.';
  if (!cantidad || Number(cantidad) <= 0) return 'La cantidad debe ser mayor que 0.';
  if (!fecha) return 'Selecciona una fecha.';

  if (tipo === 'salida') {
    const item = inventarioPorMaterial(datos).find((i) => i.codigo === codigo);
    const disponible = item ? item.stock : 0;
    if (Number(cantidad) > disponible) {
      return `Stock insuficiente. Disponible: ${disponible.toLocaleString()} ${item ? item.unidad : ''}.`;
    }
  }

  return '';
}

function CargaManual({ datos, onAgregar }) {
  const materiales = useMemo(() => listaMateriales(datos), [datos]);

  const [formulario, setFormulario] = useState(FORMULARIO_INICIAL);
  const [error, setError] = useState('');
  const cantidadRef = useRef(null);

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({ ...prev, [name]: value }));
  };

  const manejarEnvio = (e) => {
    e.preventDefault();

    // 1. Validar
    const mensajeError = validarMovimiento(formulario, datos);
    if (mensajeError) {
      setError(mensajeError);
      return;
    }

    // 2. Buscar la ficha del material
    const ficha = materiales.find((m) => m.codigo === formulario.codigo);

    // 3. Construir el registro
    const nuevo = {
      ...ficha,
      fecha: formulario.fecha,
      tipo: formulario.tipo,
      cantidad: Number(formulario.cantidad)
    };
    // 4. Enviarlo a App.js
    onAgregar(nuevo);

    // 5. Limpiar
    setFormulario((prev) => ({ ...prev, cantidad: '' }));
    setError('');
    cantidadRef.current.focus();
  };

  return (
    <section className="CargaManual">
      <h2>Registrar movimiento</h2>
      <form onSubmit={manejarEnvio}>
        <label>
          Material
          <select name="codigo" value={formulario.codigo} onChange={manejarCambio}>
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
          <select name="tipo" value={formulario.tipo} onChange={manejarCambio}>
            <option value="entrada">Entrada</option>
            <option value="salida">Salida</option>
          </select>
        </label>

        <label>
          Cantidad
          <input
            ref={cantidadRef}
            type="number"
            min="1"
            name="cantidad"
            value={formulario.cantidad}
            onChange={manejarCambio}
          />
        </label>

        <label>
          Fecha
          <input
            type="date"
            name="fecha"
            value={formulario.fecha}
            onChange={manejarCambio}
          />
        </label>

        {error && <p className="Carga-error">{error}</p>}

        <button type="submit">Registrar</button>
      </form>
    </section>
  );
}
export default CargaManual;