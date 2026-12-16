
const test = require('node:test');
const assert = require('node:assert');
const app = require('./index');

test('GET /health returns 200 and healthy status', async () => {
  const server = app.listen(0);
  const port = server.address().port;

  try {
    const res = await fetch(`http://localhost:${port}/health`);
    const data = await res.json();

    assert.strictEqual(res.status, 200);
    assert.strictEqual(data.healthy, true);
  } finally {
    server.close();
  }
});
