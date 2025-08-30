# Portal de Dados Econômicos Brasil

Este projeto é um frontend que consome APIs públicas de dados econômicos do Brasil, especificamente as APIs do IBGE e IPEA. O objetivo é fornecer uma interface amigável para visualização e análise de dados econômicos brasileiros.

## Funcionalidades

- Visualização de dados geográficos do IBGE (estados e municípios)
- Consulta de séries econômicas do IPEA
- Gráficos interativos para análise de dados
- Interface responsiva e amigável

## Tecnologias Utilizadas

- React.js
- Vite
- React Router
- Axios para requisições HTTP
- Recharts para visualização de dados

## APIs Utilizadas

- [API de serviço de dados do IBGE](https://servicodados.ibge.gov.br/api/docs/)
- [API de consulta aos dados do Ipeadata](http://www.ipeadata.gov.br/api/)

## Como Executar

1. Clone o repositório
2. Instale as dependências com `npm install`
3. Execute o projeto em modo de desenvolvimento com `npm run dev`
4. Acesse o aplicativo em `http://localhost:5173`

## Estrutura do Projeto

```
src/
  ├── assets/        # Arquivos estáticos (imagens, etc)
  ├── components/    # Componentes reutilizáveis
  │   ├── Header.jsx # Cabeçalho do aplicativo
  │   └── Footer.jsx # Rodapé do aplicativo
  ├── pages/         # Páginas do aplicativo
  │   ├── Home.jsx   # Página inicial
  │   ├── IBGEData.jsx # Página de dados do IBGE
  │   └── IPEAData.jsx # Página de dados do IPEA
  ├── App.jsx        # Componente principal com rotas
  ├── main.jsx       # Ponto de entrada do aplicativo
  └── index.css      # Estilos globais
```

## Limitações

- A API do IPEA pode apresentar problemas de CORS em ambiente de desenvolvimento
- Algumas séries de dados podem não estar disponíveis ou atualizadas

## Próximos Passos

- Adicionar mais fontes de dados econômicos
- Implementar exportação de dados em CSV
- Adicionar mais tipos de visualizações gráficas
