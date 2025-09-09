

const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8090 });

wss.on('connection', (ws) => {
  console.log('Cliente conectado');

  
  ws.on('message', (message) => {
    console.log('Mensaje recibido:', message.toString());
    
    
    ws.send(`Servidor: ¡Recibí tu mensaje! (${message})`);
  });

  
  ws.send('¡Bienvenido al servidor WebSocket!');
});

console.log('Servidor WebSocket corriendo en ws://localhost:8080');