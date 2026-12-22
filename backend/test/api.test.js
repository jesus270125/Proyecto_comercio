const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');
// La suite HTTP comprueba el contrato de la API sin conectarse a una base real.
const databasePath = require.resolve('../src/config/database');
const prisma = {
  user: { async findUnique() { throw new Error('Consulta de usuario inesperada'); } },
  experience: { async findMany() { throw new Error('Consulta de experiencias inesperada'); } },
  accommodation: { async findMany() { throw new Error('Consulta de hospedajes inesperada'); } },
  async $disconnect() {},
};
require.cache[databasePath] = { id: databasePath, filename: databasePath, loaded: true, exports: prisma };
const app = require('../src/app');

let server;
let base;
before(async () => {
  server = await new Promise(resolve => {
    const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
  });
  base = `http://127.0.0.1:${server.address().port}/api/v1`;
});
after(async () => {
  await new Promise((resolve, reject) => server.close(err => err ? reject(err) : resolve()));
  await prisma.$disconnect();
});

test('health y CORS permiten el frontend configurado', async () => {
  const response = await fetch(`${base}/health`, { headers: { Origin: 'http://localhost:5173' } });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('access-control-allow-origin'), 'http://localhost:5173');
  assert.equal((await response.json()).status, 'ok');
  const preflight = await fetch(`${base}/reservations`, { method: 'OPTIONS', headers: { Origin: 'http://localhost:5173', 'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'content-type' } });
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('access-control-allow-origin'), 'http://localhost:5173');
});

test('la API responde errores JSON para entradas inválidas y rutas desconocidas', async () => {
  for (const [route, options, status] of [
    ['/reservations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }, 400],
    ['/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }, 400],
    ['/reservations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{' }, 400],
    ['/inexistente', {}, 404],
    ['/admin/experiences', {}, 401],
  ]) {
    const response = await fetch(base + route, options);
    assert.equal(response.status, status, route);
    assert.match(response.headers.get('content-type'), /json/);
    assert.ok(await response.json());
  }
});

test('el estado de reserva rechaza valores de tipos inesperados', async t => {
  const secret = process.env.JWT_SECRET || 'test-secret';
  process.env.JWT_SECRET = secret;
  t.mock.method(prisma.user, 'findUnique', async ({ where }) => ({ id: where.id, activo: true, role: where.id === 1 ? 'ADMIN' : 'USER' }));
  const token = jwt.sign({ id: 1, role: 'ADMIN' }, secret, { expiresIn: '5m' });
  for (const estado of [null, 12, {}, []]) {
    const response = await fetch(`${base}/admin/reservations/1/estado`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ estado }),
    });
    assert.equal(response.status, 400);
  }
  const userToken = jwt.sign({ id: 2, role: 'USER' }, secret, { expiresIn: '5m' });
  const forbidden = await fetch(`${base}/admin/experiences`, { headers: { Authorization: `Bearer ${userToken}` } });
  assert.equal(forbidden.status, 403);
});

test('los filtros de catálogo rechazan operadores, duplicados e identificadores inválidos', async t => {
  const experience = t.mock.method(prisma.experience, 'findMany', async () => []);
  const accommodation = t.mock.method(prisma.accommodation, 'findMany', async () => []);
  for (const route of [
    '/experiences?category[not]=Aventura', '/experiences?category=A&category=B',
    '/accommodations?type[not]=Hotel', '/accommodations?q[]=a',
    '/experiences?featured=anything', '/destinations/%27%20OR%201%3D1',
    `/experiences?q=${'a'.repeat(201)}`,
  ]) {
    assert.equal((await fetch(base + route)).status, 400, route);
  }
  assert.equal(experience.mock.callCount(), 0);
  assert.equal(accommodation.mock.callCount(), 0);

  // Las comillas son datos de búsqueda, nunca se ejecutan como SQL.
  const sqlLikeText = "' OR 1=1 --";
  assert.equal((await fetch(`${base}/experiences?q=${encodeURIComponent(sqlLikeText)}`)).status, 200);
  assert.deepEqual(experience.mock.calls[0].arguments[0].where, { publicado: true, nombre: { contains: sqlLikeText } });
});

test('las rutas privadas rechazan sesiones no vigentes y algoritmos inesperados', async t => {
  const secret = process.env.JWT_SECRET;
  const userLookup = t.mock.method(prisma.user, 'findUnique', async ({ where }) => ({ id: where.id, activo: where.id !== 3, role: 'USER' }));
  const sign = (id, role, options = {}) => jwt.sign({ id, role }, secret, { expiresIn: '5m', ...options });
  for (const token of [sign(2, 'ADMIN'), sign(3, 'USER'), sign(2, 'USER', { algorithm: 'HS384' }), sign(2, 'USER', { expiresIn: -1 }), jwt.sign({ id: 2, role: 'USER' }, secret)]) {
    const response = await fetch(`${base}/admin/experiences`, { headers: { Authorization: `Bearer ${token}` } });
    assert.equal(response.status, 401);
    assert.equal(response.headers.get('cache-control'), 'no-store');
  }
  assert.equal(userLookup.mock.callCount(), 2);
});

test('los cuerpos con claves peligrosas o profundidad excesiva se rechazan antes de autenticarse', async () => {
  for (const body of ['{"email":"a@b.pe","password":"x","__proto__":{"role":"ADMIN"}}', '{"a":'.repeat(34) + '{}' + '}'.repeat(34)]) {
    const response = await fetch(`${base}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
    assert.equal(response.status, 400);
  }
  const malformed = await fetch(`${base}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"password":"sensitive" broken}' });
  assert.equal(malformed.status, 400);
  assert.doesNotMatch(await malformed.text(), /sensitive/);
});

test('la simulación requiere habilitación explícita y nunca está disponible en producción', async () => {
  const oldEnv = process.env.NODE_ENV;
  const oldEnabled = process.env.PAYMENT_DEMO_ENABLED;
  try {
    process.env.NODE_ENV = 'development';
    process.env.PAYMENT_DEMO_ENABLED = 'true';
    assert.equal((await (await fetch(`${base}/payment-demo`)).json()).enabled, true);
    process.env.NODE_ENV = 'production';
    assert.equal((await (await fetch(`${base}/payment-demo`)).json()).enabled, false);
    const valid = { guestNombre: 'Ana', guestApellido: 'Pérez', guestEmail: 'ana@example.com', guestTelefono: '999123456', tipo: 'EXPERIENCIA', experienceId: 1, fechaLlegada: '2027-02-01', fechaSalida: '2027-02-02', personas: 1, pagoSimulado: true };
    const response = await fetch(`${base}/reservations`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(valid) });
    assert.equal(response.status, 403);
  } finally {
    if (oldEnv === undefined) delete process.env.NODE_ENV; else process.env.NODE_ENV = oldEnv;
    if (oldEnabled === undefined) delete process.env.PAYMENT_DEMO_ENABLED; else process.env.PAYMENT_DEMO_ENABLED = oldEnabled;
  }
});
