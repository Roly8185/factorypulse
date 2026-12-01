// Header.js
import './Header.css';

function Header({ onRestablecer }) {
  return (
    <header className="Header">
      <div>
        <h1>FactoryPulse</h1>
        <p>Control de producción e inventarios</p>
        </div>
        <button className='Header-restablecer' onClick={onRestablecer}>
          Restablecer datos
        </button>
    </header>
  );
}
export default Header;