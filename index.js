const express = require('express');
const app = express();
const port = 3000;

// Rota inicial
app.get('/', (req, res) => {
  res.send('Olá do meu backend!');
});

// Rota para buscar usuários
app.get('/usuarios', (req, res) => {
  const usuarios = [
    { id: 1, nome: 'Ana' },
    { id: 2, nome: 'Bruno' },
    { id: 3, nome: 'Carlos' }
  ];
  res.json(usuarios); // Retorna a lista em formato JSON
});

// O servidor começa a "escutar" requisições na porta definida
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
