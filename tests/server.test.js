const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('../src/server');

describe('Server Integration Tests', () => {
  it('GET /health mengembalikan status ok', async () => {
    const server = createServer();
    await new Promise((resolve) => server.listen(0, resolve));

    try {
      const { port } = server.address();
      const res = await fetch(`http://localhost:${port}/health`);
      assert.equal(res.status, 200);
      const body = await res.json();
      assert.equal(body.status, 'ok');
    } finally {
      server.close();
    }
  });

  it('GET /calc?op=add&a=10&b=5 mengembalikan 15', async () => {
    const server = createServer();
    await new Promise((resolve) => server.listen(0, resolve));

    try {
      const { port } = server.address();
      const res = await fetch(`http://localhost:${port}/calc?op=add&a=10&b=5`);
      assert.equal(res.status, 200);
      const body = await res.json();
      assert.equal(body.result, 15);
    } finally {
      server.close();
    }
  });
});
