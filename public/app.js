const messagesElement = document.getElementById('messages');
const emptyState = document.getElementById('emptyState');
const form = document.getElementById('chatForm');
const usernameInput = document.getElementById('username');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const statusDot = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');

let socket;
let reconnectTimer;
const ownSession = `user-${Math.random().toString(36).slice(2, 9)}`;

function setConnection(connected) {
  statusDot.className = connected ? 'online' : 'offline';
  statusText.textContent = connected ? 'Conectado' : 'Desconectado';
  sendButton.disabled = !connected;
}

function connect() {
  const protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
  socket = new WebSocket(`${protocol}//${location.host}/chat`);

  socket.addEventListener('open', () => setConnection(true));
  socket.addEventListener('close', () => {
    setConnection(false);
    clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(connect, 2000);
  });
  socket.addEventListener('error', () => socket.close());
  socket.addEventListener('message', (event) => {
    let data;
    try { data = JSON.parse(event.data); } catch { return; }

    if (data.type === 'history') {
      messagesElement.innerHTML = '';
      data.messages.forEach(renderMessage);
      updateEmptyState();
    } else if (data.type === 'message') {
      renderMessage(data.message);
      updateEmptyState();
    } else if (data.type === 'error') {
      alert(data.message);
    }
  });
}

function renderMessage(message) {
  const item = document.createElement('article');
  item.className = `message${message.session === ownSession ? ' mine' : ''}`;

  const head = document.createElement('div');
  head.className = 'message-head';
  const name = document.createElement('span');
  name.className = 'message-name';
  name.textContent = message.username;
  const time = document.createElement('time');
  time.className = 'message-time';
  time.textContent = new Date(message.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  head.append(name, time);

  const text = document.createElement('div');
  text.className = 'message-text';
  text.textContent = message.text;
  item.append(head, text);
  messagesElement.appendChild(item);
  messagesElement.scrollTop = messagesElement.scrollHeight;
}

function updateEmptyState() {
  emptyState.hidden = messagesElement.querySelector('.message') !== null;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = usernameInput.value.trim();
  const text = messageInput.value.trim();
  if (!username || !text || !socket || socket.readyState !== WebSocket.OPEN) return;

  socket.send(JSON.stringify({ type: 'message', username, text, session: ownSession }));
  messageInput.value = '';
  messageInput.focus();
});

sendButton.disabled = true;
connect();