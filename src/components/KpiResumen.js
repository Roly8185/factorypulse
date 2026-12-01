// KpiResumen.js
import './KpiResumen.css';
import {
    stockMateriaPrima,
    produccionTotal,
    produccionUltimoDia,
    cantidadMateriales,
    
} from '../utils/calculos';

function KpiResumen({ datos }) {
    
    const ultimoDia = produccionUltimoDia(datos);

    return (
        <section className='KpiResumen'>
            <div className='Kpi-tarjeta'>
                <span className='Kpi-titulo'>Stock de materia prima</span>
                <span className='Kpi-valor'>{stockMateriaPrima(datos).toLocaleString()} kg</span>
            </div>

            <div className='Kpi-tarjeta'>
                <span className='Kpi-titulo'>Produccion total</span>
                <span className='Kpi-valor'>{produccionTotal(datos).toLocaleString()} u.</span>
            </div>

            <div className='Kpi-tarjeta'>
                <span className='Kpi-titulo'>Producción último día ({ultimoDia.fecha})</span>
                <span className='Kpi-valor'>{ultimoDia.total.toLocaleString()} u.</span>
            </div>

            <div className='Kpi-tarjeta'>
                <span className='Kpi-titulo'>Materiales registrados</span>
                <span className='Kpi-valor'>{cantidadMateriales(datos)}</span>
            </div>

        </section>
    );
}
export default KpiResumen;