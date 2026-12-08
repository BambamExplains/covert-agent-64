// PayPal Instant Payment Notification listener.
// PayPal posts here after every payment; we verify the message with PayPal, then issue a unique code.
import { issueForTx, cleanId, PRICE, CURRENCY } from './_lib.js';

export async function onRequestPost({ request, env }) {
  const raw = await request.text();
  // Verify with PayPal (echo the message back with cmd=_notify-validate)
  const v = await fetch('https://ipnpb.paypal.com/cgi-bin/webscr', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded', 'user-agent': 'CA64-IPN' },
    body: 'cmd=_notify-validate&' + raw,
  });
  const verdict = (await v.text()).trim();
  const p = new URLSearchParams(raw);
  const log = {
    at: new Date().toISOString(), verdict, tx: p.get('txn_id'), status: p.get('payment_status'),
    gross: p.get('mc_gross'), cur: p.get('mc_currency'), receiver: p.get('receiver_email'), custom: p.get('custom'),
  };
  await env.CA64.put('ipnlog:' + Date.now() + ':' + Math.random().toString(36).slice(2, 6), JSON.stringify(log), { expirationTtl: 60 * 60 * 24 * 90 });
  if (verdict !== 'VERIFIED') return new Response('ignored', { status: 200 });

  const tx = cleanId(p.get('txn_id'));
  const ok =
    tx &&
    p.get('payment_status') === 'Completed' &&
    p.get('mc_currency') === CURRENCY &&
    parseFloat(p.get('mc_gross') || '0') >= parseFloat(PRICE) - 0.001 &&
    (!env.RECEIVER || (p.get('receiver_email') || '').toLowerCase() === env.RECEIVER.toLowerCase());

  if (ok) {
    const code = await issueForTx(env, tx, { email: p.get('payer_email') || '', claim: cleanId(p.get('custom')) });
    const claim = cleanId(p.get('custom'));
    if (claim) await env.CA64.put('claim:' + claim, code, { expirationTtl: 60 * 60 * 24 * 30 });
  } else if (tx && (p.get('payment_status') === 'Refunded' || p.get('payment_status') === 'Reversed')) {
    // refund / chargeback: switch the original code off
    const parent = cleanId(p.get('parent_txn_id'));
    const code = parent && (await env.CA64.get('tx:' + parent));
    if (code) {
      const rec = JSON.parse((await env.CA64.get('code:' + code)) || '{}');
      rec.revoked = true; rec.revokedReason = p.get('payment_status');
      await env.CA64.put('code:' + code, JSON.stringify(rec));
    }
  }
  return new Response('ok', { status: 200 });
}
