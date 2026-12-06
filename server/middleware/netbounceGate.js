// NetBounce origin guard for the Express API server (AWS EC2 origin behind
// Vercel rewrites). Feature-flagged OFF unless NETBOUNCE_GATEWAY_ENFORCE === "true".
//
// Modes:
// - Direct mode (default): live ON/OFF check against the NetBounce control plane
//   using the public hostname from x-forwarded-host (set by Vercel) or req.hostname.
// - CLOUDFLARE gateway mode (NETBOUNCE_GATEWAY_MODE === "CLOUDFLARE"): every request
//   must carry x-netbounce-gateway-secret matching NETBOUNCE_GATEWAY_SECRET.
import { timingSafeEqualStrings, decideAccess, buildBlockedPage, normalizeHost } from '../../netbounce/gate-core.js';

async function checkControlPlane(controlUrl, anonKey, hostname) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    const res = await fetch(`${controlUrl}/rest/v1/rpc/get_edge_access_status`, {
      method: 'POST',
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ target_hostname: hostname }),
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!res.ok) return 'ALLOW';
    const data = await res.json();
    return decideAccess(data);
  } catch {
    // Fail open: control-plane issues never take the origin down.
    return 'ALLOW';
  } finally {
    clearTimeout(timer);
  }
}

export function netbounceOriginGuard(options = {}) {
  const healthPath = options.healthPath ?? '/api/health';

  return async function netbounceGuard(req, res, next) {
    try {
      // Feature gate: OFF by default — live traffic untouched.
      if (process.env.NETBOUNCE_GATEWAY_ENFORCE !== 'true') return next();

      // Health check path always passes so uptime monitors keep working.
      if (req.path === healthPath) return next();

      const secret = process.env.NETBOUNCE_GATEWAY_SECRET;
      const controlUrl = process.env.NETBOUNCE_CONTROL_SUPABASE_URL;
      const anonKey = process.env.NETBOUNCE_CONTROL_SUPABASE_ANON_KEY;

      // Control Center probe (anti-bypass verification of this origin).
      if (req.get('x-edge-gate-probe') === '1') {
        const provided = req.get('x-netbounce-gateway-secret') ?? '';
        const secretOk = !!secret && timingSafeEqualStrings(provided, secret);
        const configOk = !!controlUrl && !!anonKey;
        if (secretOk && configOk) {
          return res
            .status(204)
            .set({ 'x-edge-gate-status': 'ready', 'cache-control': 'no-store' })
            .end();
        }
        return res.status(403).type('text/plain; charset=utf-8').set('cache-control', 'no-store').send('Forbidden');
      }

      // Cloudflare Gateway mode: strict origin secret on every request.
      if (process.env.NETBOUNCE_GATEWAY_MODE === 'CLOUDFLARE') {
        const provided = req.get('x-netbounce-gateway-secret') ?? '';
        if (!secret || !timingSafeEqualStrings(provided, secret)) {
          return res.status(403).type('text/plain; charset=utf-8').set('cache-control', 'no-store').send('Forbidden');
        }
        return next();
      }

      // Direct mode: live ON/OFF check by hostname.
      if (!controlUrl || !anonKey) return next();
      const hostname = normalizeHost(req.get('x-forwarded-host')) || normalizeHost(req.hostname);
      if (!hostname) return next();

      const decision = await checkControlPlane(controlUrl, anonKey, hostname);
      if (decision === 'BLOCK') {
        return res
          .status(503)
          .type('html')
          .set('cache-control', 'no-store, no-cache, must-revalidate, max-age=0')
          .send(buildBlockedPage(hostname));
      }
      return next();
    } catch {
      // Fail open: the guard itself must never break live traffic.
      return next();
    }
  };
}
