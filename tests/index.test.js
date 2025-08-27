const app = require('../src/index');

let server;

beforeAll(done => {
  server = app.listen(3000, done);
});

afterAll(done => {
  server.close(done);
});

test('GET /ping returns 200', async () => {
  const res = await fetch('http://localhost:3000/ping');
  expect(res.status).toBe(200);
});

test('GET /ping returns msg pong', async () => {
  const res = await fetch('http://localhost:3000/ping');
  const data = await res.json();
  expect(data).toEqual({ msg: 'pong' });
});
