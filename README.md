# Chat em Tempo Real

Aplicação web de chat em tempo real desenvolvida com **Node.js**, **Express** e **WebSocket** (`ws`). Vários usuários podem acessar a mesma sala, trocar mensagens instantaneamente e consultar o histórico salvo em um arquivo JSON.

## Funcionalidades

- Comunicação bidirecional em tempo real usando WebSockets.
- Servidor HTTP com Express para entregar a interface web.
- Múltiplos usuários na mesma sala.
- Histórico persistido em `data/messages.json`.
- Exibição das 200 mensagens mais recentes.
- Reconexão automática quando a conexão cai.
- Interface responsiva para computador e celular.

## Requisitos

- Node.js 18 ou superior.
- npm (instalado junto com o Node.js).
- Navegador atualizado.

## Instalação

1. Baixe ou clone este repositório.
2. Abra o terminal na pasta do projeto.
3. Instale as dependências:

```bash
npm install
```

## Como executar

Inicie o servidor:

```bash
npm start
```

Para desenvolvimento, com reinicialização automática:

```bash
npm run dev
```

Quando aparecer a mensagem `Chat disponível em http://localhost:3000`, o servidor estará pronto.

## Como acessar

Abra no navegador:

**http://localhost:3000**

Informe um nome e envie uma mensagem. Para testar a comunicação entre vários usuários, abra o endereço em duas ou mais abas ou dispositivos conectados à mesma rede. Para acessar de outro dispositivo na rede local, use o endereço IP do computador servidor seguido de `:3000` (por exemplo, `http://192.168.0.10:3000`).

## Estrutura do projeto

```text
chat-tempo-real/
├── data/
│   └── messages.json
├── public/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── messageStore.js
├── server.js
├── websocket.js
├── package.json
├── .gitignore
└── README.md
```

- `server.js`: cria o servidor HTTP e disponibiliza os arquivos estáticos.
- `websocket.js`: gerencia conexões, recebe mensagens e transmite para os clientes conectados.
- `messageStore.js`: lê e grava o histórico no arquivo JSON.
- `public/`: contém a interface do chat.
- `data/messages.json`: armazena as mensagens.

## Publicar no GitHub

Crie um repositório **público** no GitHub com o nome `chat-tempo-real`. Não marque a opção para adicionar README (o projeto já possui um).

Depois, na pasta do projeto, execute os comandos abaixo, substituindo `SEU-USUARIO` pelo seu nome de usuário do GitHub:

```bash
git init
git add .
git commit -m "Projeto de chat em tempo real com Node.js e WebSocket"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/chat-tempo-real.git
git push -u origin main
```

O link público ficará neste formato:

`https://github.com/SEU-USUARIO/chat-tempo-real`

## Observações

- O arquivo JSON é adequado para um projeto acadêmico e uso local simples. Para aplicações com muitos usuários simultâneos, recomenda-se um banco de dados.
- Este projeto é uma sala pública única, sem autenticação de usuários.
