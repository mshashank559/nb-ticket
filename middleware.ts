// Vercel Edge Middleware — NetBounce gateway guard (DIRECT_VERCEL_MIDDLEWARE mode).
// Covers ALL routes (/, subpaths, /api and /socket.io rewrites) — no config.matcher,
// so no route can bypass the guard. Enforcement is gated OFF unless
// NETBOUNCE_GATEWAY_ENFORCE === "true", so live traffic is never affected during setup.
import {
  timingSafeEqualStrings,
  decideAccess,
  buildBlockedPage,
  hostnameFromUrl,
} from './netbounce/gate-core.js';

async function passThrough(): Promise<Response> {
  // Vercel non-Next.js middleware: this header continues the request.
  return new Response(null, { headers: { 'x-middleware-next': '1' } });
}

async function checkControlPlane(
  controlUrl: string,
  anonKey: string,
  hostname: string,
): Promise<'BLOCK' | 'ALLOW'> {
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
    // Fail open: a control-plane outage must never take the app down.
    return 'ALLOW';
  } finally {
    clearTimeout(timer);
  }
}

export default async function middleware(request: Request): Promise<Response> {
  try {
    // Feature gate: OFF by default — every request passes through untouched.
    if (process.env.NETBOUNCE_GATEWAY_ENFORCE !== 'true') {
      return passThrough();
    }

    const secret = process.env.NETBOUNCE_GATEWAY_SECRET;
    const controlUrl = process.env.NETBOUNCE_CONTROL_SUPABASE_URL;
    const anonKey = process.env.NETBOUNCE_CONTROL_SUPABASE_ANON_KEY;

    // Authenticated Control Center probe (anti-bypass verification).
    if (request.headers.get('x-edge-gate-probe') === '1') {
      const provided = request.headers.get('x-netbounce-gateway-secret') ?? '';
      const secretOk = !!secret && timingSafeEqualStrings(provided, secret);
      const configOk = !!controlUrl && !!anonKey;
      if (secretOk && configOk) {
        return new Response(null, {
          status: 204,
          headers: {
            'x-edge-gate-status': 'ready',
            'cache-control': 'no-store',
          },
        });
      }
      // Neutral 403 — no branding, no detail about what failed.
      return new Response('Forbidden', {
        status: 403,
        headers: {
          'content-type': 'text/plain; charset=utf-8',
          'cache-control': 'no-store',
        },
      });
    }

    // Live ON/OFF check for normal visitors (direct mode — no secret required).
    if (!controlUrl || !anonKey) return passThrough();
    const hostname = hostnameFromUrl(request.url);
    if (!hostname) return passThrough();

    const decision = await checkControlPlane(controlUrl, anonKey, hostname);
    if (decision === 'BLOCK') {
      return new Response(buildBlockedPage(hostname), {
        status: 503,
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'cache-control': 'no-store, no-cache, must-revalidate, max-age=0',
        },
      });
    }
    return passThrough();
  } catch {
    // Fail open: the gate itself must never break live traffic.
    return passThrough();
  }
}

// Intentionally no `export const config` with matcher exclusions:
// every route is guarded, including the /api and /socket.io rewrites.
