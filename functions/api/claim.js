// After paying, the unlock page asks here for the buyer's code (by claim id, or by PayPal transaction id).
import { json, cleanId } from './_lib.js';

export async function onRequestGet({ request, env }) {
  const u = new URL(request.url);
  const claim = cleanId(u.searchParams.get('id'));
  const tx = cleanId(u.searchParams.get('tx'));
  let code = null;
  if (claim) code = await env.CA64.get('claim:' + claim);
  if (!code && tx) code = await env.CA64.get('tx:' + tx);
  if (!code) return json({ ok: false, pending: true });
  return json({ ok: true, code });
}
