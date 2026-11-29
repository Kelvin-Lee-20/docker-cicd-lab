const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello Testing 1 CI/CD! Version 1.0\n');
});

server.listen(3000, () => console.log('Running on port 3000'));
