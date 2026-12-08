// Owner tools: list codes, revoke/restore a code, reset its devices, or issue a free code.
//   /api/admin?k=ADMIN_KEY                      -> list all codes
//   /api/admin?k=ADMIN_KEY&revoke=CODE          -> switch a code off
//   /api/admin?k=ADMIN_KEY&restore=CODE         -> switch it back on
//   /api/admin?k=ADMIN_KEY&reset=CODE           -> clear its devices
//   /api/admin?k=ADMIN_KEY&gift=NOTE            -> make a free code (e.g. for a reviewer)
//   /api/admin?k=ADMIN_KEY&log=1                -> last PayPal notifications
import { json, normCode, issueForTx, cleanId } from './_lib.js';

export async function onRequestGet({ request, env }) {
  const u = new URL(request.url);
  if (!env.ADMIN_KEY || u.searchParams.get('k') !== env.ADMIN_KEY) return json({ ok: false }, 401);

  const edit = async (param, fn) => {
    const code = normCode(u.searchParams.get(param));
    const raw = code && (await env.CA64.get('code:' + code));
    if (!raw) return json({ ok: false, error: 'unknown code' }, 404);
    const rec = JSON.parse(raw); fn(rec);
    await env.CA64.put('code:' + code, JSON.stringify(rec));
    return json({ ok: true, code, rec });
  };
  if (u.searchParams.has('revoke')) return edit('revoke', r => { r.revoked = true; r.revokedReason = 'owner'; });
  if (u.searchParams.has('restore')) return edit('restore', r => { r.revoked = false; });
  if (u.searchParams.has('reset')) return edit('reset', r => { r.devices = []; });
  if (u.searchParams.has('gift')) {
    const code = await issueForTx(env, 'GIFT-' + Date.now(), { note: cleanId(u.searchParams.get('gift'), 60), gift: true });
    return json({ ok: true, code });
  }
  if (u.searchParams.has('log')) {
    const l = await env.CA64.list({ prefix: 'ipnlog:' });
    const out = [];
    for (const k of l.keys.slice(-50)) out.push(JSON.parse((await env.CA64.get(k.name)) || '{}'));
    return json({ ok: true, log: out });
  }
  const list = await env.CA64.list({ prefix: 'code:' });
  const codes = [];
  for (const k of list.keys) {
    const r = JSON.parse((await env.CA64.get(k.name)) || '{}');
    codes.push({ code: k.name.slice(5), devices: (r.devices || []).length, revoked: !!r.revoked, created: r.created, email: r.email || '', gift: !!r.gift, note: r.note || '' });
  }
  codes.sort((a, b) => (a.created < b.created ? 1 : -1));
  return json({ ok: true, count: codes.length, codes });
}
