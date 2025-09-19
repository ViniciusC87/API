const {produtos} = require('../database');
const express = require('express');
const router = express.Router();

// Rota GET para listar todos os produtos
router.get('/listar', (req, res) => {
    res.json(produtos);
});

// Rota GET para buscar um produto por nome e preço
router.get('/:nome/preco/:preco', (req, res) => {
    const { nome, preco } = req.params;

    // Busca o produto no array de produtos
    const produtoEncontrado = produtos.find(p => p.nome === nome && p.preco == preco);

    // Se o produto for encontrado, retorne-o
    if (produtoEncontrado) {
        res.json(produtoEncontrado);
    } else {
        // Se não for encontrado, retorne um erro 404
        res.status(404).json({ mensagem: "Produto não encontrado!" });
    }
});

// Rota POST para criar um novo produto
router.post('/criar', (req, res) => {
    const { Nome, Preco } = req.body;

    if (!Nome || !Preco) {
        return res.status(400).json({ erro: "Nome e preço são obrigatórios!" });
    }

    // Gerando um novo ID
    let novoId = 1;
    if (produtos.length > 0) {
        novoId = Math.max(...produtos.map(u => u.id)) + 1;
    }

    const produto = {
        id: novoId,
        nome: Nome,
        preco: Preco
    };

    produtos.push(produto);

    res.status(201).json({ mensagem: "Produto cadastrado com Sucesso", novoId: produto.id });
});

// Rota para lidar com páginas não encontradas (404)
router.use((req, res) => {
    res.status(404).json({ error: 'Ops... Página não encontrada!' });
});

module.exports = router;