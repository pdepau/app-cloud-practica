const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000; // (1)!

app.get('/', (req, res) => {
  res.json({
    missatge: 'Hola des del cloud!',
    model: 'PaaS',
    plataforma: process.env.RENDER ? 'Render.com' : 'Local',
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => { // (2)!
  res.json({ status: 'ok' });
});

app.listen(PORT, () => console.log(`Servidor escoltant al port ${PORT}`));