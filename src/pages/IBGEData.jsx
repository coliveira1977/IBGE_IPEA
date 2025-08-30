import { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function IBGEData() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [localidades, setLocalidades] = useState([]);
  const [selectedUF, setSelectedUF] = useState('');
  const [municipios, setMunicipios] = useState([]);

  // Buscar UFs
  useEffect(() => {
    const fetchUFs = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://servicodados.ibge.gov.br/api/v1/localidades/estados');
        setLocalidades(response.data);
        setError(null);
      } catch (err) {
        setError('Erro ao carregar dados do IBGE: ' + err.message);
        console.error('Erro ao carregar dados:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUFs();
  }, []);

  // Buscar municípios quando UF for selecionada
  useEffect(() => {
    if (!selectedUF) return;

    const fetchMunicipios = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${selectedUF}/municipios`);
        setMunicipios(response.data);
        setError(null);
      } catch (err) {
        setError('Erro ao carregar municípios: ' + err.message);
        console.error('Erro ao carregar municípios:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMunicipios();
  }, [selectedUF]);

  // Preparar dados para o gráfico
  const chartData = municipios.slice(0, 10).map(municipio => ({
    nome: municipio.nome,
    id: municipio.id
  }));

  const handleUFChange = (e) => {
    setSelectedUF(e.target.value);
  };

  return (
    <div className="ibge-container">
      <h2>Dados do IBGE</h2>
      
      {loading && <p>Carregando dados...</p>}
      {error && <p className="error">{error}</p>}
      
      <div className="filter-container">
        <label htmlFor="uf-select">Selecione um estado:</label>
        <select 
          id="uf-select" 
          value={selectedUF} 
          onChange={handleUFChange}
          disabled={loading || localidades.length === 0}
        >
          <option value="">Selecione...</option>
          {localidades.map(uf => (
            <option key={uf.id} value={uf.id}>{uf.nome}</option>
          ))}
        </select>
      </div>

      {selectedUF && municipios.length > 0 && (
        <div className="results-container">
          <h3>Municípios de {localidades.find(uf => uf.id === parseInt(selectedUF))?.nome}</h3>
          
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nome" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="id" fill="#8884d8" name="ID do Município" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="table-container">
            <h4>Lista de Municípios (primeiros 20)</h4>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nome</th>
                </tr>
              </thead>
              <tbody>
                {municipios.slice(0, 20).map(municipio => (
                  <tr key={municipio.id}>
                    <td>{municipio.id}</td>
                    <td>{municipio.nome}</td>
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

export default IBGEData;