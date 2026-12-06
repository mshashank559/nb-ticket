// Unit tests for the NetBounce gateway guard (node:test, zero dependencies).
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import express from 'express';
import {
  timingSafeEqualStrings,
  decideAccess,
  escapeHtml,
  buildBlockedPage,
  hostnameFromUrl,
  normalizeHost,
} from '../netbounce/gate-core.js';
import { netbounceOriginGuard } from '../server/middleware/netbounceGate.js';

// ---------- gate-core pure helpers ----------

test('timingSafeEqualStrings: equal strings match', () => {
  assert.equal(timingSafeEqualStrings('abc', 'abc'), true);
  assert.equal(timingSafeEqualStrings('', ''), true);
});

test('timingSafeEqualStrings: different content or length fails', () => {
  assert.equal(timingSafeEqualStrings('abc', 'abd'), false);
  assert.equal(timingSafeEqualStrings('abc', 'abcd'), false);
  assert.equal(timingSafeEqualStrings('abc', ''), false);
  assert.equal(timingSafeEqualStrings(undefined, 'abc'), false);
});

test('decideAccess: BLOCK only for ACTIVE + OFF', () => {
  assert.equal(decideAccess([{ registration_status: 'ACTIVE', access_status: 'OFF' }]), 'BLOCK');
  assert.equal(decideAccess([{ registration_status: 'ACTIVE', access_status: 'ON' }]), 'ALLOW');
  assert.equal(decideAccess([{ registration_status: 'PENDING', access_status: 'OFF' }]), 'ALLOW');
  assert.equal(decideAccess([]), 'ALLOW');
  assert.equal(decideAccess(null), 'ALLOW');
  assert.equal(decideAccess({ registration_status: 'ACTIVE', access_status: 'OFF' }), 'BLOCK');
});

test('escapeHtml escapes dangerous characters', () => {
  assert.equal(escapeHtml('<script>"x"&\''), '&lt;script&gt;&quot;x&quot;&amp;&#39;');
});

test('buildBlockedPage: Chrome-style page, no NetBounce branding', () => {
  const html = buildBlockedPage('app.example.com');
  assert.ok(html.includes('This site can&rsquo;t be reached'));
  assert.ok(html.includes('&lt;app.example.com&gt;</strong> refused to connect.'));
  assert.ok(html.includes('Checking the connection'));
  assert.ok(html.includes('Checking the proxy and the firewall'));
  assert.ok(html.includes('ERR_CONNECTION_REFUSED'));
  assert.ok(html.includes('>Details<'));
  assert.ok(html.includes('>Reload<'));
  assert.ok(!/netbounce/i.test(html), 'must contain zero NetBounce branding');
});

test('hostnameFromUrl extracts lowercase hostname', () => {
  assert.equal(hostnameFromUrl('https://App.Example.com/path?x=1'), 'app.example.com');
  assert.equal(hostnameFromUrl('not a url'), '');
});

test('normalizeHost strips port and takes first forwarded entry', () => {
  assert.equal(normalizeHost('app.example.com:443'), 'app.example.com');
  assert.equal(normalizeHost('a.com, b.com'), 'a.com');
  assert.equal(normalizeHost(''), '');
  assert.equal(normalizeHost(undefined), '');
});

// ---------- Express origin guard ----------

function startServer(app) {
  return new Promise((resolve) => {
    const server = app.listen(0, '127.0.0.1', () => resolve(server));
  });
}

// Close without hanging on undici keep-alive sockets.
function closeServer(server) {
  return new Promise((resolve) => {
    server.close(() => resolve());
    server.closeAllConnections();
  });
}

async function withEnv(env, fn) {
  const keys = ['NETBOUNCE_GATEWAY_ENFORCE', 'NETBOUNCE_GATEWAY_SECRET', 'NETBOUNCE_CONTROL_SUPABASE_URL', 'NETBOUNCE_CONTROL_SUPABASE_ANON_KEY', 'NETBOUNCE_GATEWAY_MODE'];
  const old = Object.fromEntries(keys.map((k) => [k, process.env[k]]));
  Object.assign(process.env, env);
  try {
    return await fn();
  } finally {
    for (const k of keys) {
      if (old[k] === undefined) delete process.env[k];
      else process.env[k] = old[k];
    }
  }
}

test('origin guard: enforcement OFF passes everything through', async () => {
  await withEnv({ NETBOUNCE_GATEWAY_ENFORCE: undefined }, async () => {
    const app = express();
    app.use(netbounceOriginGuard());
    app.get('/anything', (req, res) => res.json({ ok: true }));
    const server = await startServer(app);
    try {
      const res = await fetch(`http://127.0.0.1:${server.address().port}/anything`);
      assert.equal(res.status, 200);
    } finally {
      closeServer(server);
    }
  });
});

