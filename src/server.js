const http = require('node:http');
const { add, subtract, multiply, divide } = require('./calculator');

const PORT = process.env.PORT || 3000;

function createServer() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

    if (url.pathname === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'ok', timestamp: new Date().toISOString() }));
      return;
    }

    if (url.pathname === '/') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          message: 'Selamat datang di API Belajar CI/CD!',
          endpoints: [
            '/health',
            '/calc?op=add&a=10&b=5',
            '/calc?op=subtract&a=10&b=5',
            '/calc?op=multiply&a=10&b=5',
            '/calc?op=divide&a=10&b=5',
          ],
        })
      );
      return;
    }

    if (url.pathname === '/calc') {
      const op = url.searchParams.get('op');
      const a = Number(url.searchParams.get('a'));
      const b = Number(url.searchParams.get('b'));

      const operations = { add, subtract, multiply, divide };
      const fn = operations[op];

      if (!fn) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Operasi tidak valid. Gunakan: add, subtract, multiply, divide' }));
        return;
      }

      try {
        const result = fn(a, b);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ op, a, b, result }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: err.message }));
      }
      return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Endpoint tidak ditemukan' }));
  });
}

if (require.main === module) {
  const server = createServer();
  server.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
}

module.exports = { createServer };
