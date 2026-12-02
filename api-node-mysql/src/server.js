require('dotenv').config();

const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.status(200).json({
    mensagem: 'API de usuários funcionando',
    rotas: {
      listar: 'GET /usuarios',
      criar: 'POST /usuarios',
      atualizar: 'PUT /usuarios/:id',
      excluir: 'DELETE /usuarios/:id'
    }
  });
});

// Lista todos os usuários
app.get('/usuarios', async (_req, res) => {
  try {
    const [usuarios] = await pool.execute(
      'SELECT id, nome, email, idade FROM usuarios ORDER BY id'
    );
    return res.status(200).json(usuarios);
  } catch (error) {
    console.error('Erro ao listar usuários:', error.message);
    return res.status(500).json({ erro: 'Erro interno ao listar usuários.' });
  }
});

// Cria um usuário
app.post('/usuarios', async (req, res) => {
  try {
    const { nome, email, idade } = req.body;

    if (!nome || !email) {
      return res.status(400).json({ erro: 'Os campos nome e email são obrigatórios.' });
    }

    const idadeValidada = idade === undefined || idade === null || idade === ''
      ? null
      : Number(idade);

    if (idadeValidada !== null && (!Number.isInteger(idadeValidada) || idadeValidada < 0)) {
      return res.status(400).json({ erro: 'A idade deve ser um número inteiro positivo.' });
    }

    const [resultado] = await pool.execute(
      'INSERT INTO usuarios (nome, email, idade) VALUES (?, ?, ?)',
      [String(nome).trim(), String(email).trim(), idadeValidada]
    );

    return res.status(201).json({
      mensagem: 'Usuário criado com sucesso.',
      usuario: { id: resultado.insertId, nome: String(nome).trim(), email: String(email).trim(), idade: idadeValidada }
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ erro: 'Este email já está cadastrado.' });
    }
    console.error('Erro ao criar usuário:', error.message);
    return res.status(500).json({ erro: 'Erro interno ao criar usuário.' });
  }
});

// Atualiza um usuário pelo ID
app.put('/usuarios/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { nome, email, idade } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: 'ID inválido.' });
    }
    if (!nome || !email) {
      return res.status(400).json({ erro: 'Os campos nome e email são obrigatórios.' });
    }

    const idadeValidada = idade === undefined || idade === null || idade === ''
      ? null
      : Number(idade);

    if (idadeValidada !== null && (!Number.isInteger(idadeValidada) || idadeValidada < 0)) {
      return res.status(400).json({ erro: 'A idade deve ser um número inteiro positivo.' });
    }

    const [resultado] = await pool.execute(
      'UPDATE usuarios SET nome = ?, email = ?, idade = ? WHERE id = ?',
      [String(nome).trim(), String(email).trim(), idadeValidada, id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: 'Usuário não encontrado.' });
    }

    return res.status(200).json({ mensagem: 'Usuário atualizado com sucesso.' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ erro: 'Este email já está cadastrado para outro usuário.' });
    }
    console.error('Erro ao atualizar usuário:', error.message);
    return res.status(500).json({ erro: 'Erro interno ao atualizar usuário.' });
  }
});

// Exclui um usuário pelo ID
app.delete('/usuarios/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: 'ID inválido.' });
    }

    const [resultado] = await pool.execute(
      'DELETE FROM usuarios WHERE id = ?',
      [id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: 'Usuário não encontrado.' });
    }

    return res.status(200).json({ mensagem: 'Usuário excluído com sucesso.' });
  } catch (error) {
    console.error('Erro ao excluir usuário:', error.message);
    return res.status(500).json({ erro: 'Erro interno ao excluir usuário.' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});