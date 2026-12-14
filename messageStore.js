const fs = require('fs');
const path = require('path');

const dataDirectory = path.join(__dirname, 'data');
const dataFile = path.join(dataDirectory, 'messages.json');

function ensureFile() {
  if (!fs.existsSync(dataDirectory)) fs.mkdirSync(dataDirectory, { recursive: true });
  if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, '[]', 'utf8');
}

function getMessages() {
  ensureFile();
  try {
    const content = fs.readFileSync(dataFile, 'utf8');
    const messages = JSON.parse(content);
    return Array.isArray(messages) ? messages.slice(-200) : [];
  } catch (error) {
    console.error('Não foi possível ler o histórico:', error);
    return [];
  }
}

function saveMessage(message) {
  ensureFile();
  const messages = getMessages();
  messages.push(message);
  // Mantém as 200 mensagens mais recentes para limitar o tamanho do arquivo.
  fs.writeFileSync(dataFile, JSON.stringify(messages.slice(-200), null, 2), 'utf8');
}

module.exports = { getMessages, saveMessage };