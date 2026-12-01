// TablaMovimientos.js
import './TablaMovimientos.css';
import { formatearFechaTabla } from '../utils/calculos';


function TablaMovimientos({ datos }) {
  const ordenados = [...datos].sort((a, b) => b.fecha.localeCompare(a.fecha));

  return (
    <section className="TablaMovimientos">
      <h2>Movimientos</h2>
      <div className='Tabla-scroll'>
        <table>
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Código</th>
              <th>Material</th>
              <th>Tipo</th>
              <th>Cantidad</th>
              <th>U.M.</th>
            </tr>
          </thead>
          <tbody>
            {ordenados.map((m, indice) => (
              <tr key={indice}>
                <td>{formatearFechaTabla(m.fecha)}</td>
                <td>{m.codigo}</td>
                <td>{m.material}</td>
                <td>
                  <span className={m.tipo === 'entrada' ? 'Tipo-entrada' : 'Tipo-salida'}>
                    {m.tipo}
                  </span>
                </td>
                <td>{m.cantidad.toLocaleString()}</td> 
                <td>{m.unidad}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
export default TablaMovimientos;