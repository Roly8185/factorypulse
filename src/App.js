import { useState, useEffect } from 'react';
import datosIniciales from './data';
import Header from "./components/Header";
import KpiResumen from "./components/KpiResumen";
import GraficoProduccion from "./components/GraficoProduccion";
import GraficoConsumo from "./components/GraficoConsumo";
import TablaInventario from "./components/TablaInventario";
import TablaMovimientos from "./components/TablaMovimientos";
import CargaExcel from "./components/CargaExcel";
import CargaManual from "./components/CargaManual";
import './App.css';


function App() {
  const [datos, setDatos] = useState(() => {
    try {
      const guardado = localStorage.getItem('factorypulse-datos');
      return guardado ? JSON.parse(guardado) : datosIniciales;
    } catch {
      return datosIniciales;
    }

  });

  useEffect (() => {
    try {
      localStorage.setItem('factorypulse-datos', JSON.stringify(datos));
    } catch {
      // si el navegador no deja guardar, la app sigue sin persistencia
    }

  }, [datos]);

  const agregarRegistro = (registro) => {
    setDatos((prev) => [...prev, registro]);
  };

  const cargarRegistros = (registros) => {
    setDatos ((prev) => [...prev, ...registros]);
  };

  const restablecerDatos = () => {
    if (window.confirm('¿Restablecer los datos de ejemplo? Se perderán los movimientos cargados')) {
      setDatos(datosIniciales);
    }
  };

  return (
    <div className="App">
      <Header onRestablecer={restablecerDatos} />
      <main className="App-contenido">
        <KpiResumen datos={datos} />

        <div className="App-graficos">
          <GraficoProduccion datos={datos} />
          <GraficoConsumo datos={datos} />
        </div>

        <TablaInventario datos={datos} />

        <div className="App-carga">
          <CargaManual datos={datos} onAgregar={agregarRegistro} />
          <CargaExcel onCargar={cargarRegistros} datos={datos}/>
        </div>

        <TablaMovimientos datos={datos} />

      </main>

    </div>
  );

  
}

export default App;