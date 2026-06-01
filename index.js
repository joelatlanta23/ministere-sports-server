const express = require('express');
const app = express();
app.use(express.json());

app.post('/chat', async (req, res) => {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify(req.body),
  });
  const data = await response.json();
  res.json(data);
});

app.listen(3000, () => console.log('Serveur démarré sur port 3000'));

// Keep-alive ping
setInterval(() => {
  fetch('https://ministere-sports-server.onrender.com/ping').catch(() => {});
}, 600000);

app.get('/ping', (req, res) => res.json({ status: 'ok' }));
