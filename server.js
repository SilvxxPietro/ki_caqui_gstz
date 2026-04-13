const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`
  ╔════════════════════════════════════════════════════╗
  ║  API CARONA SEGURA - Sandbox Educacional           ║
  ║  Servidor rodando em: http://localhost:${PORT}     ║
  ║                                                    ║
  ║  🔐 Foco: Autenticação(AuthN) e Autorização (AuthZ)║
  ║  ⚠️  NÃO USE EM PRODUÇÃO!                          ║
  ╚════════════════════════════════════════════════════╝
    `)});

const produtos = [
    {id: 1, nome: 'Monitor Gamer', preço: 1.399, quantidade: 99, nome_fornecedor: 'Mário Fagundes' },
    { id: 2, nome: 'Teclado Mecânico', preço: 399, quantidade: 57, nome_fornecedor: 'Robertinho Douglas'},
    { id: 3, nome: 'Mouse gamer', preço: 120, quantidade: 28, nome_fornecedor: 'Claudio Farias' },
];

app.get('/produtos', (req, res) => {
    res.json(produtos);
});

const cliente = [
    {id: 120, nome: 'Pietro', telefone: 19999385036, cpf: 55108189800},

];

app.get('/cliente', (req, res) => {
    res.json(cliente);
});