import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <div className="container">
        <h1>Dados Econômicos Brasil</h1>
        <nav>
          <ul>
            <li>
              <Link to="/">Início</Link>
            </li>
            <li>
              <Link to="/ibge">Dados IBGE</Link>
            </li>
            <li>
              <Link to="/ipea">Dados IPEA</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;