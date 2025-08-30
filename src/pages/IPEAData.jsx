import { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function IPEAData() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [temas, setTemas] = useState([]);
  const [selectedTema, setSelectedTema] = useState('');
  const [series, setSeries] = useState([]);
  const [selectedSerie, setSelectedSerie] = useState('');
  const [serieData, setSerieData] = useState([]);

  // Buscar temas do IPEA
  useEffect(() => {
    const fetchTemas = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://www.ipeadata.gov.br/api/odata4/Temas');
        setTemas(response.data.value);
        setError(null);
      } catch (err) {
        setError('Erro ao carregar temas do IPEA: ' + err.message);
        console.error('Erro ao carregar temas:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTemas();
  }, []);

  // Buscar séries quando tema for selecionado
  useEffect(() => {
    if (!selectedTema) return;

    const fetchSeries = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://www.ipeadata.gov.br/api/odata4/Metadados?$filter=TEMCODIGO eq ${selectedTema}`);
        setSeries(response.data.value);
        setError(null);
      } catch (err) {
        setError('Erro ao carregar séries: ' + err.message);
        console.error('Erro ao carregar séries:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSeries();
  }, [selectedTema]);

  // Buscar dados da série quando série for selecionada
  useEffect(() => {
    if (!selectedSerie) return;

    const fetchSerieData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://www.ipeadata.gov.br/api/odata4/Valores(SERCODIGO='${selectedSerie}')`);
        setSerieData(response.data.value);
        setError(null);
      } catch (err) {
        setError('Erro ao carregar dados da série: ' + err.message);
        console.error('Erro ao carregar dados da série:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSerieData();
  }, [selectedSerie]);

  // Preparar dados para o gráfico
  const chartData = serieData.map(item => ({
    data: new Date(item.VALDATA).toLocaleDateString(),
    valor: item.VALVALOR
  }));

  const handleTemaChange = (e) => {
    setSelectedTema(e.target.value);
    setSelectedSerie('');
    setSerieData([]);
  };

  const handleSerieChange = (e) => {
    setSelectedSerie(e.target.value);
  };

  return (
    <div className="ipea-container">
      <h2>Dados do IPEA</h2>
      
      {loading && <p>Carregando dados...</p>}
      {error && <p className="error">{error}</p>}
      
      <div className="filter-container">
        <div className="filter-group">
          <label htmlFor="tema-select">Selecione um tema:</label>
          <select 
            id="tema-select" 
            value={selectedTema} 
            onChange={handleTemaChange}
            disabled={loading || temas.length === 0}
          >
            <option value="">Selecione...</option>
            {temas.map(tema => (
              <option key={tema.TEMCODIGO} value={tema.TEMCODIGO}>{tema.TEMNOME}</option>
            ))}
          </select>
        </div>

        {selectedTema && (
          <div className="filter-group">
            <label htmlFor="serie-select">Selecione uma série:</label>
            <select 
              id="serie-select" 
              value={selectedSerie} 
              onChange={handleSerieChange}
              disabled={loading || series.length === 0}
            >
              <option value="">Selecione...</option>
              {series.map(serie => (
                <option key={serie.SERCODIGO} value={serie.SERCODIGO}>{serie.SERNOME}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {selectedSerie && serieData.length > 0 && (
        <div className="results-container">
          <h3>Dados da Série: {series.find(s => s.SERCODIGO === selectedSerie)?.SERNOME}</h3>
          
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="data" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="valor" stroke="#8884d8" name="Valor" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          <div className="table-container">
            <h4>Valores da Série (últimos 20 registros)</h4>
            <table>
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Valor</th>
                </tr>
              </thead>
              <tbody>
                {serieData.slice(-20).map((item, index) => (
                  <tr key={index}>
                    <td>{new Date(item.VALDATA).toLocaleDateString()}</td>
                    <td>{item.VALVALOR}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default IPEAData;