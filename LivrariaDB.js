

const { waitForDebugger } = require('inspector');
const mysql = require('mysql2/promise');

// LivrariaDB.js - Configuração
const dbConfig = {
    host: 'localhost',
    user: 'livraria_user',
    password: '1234',
    database: 'livraria',
    waitForConnections: true,

};

// CRIA O POOL DE CONEXÕES
const pool = mysql.createPool(dbConfig);

// Teste de conexão 
(async () => {
    try {
        await pool.query('SELECT 1');
        console.log('--- Pool de Conexões MySQL para Livraria está ativo ---');
    } catch (error) {

        console.error('Falha ao conectar. Cheque a senha ou se o MySQL está rodando!', error.message);
    }
})();


exports.getAllLivros = async () => {

    const query = `
        SELECT 
            L.livro_id, L.titulo, L.isbn, L.preco, L.estoque,
            A.nome AS nome_autor, E.nome AS nome_editora
        FROM livros L         
        JOIN autores A ON L.autor_id = A.autor_id  
        JOIN editoras E ON L.editora_id = E.editora_id; 
    `;
    const [rows] = await pool.query(query);
    return rows;
};

//  Adiciona um novo livro
exports.addLivro = async (titulo, isbn, preco, estoque, autor_id, editora_id, categoria_id) => {
    const query = `
        INSERT INTO Livros (titulo, isbn, preco, estoque, autor_id, editora_id, categoria_id)
        VALUES (?, ?, ?, ?, ?, ?, ?);
    `;
    const [result] = await pool.query(query, [titulo, isbn, preco, estoque, autor_id, editora_id, categoria_id]);
    return result.insertId;
};

//  Adiciona novo cliente
exports.addCliente = async (nome, sobrenome, email) => {
    const query = `
        INSERT INTO Clientes (nome, sobrenome, email, data_cadastro) 
        VALUES (?, ?, ?, NOW());
    `;
    const [result] = await pool.query(query, [nome, sobrenome, email]);
    return result.insertId;
};


//  Processa uma venda 
exports.processarVenda = async (cliente_id, itens) => {
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();



        await connection.commit();
        return { success: true, venda_id: 1 };
    } catch (error) {
        await connection.rollback();
        return { success: false, error: error.message };
    } finally {
        connection.release();
    }
};


