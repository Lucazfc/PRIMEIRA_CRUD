import express from 'express';
import pool from './db.js';
import dotenv from 'dotenv';
import cors from 'cors'; // 1. Importe o CORS

dotenv.config();

const app = express();
app.use(cors()); // 2. Libere o acesso para o frontend
app.use(express.json());

// ==========================================
// C - CREATE (Criar um novo cliente)
// ==========================================
app.post('/clientes', async (req, res) => {
    const { nome, email, telefone } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO clientes (nome, email, telefone) VALUES (?, ?, ?)',
            [nome, email, telefone]
        );
        res.status(201).json({ id: result.insertId, nome, email, telefone });
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao criar cliente', detalhes: error.message });
    }
});

// ==========================================
// R - READ (Listar todos os clientes)
// ==========================================
app.get('/clientes', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM clientes');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao buscar clientes', detalhes: error.message });
    }
});

// ==========================================
// U - UPDATE (Atualizar dados de um cliente)
// ==========================================
app.put('/clientes/:id', async (req, res) => {
    const { id } = req.params;
    const { nome, email, telefone } = req.body;
    try {
        const [result] = await pool.query(
            'UPDATE clientes SET nome = ?, email = ?, telefone = ? WHERE id = ?',
            [nome, email, telefone, id]
        );
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensagem: 'Cliente não encontrado' });
        }
        res.json({ mensagem: 'Cliente atualizado com sucesso!' });
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao atualizar cliente', detalhes: error.message });
    }
});

// ==========================================
// D - DELETE (Deletar um cliente)
// ==========================================
app.delete('/clientes/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM clientes WHERE id = ?', [id]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensagem: 'Cliente não encontrado' });
        }
        res.json({ mensagem: 'Cliente deletado com sucesso!' });
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao deletar cliente', detalhes: error.message });
    }
});

// Iniciando o servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT} no padrão ES Modules!`);
});