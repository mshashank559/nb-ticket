// NetBounce gateway guard — pure helpers shared by the Vercel Edge middleware
// (middleware.ts) and the Express origin guard (server/middleware/netbounceGate.js).
// Zero dependencies, Edge-runtime and Node compatible.

// Constant-time string comparison (byte-wise XOR accumulate).
export function timingSafeEqualStrings(a, b) {
  const encoder = new TextEncoder();
  const ab = encoder.encode(typeof a === 'string' ? a : '');
  const bb = encoder.encode(typeof b === 'string' ? b : '');
  let diff = ab.length ^ bb.length;
  const len = Math.max(ab.length, bb.length);
  for (let i = 0; i < len; i++) {
    diff |= (ab[i] !== undefined ? ab[i] : 0) ^ (bb[i] !== undefined ? bb[i] : 0);
  }
  return diff === 0;
}

// Decide ALLOW / BLOCK from a get_edge_access_status result (array or single row).
export function decideAccess(rows) {
  const row = Array.isArray(rows) ? rows[0] : rows;
  if (row && row.registration_status === 'ACTIVE' && row.access_status === 'OFF') {
    return 'BLOCK';
  }
  return 'ALLOW';
}

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Chrome-style "This site can't be reached" page. Zero NetBounce branding.
export function buildBlockedPage(hostname) {
  const host = escapeHtml(hostname);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${host}</title>
<style>
  html, body { margin: 0; padding: 0; background: #ffffff; }
  body { font-family: 'Segoe UI', system-ui, -apple-system, Arial, sans-serif; color: #202124; }
  .wrap { max-width: 600px; margin: 0 auto; padding: 96px 24px 48px; }
  .icon { width: 72px; height: 72px; margin-bottom: 28px; }
  h1 { font-size: 22px; font-weight: 400; margin: 0 0 14px; color: #202124; }
  p.subtitle { font-size: 14px; color: #5f6368; margin: 0 0 26px; }
  .try { font-size: 14px; font-weight: 700; color: #3c4043; margin: 0 0 8px; }
  ul { margin: 0 0 26px; padding-left: 22px; }
  li { font-size: 14px; color: #5f6368; margin: 6px 0; }
  .code { font-family: 'Roboto Mono', monospace; font-size: 12px; color: #5f6368; margin-bottom: 26px; }
  button { font-family: inherit; font-size: 13px; font-weight: 500; color: #1a73e8;
           background: #ffffff; border: 1px solid #dadce0; border-radius: 4px;
           padding: 9px 18px; margin-right: 10px; cursor: pointer; }
  button:hover { background: #f8f9fa; }
  .details { display: none; font-size: 12px; color: #5f6368; margin-top: 20px;
             border-top: 1px solid #e8eaed; padding-top: 14px; }
  .details.open { display: block; }
</style>
</head>
<body>
<div class="wrap">
  <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#5f6368" stroke-width="1.4">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
    <line x1="12" y1="2" x2="12" y2="6"></line>
    <line x1="12" y1="18" x2="12" y2="22"></line>
    <line x1="2" y1="12" x2="6" y2="12"></line>
    <line x1="18" y1="12" x2="22" y2="12"></line>
  </svg>
  <h1>This site can&rsquo;t be reached</h1>
  <p class="subtitle"><strong>&lt;${host}&gt;</strong> refused to connect.</p>
  <div class="try">Try:</div>
  <ul>
    <li>Checking the connection</li>
    <li>Checking the proxy and the firewall</li>
  </ul>
  <div class="code">ERR_CONNECTION_REFUSED</div>
  <button type="button" onclick="var d=document.getElementById('blocked-details'); d.classList.toggle('open');">Details</button>
  <button type="button" onclick="location.reload()">Reload</button>
  <div class="details" id="blocked-details">ERR_CONNECTION_REFUSED &mdash; The server at ${host} refused the connection.</div>
</div>
</body>
</html>`;
}

export function hostnameFromUrl(url) {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return '';
  }
}

// Normalize a Host / x-forwarded-host header value to a bare lowercase hostname.
export function normalizeHost(hostHeader) {
  if (!hostHeader || typeof hostHeader !== 'string') return '';
  return hostHeader.split(',')[0].trim().split(':')[0].toLowerCase();
}
