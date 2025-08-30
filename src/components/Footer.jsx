function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} - Portal de Dados Econômicos</p>
        <p>
          Dados fornecidos pelas APIs públicas do 
          <a href="https://servicodados.ibge.gov.br/api/docs/" target="_blank" rel="noopener noreferrer">IBGE</a> e 
          <a href="http://www.ipeadata.gov.br/api/" target="_blank" rel="noopener noreferrer">IPEA</a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;