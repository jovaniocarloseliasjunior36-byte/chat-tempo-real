const { WebSocketServer, WebSocket } = require('ws');
const { getMessages, saveMessage } = require('./messageStore');

function attachWebSocketServer(server) {
  const wss = new WebSocketServer({ server, path: '/chat' });

  wss.on('connection', (socket) => {
    // Envia o histórico ao usuário que acabou de conectar.
    socket.send(JSON.stringify({
      type: 'history',
      messages: getMessages()
    }));

    socket.on('message', (raw) => {
      let incoming;
      try {
        incoming = JSON.parse(raw.toString());
      } catch {
        socket.send(JSON.stringify({ type: 'error', message: 'Mensagem inválida.' }));
        return;
      }

      if (incoming.type !== 'message') return;

      const username = String(incoming.username || '').trim().slice(0, 24);
      const text = String(incoming.text || '').trim().slice(0, 1000);

      if (!username || !text) {
        socket.send(JSON.stringify({ type: 'error', message: 'Informe nome e mensagem.' }));
        return;
      }

      const message = {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        username,
        text,
        session: String(incoming.session || ''),
        timestamp: new Date().toISOString()
      };

      try {
        saveMessage(message);
      } catch (error) {
        console.error('Falha ao salvar mensagem:', error);
        socket.send(JSON.stringify({ type: 'error', message: 'Não foi possível salvar a mensagem.' }));
        return;
      }

      // Distribui a mensagem para todos os clientes conectados.
      const payload = JSON.stringify({ type: 'message', message });
      for (const client of wss.clients) {
        if (client.readyState === WebSocket.OPEN) client.send(payload);
      }
    });
  });

  return wss;
}

module.exports = { attachWebSocketServer };