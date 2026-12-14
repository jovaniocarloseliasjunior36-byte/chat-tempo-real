const express = require('express');
const http = require('http');
const path = require('path');
const { attachWebSocketServer } = require('./websocket');

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

attachWebSocketServer(server);

server.listen(PORT, () => {
  console.log(`Chat disponível em http://localhost:${PORT}`);
});