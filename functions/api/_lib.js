// Shared helpers for the Covert Agent 64 unlock API (Cloudflare Pages Functions + KV "CA64")
export const MAX_DEVICES = 3;
export const PRICE = '1.99';
export const CURRENCY = 'AUD';

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}

const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O/1/I
export function newCode() {
  const b = new Uint8Array(12);
  crypto.getRandomValues(b);
  let s = '';
  for (const x of b) s += ALPHA[x % ALPHA.length];
  return 'CA64-' + s.slice(0, 4) + '-' + s.slice(4, 8) + '-' + s.slice(8, 12);
}

export function normCode(c) {
  c = String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (c.startsWith('CA64')) c = c.slice(4);
  if (c.length !== 12) return '';
  return 'CA64-' + c.slice(0, 4) + '-' + c.slice(4, 8) + '-' + c.slice(8, 12);
}

export function cleanId(s, max = 64) {
  return String(s || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, max);
}

// Create (or return existing) code for a verified PayPal transaction
export async function issueForTx(env, tx, extra = {}) {
  const existing = await env.CA64.get('tx:' + tx);
  if (existing) return existing;
  let code;
  for (let i = 0; i < 5; i++) {
    code = newCode();
    if (!(await env.CA64.get('code:' + code))) break;
  }
  const rec = { tx, devices: [], created: new Date().toISOString(), revoked: false, ...extra };
  await env.CA64.put('code:' + code, JSON.stringify(rec));
  await env.CA64.put('tx:' + tx, code);
  return code;
}
