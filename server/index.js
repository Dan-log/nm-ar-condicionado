import express from 'express';

const app = express();
const PORT = process.env.API_PORT || 3000;

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    empresa: 'N&M Ar Condicionado',
    mensagem: 'API funcionando corretamente'
  });
});

app.listen(PORT, () => {
  console.log(`API disponível na porta ${PORT}`);
});
