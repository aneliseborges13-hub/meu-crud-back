import express from 'express';
import { PrismaClient } from '@prisma/client';
import path from 'path';

const app = express();
const prisma = new PrismaClient();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, '../public')));

app.post('/users', async (req, res) => {
  const { name, email } = req.body;
  try {
    const user = await prisma.user.create({ data: { name, email } });
    res.json({ ok: true, user });
  } catch {
    res.status(400).json({ ok: false, error: 'Email já cadastrado.' });
  }
});

app.get('/users', async (_req, res) => {
  try {
    const users = await prisma.user.findMany({ orderBy: { id: 'asc' } });
    res.json(users);
  } catch {
    res.status(500).json({ ok: false, error: 'Erro ao buscar usuários.' });
  }
});

app.get('/users/:id', async (req, res) => {
  const id = Number(req.params.id);
  try {
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      res.status(404).json({ ok: false, error: 'Usuário não encontrado.' });
      return;
    }
    res.json(user);
  } catch {
    res.status(500).json({ ok: false, error: 'Erro ao buscar usuário.' });
  }
});

app.put('/users/:id', async (req, res) => {
  const id = Number(req.params.id);
  const { name, email } = req.body;
  try {
    const user = await prisma.user.update({ where: { id }, data: { name, email } });
    res.json({ ok: true, user });
  } catch {
    res.status(400).json({ ok: false, error: 'Erro ao atualizar. Email pode já estar em uso.' });
  }
});

app.delete('/users/:id', async (req, res) => {
  const id = Number(req.params.id);
  try {
    await prisma.user.delete({ where: { id } });
    res.json({ ok: true });
  } catch {
    res.status(400).json({ ok: false, error: 'Erro ao excluir usuário.' });
  }
});

app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'));
