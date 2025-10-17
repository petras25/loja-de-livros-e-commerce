

const express = require('express');


const db = require('./LivrariaDB'); 
const app = express();
const PORT = 3000;

// Middleware essencial para processar o corpo das requisições JSON
app.use(express.json()); 


// Rota 1: Buscar todos os livros com detalhes
app.get('/api/livros', async (req, res) => {
    try {
        // CORREÇÃO CRÍTICA: Chamada usando 'db.'
        const livros = await db.getAllLivros(); 
        // Retorna 200 OK com os dados
        res.status(200).json(livros); 
    } catch (error) {
        console.error('Erro na rota GET /api/livros:', error);
        res.status(500).send({ message: 'Erro ao buscar livros no banco de dados.' });
    }
});



// Rota 2: Adicionar um novo livro
app.post('/api/livros', async (req, res) => {
    // Desestrutura os dados enviados no corpo da requisição (body)
    const { titulo, isbn, preco, estoque, autor_id, editora_id, categoria_id } = req.body;

    // Validação básica
    if (!titulo || !isbn || !preco || !autor_id) {
        return res.status(400).send({ message: 'Dados incompletos. Título, ISBN, Preço e Autor ID são obrigatórios.' });
    }

    try {
        // CORREÇÃO CRÍTICA: Chamada usando 'db.'
        const novoId = await db.addLivro(titulo, isbn, preco, estoque, autor_id, editora_id, categoria_id);

        res.status(201).send({ 
            message: 'Livro adicionado com sucesso!', 
            livro_id: novoId 
        });
    } catch (error) {
        console.error('Erro na rota POST /api/livros:', error);
        res.status(500).send({ message: 'Falha ao inserir livro. Verifique se Autor, Editora e Categoria ID são válidos.' });
    }
});

// Rota 3: Processar uma Venda (Transação)
app.post('/api/vendas', async (req, res) => {
    const { cliente_id, itens } = req.body;

    if (!cliente_id || !itens || itens.length === 0) {
        return res.status(400).send({ message: 'Dados de venda incompletos.' });
    }
    
    try {
        // CORREÇÃO CRÍTICA: Chamada usando 'db.'
        const resultado = await db.processarVenda(cliente_id, itens);

        if (resultado.success) {
            res.status(201).send({ message: 'Venda processada com sucesso!', venda_id: resultado.venda_id });
        } else {
            // Retorna o erro específico da transação (ex: estoque insuficiente)
            res.status(400).send({ message: `Falha na transação: ${resultado.error}` });
        }
    } catch (error) {
        console.error('Erro na rota POST /api/vendas:', error);
        res.status(500).send({ message: 'Erro interno ao processar a venda.' });
    }
});


// Inicia o servidor Node.js
app.listen(PORT, () => {
    console.log(`Servidor Express rodando em http://localhost:${PORT}`);
});