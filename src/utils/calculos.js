// Funciones de cálculo: stock actual, totales para KPIs, agrupación para gráficos
const esMateriaPrima = (registro) => registro.categoria === 'materia prima';
const esProductoTerminado = (registro) => registro.categoria === 'producto terminado';
const esProduccion = (registro) => registro.categoria === 'producto terminado' && registro.tipo === 'entrada';

export function stockMateriaPrima(datos) {
    return datos
        .filter(esMateriaPrima)
        .reduce((total, r) => (r.tipo === 'entrada' ? total + r.cantidad : total - r.cantidad), 0);
}

export function produccionTotal(datos) {
    return datos
        .filter(esProduccion)
        .reduce((total, r) => total + r.cantidad, 0);
}

export function produccionUltimoDia(datos) {
    const registros = datos.filter(esProduccion);
    if (registros.length === 0) return { fecha: null, total: 0};

    const ultimaFecha = registros
        .map((r) => r.fecha)
        .reduce((a, b) => (a > b ? a : b));

    const total = registros
        .filter((r) => r.fecha === ultimaFecha)
        .reduce((suma, r) => suma + r.cantidad, 0);

    return { fecha: ultimaFecha, total };
}

export function cantidadMateriales(datos) {
    return new Set(datos.map((r) =>r.codigo)).size;
}

export function produccionPorDia(datos) {
    const registros = datos.filter(esProduccion);
    const acumulado = {};

    registros.forEach((r) => {
        acumulado[r.fecha] = (acumulado[r.fecha] || 0) + r.cantidad;
    });

    return Object.entries(acumulado)
        .map(([fecha,total]) => ({ fecha, total }))
        .sort((a, b) => a.fecha.localeCompare(b.fecha));
    
}

export function formatearFechaCorta(fecha) {
    const [anio, mes, dia] =fecha.split('-');
    return `${dia}/${mes}`;
}

export function consumoPorMaterial(datos) {
    const registros = datos.filter((r) => esMateriaPrima(r) && r.tipo === 'salida');
    const acumulado ={};

    registros.forEach((r) => {
        acumulado[r.material] = (acumulado[r.material] || 0) + r.cantidad;
    });

    return Object.entries(acumulado)
        .map(([material,total]) => ({material, total}))
        .sort((a, b) => b.total - a.total);

}

export function inventarioPorMaterial(datos) {
    const acumulado ={};

    datos.forEach((r) => {
        if (!acumulado[r.codigo]) {
            acumulado[r.codigo] = {
                codigo: r.codigo,
                material: r.material,
                categoria: r.categoria,
                unidad: r.unidad,
                stock: 0,
            };
        }
    
        acumulado[r.codigo].stock += r.tipo === 'entrada' ? r.cantidad : -r.cantidad;
        
    });
    return Object.values(acumulado)
        .sort((a, b) => a.codigo.localeCompare(b.codigo));

}

export function formatearFechaTabla(fecha) {
    const [anio, mes, dia] = fecha.split('-');
    return `${dia}/${mes}/${anio.slice(2)}`;
}

export function listaMateriales(datos) {
    const vistos = {};
    datos.forEach((r) => {
        if (!vistos[r.codigo]) {
            vistos[r.codigo] = {
                codigo: r.codigo,
                material: r.material,
                categoria: r.categoria,
                unidad: r.unidad,
            };
        }
    });
    return Object.values(vistos).sort((a, b) => a.codigo.localeCompare(b.codigo));
}

export const STOCK_MINIMO = {
    'MP-001': 500,
    'MP-002': 100,
    'MP-003': 50,
    'PT-001': 300,
    'PT-002': 300,
};

export function esStockBajo (codigo, stock) {
    const minimo = STOCK_MINIMO[codigo];
    return minimo !== undefined && stock < minimo;
}