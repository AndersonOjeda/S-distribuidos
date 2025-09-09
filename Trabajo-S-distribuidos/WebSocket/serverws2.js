const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8095 });

wss.on('connection', (ws) => {
  console.log('Cliente conectado');


  const interval = setInterval(() => {
    ws.send(`Hora del servidor: ${new Date().toLocaleTimeString()}`);
  }, 3000);

  ws.on('close', () => {
    console.log('Cliente desconectado');
    clearInterval(interval); 
  });
});