// GraficoConsumo.js
import './GraficoConsumo.css';
import { 
  BarChart, 
  CartesianGrid, 
  ResponsiveContainer, 
  Tooltip, 
  XAxis, 
  YAxis,
  Bar 
} from 'recharts';
import { consumoPorMaterial } from '../utils/calculos';

function GraficoConsumo({ datos }) {
  const datosDelGrafico = consumoPorMaterial (datos);
  return (
    <section className="GraficoConsumo">
      <h2>Consumo por material</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data = {datosDelGrafico} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" />
          <YAxis type='category' dataKey="material" width={110} />
          <Tooltip />
          <Bar dataKey="total" fill="#f59e0b" />
        </BarChart>
      </ResponsiveContainer>
    </section>
  );
}
export default GraficoConsumo;