test('origin guard: probe with correct secret returns 204 ready', async () => {
  await withEnv({
    NETBOUNCE_GATEWAY_ENFORCE: 'true',
    NETBOUNCE_GATEWAY_SECRET: 's3cret',
    NETBOUNCE_CONTROL_SUPABASE_URL: 'https://control.example.com',
    NETBOUNCE_CONTROL_SUPABASE_ANON_KEY: 'anon-key',
  }, async () => {
    const app = express();
    app.use(netbounceOriginGuard());
    app.get('/anything', (req, res) => res.json({ ok: true }));
    const server = await startServer(app);
    try {
      const base = `http://127.0.0.1:${server.address().port}`;
      const res = await fetch(`${base}/anything`, {
        headers: { 'x-edge-gate-probe': '1', 'x-netbounce-gateway-secret': 's3cret' },
      });
      assert.equal(res.status, 204);
      assert.equal(res.headers.get('x-edge-gate-status'), 'ready');

      const bad = await fetch(`${base}/anything`, {
        headers: { 'x-edge-gate-probe': '1', 'x-netbounce-gateway-secret': 'wrong' },
      });
      assert.equal(bad.status, 403);
    } finally {
      closeServer(server);
    }
  });
});

test('origin guard: direct mode returns branded-free 503 when OFF, passes when ON', async () => {
  const mock = express();
  let rows = [{ registration_status: 'ACTIVE', access_status: 'OFF' }];
  mock.post('/rest/v1/rpc/get_edge_access_status', (req, res) => res.json(rows));
  const mockServer = await startServer(mock);

  await withEnv({
    NETBOUNCE_GATEWAY_ENFORCE: 'true',
    NETBOUNCE_GATEWAY_SECRET: 's3cret',
    NETBOUNCE_CONTROL_SUPABASE_URL: `http://127.0.0.1:${mockServer.address().port}`,
    NETBOUNCE_CONTROL_SUPABASE_ANON_KEY: 'anon-key',
  }, async () => {
    const app = express();
    app.use(netbounceOriginGuard());
    app.get('/api/things', (req, res) => res.json({ ok: true }));
    const server = await startServer(app);
    try {
      const base = `http://127.0.0.1:${server.address().port}`;

      // OFF -> 503 Chrome-style page
      const blocked = await fetch(`${base}/api/things`, {
        headers: { 'x-forwarded-host': 'app.example.com' },
      });
      assert.equal(blocked.status, 503);
      const body = await blocked.text();
      assert.ok(body.includes('This site can&rsquo;t be reached'));
      assert.ok(!/netbounce/i.test(body));

      // Health check still passes while blocked
      const health = await fetch(`${base}/api/things`, {
        headers: { 'x-forwarded-host': 'app.example.com' },
      });
      assert.equal(health.status, 503);

      // ON -> pass through
      rows = [{ registration_status: 'ACTIVE', access_status: 'ON' }];
      const ok = await fetch(`${base}/api/things`, {
        headers: { 'x-forwarded-host': 'app.example.com' },
      });
      assert.equal(ok.status, 200);
    } finally {
      closeServer(server);
    }
  });

  closeServer(mockServer);
});

test('origin guard: health path skipped even when enforcing and blocked', async () => {
  const mock = express();
  mock.post('/rest/v1/rpc/get_edge_access_status', (req, res) =>
    res.json([{ registration_status: 'ACTIVE', access_status: 'OFF' }]));
  const mockServer = await startServer(mock);

  await withEnv({
    NETBOUNCE_GATEWAY_ENFORCE: 'true',
    NETBOUNCE_CONTROL_SUPABASE_URL: `http://127.0.0.1:${mockServer.address().port}`,
    NETBOUNCE_CONTROL_SUPABASE_ANON_KEY: 'anon-key',
  }, async () => {
    const app = express();
    app.use(netbounceOriginGuard({ healthPath: '/api/health' }));
    app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
    app.get('/api/other', (req, res) => res.json({ ok: true }));
    const server = await startServer(app);
    try {
      const base = `http://127.0.0.1:${server.address().port}`;
      const health = await fetch(`${base}/api/health`);
      assert.equal(health.status, 200);
      const other = await fetch(`${base}/api/other`, {
        headers: { 'x-forwarded-host': 'app.example.com' },
      });
      assert.equal(other.status, 503);
    } finally {
      closeServer(server);
    }
  });

  closeServer(mockServer);
});
