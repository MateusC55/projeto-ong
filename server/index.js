import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Rota /api/health exigida pela atividade
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toLocaleString()
  });
});

app.listen(PORT, () => {
  console.log(`Servidor a correr na porta ${PORT}`);
});