import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-container">
      <h2>Bem-vindo ao Portal de Dados Econômicos</h2>
      <p>
        Este portal fornece acesso a dados econômicos do Brasil através das APIs públicas do IBGE e IPEA.
      </p>
      
      <div className="api-cards">
        <div className="api-card">
          <h3>Dados IBGE</h3>
          <p>Acesse dados demográficos, geográficos e econômicos do Instituto Brasileiro de Geografia e Estatística.</p>
          <Link to="/ibge" className="btn">Explorar dados do IBGE</Link>
        </div>
        
        <div className="api-card">
          <h3>Dados IPEA</h3>
          <p>Acesse séries macroeconômicas, regionais e sociais do Instituto de Pesquisa Econômica Aplicada.</p>
          <Link to="/ipea" className="btn">Explorar dados do IPEA</Link>
        </div>
      </div>
    </div>
  );
}

export default Home;