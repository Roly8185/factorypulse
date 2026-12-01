// TablaInventario.js
import './TablaInventario.css';
import { inventarioPorMaterial, esStockBajo } from '../utils/calculos';

function TablaInventario({ datos }) {
  const inventario = inventarioPorMaterial(datos);
  
  return (
  <section className="TablaInventario">
    <h2>Inventario actual</h2>
    <div className='Tabla.scroll'>
      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>Material</th>
            <th>Categoría</th>
            <th>Stock</th>
            <th>U.M.</th>
          </tr>
        </thead>
        <tbody>
          {inventario.map((item) => {
            const bajo = esStockBajo(item.codigo, item.stock);
            return (
              <tr key={item.codigo} className={bajo ?'Fila-bajo' : ''}>
                <td>{item.codigo}</td>
                <td>{item.material}</td>
                <td>{item.categoria}</td>
                <td>{item.stock.toLocaleString()}</td>
                <td>{item.unidad}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </section>
 );
}
export default TablaInventario;