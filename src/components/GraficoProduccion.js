// GraficoProduccion.js
import './GraficoProduccion.css';
import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
} from 'recharts';
import { produccionPorDia, formatearFechaCorta } from '../utils/calculos';

function GraficoProduccion({ datos }) {
  const datosDelGrafico = produccionPorDia(datos);

  return (
    <section className="GraficoProduccion">
      <h2>Producción por día</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={datosDelGrafico}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="fecha" tickFormatter={formatearFechaCorta}/>
          <YAxis minTickGap={10}/>
          <Tooltip />
          <Bar dataKey="total" fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>
    </section>
  );
}
export default GraficoProduccion;