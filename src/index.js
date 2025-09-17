const http = require('http');
const app = require('./app');
const SocketServer = require('./utils/SocketServer');

const PORT = process.env.PORT || 4000;
const server = http.createServer(app);

// init socket
SocketServer.init(server);

const HOST = "0.0.0.0"; // allows external devices

server.listen(PORT, HOST, () => {
  console.log(`🚀 Server running on http://${HOST}:${PORT}`);
});