// CargaExcel.js
import { useState } from 'react';
import * as XLSX from 'xlsx';
import './CargaExcel.css';
import { listaMateriales } from '../utils/calculos';

function CargaExcel({ datos, onCargar }) {
  const [resumen, setResumen] = useState(null);

  const manejarArchivo = async (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;
    setResumen(null);

    const bytes = await archivo.arrayBuffer();
    const libro = XLSX.read(bytes);
    const hoja = libro.Sheets[libro.SheetNames[0]];
    const filas = XLSX.utils.sheet_to_json(hoja);

    const materiales = listaMateriales(datos);
    const validos = [];
    const errores = [];

    filas.forEach((fila, indice) => {
      const numeroFila = indice + 2;
      const ficha = materiales.find((m) => m.codigo === String(fila.codigo).trim());
      const tipo = String(fila.tipo).trim().toLowerCase();
      const cantidad = Number(fila.cantidad);
      const fecha = String(fila.fecha).trim();

      if (!ficha) {
        errores.push({ fila: numeroFila, motivo: 'Código inexistente'});
        return;
      }
      if (tipo !== 'entrada' && tipo !== 'salida') {
        errores.push({ fila: numeroFila, motivo: 'Tipo inválido'});
        return;
      }
      if (!fila.cantidad || isNaN(cantidad)  || cantidad <= 0) {
        errores.push({ fila: numeroFila, motivo: 'Cantidad inválida' });
        return;
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
        errores.push({ fila: numeroFila, motivo: 'Fecha inválida (usa aaaa-mm-dd)' });
        return;
      }

      validos.push({ ...ficha, fecha, tipo, cantidad });
    });

    if (validos.length > 0) onCargar (validos);
    setResumen({ cargadas: validos.length, errores });

   
    e.target.value = '';
  };

  return (
    <section className="CargaExcel">
      <h2>Cargar desde Excel</h2>
      <input
        type="file"
        accept=".xlsx"
        onChange={manejarArchivo}
      />

        {resumen && (
          <div className='Excel-resumen'>
            <p>{resumen.cargadas} filas cargadas, {resumen.errores.length} con errores.</p>
            {resumen.errores.length > 0 && (
              <ul>
                {resumen.errores.map((er, i) => (
                  <li key={i}>Fila {er.fila}: {er.motivo}</li>
                ))}
              </ul>
            )}
            <button className='Excel-cerrar' onClick={() => setResumen(null)}>
              Cerrar
            </button>
          </div>
        )}
            
    </section>
  );
}
export default CargaExcel;
