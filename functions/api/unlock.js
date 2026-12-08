// Check a code and register this device (max 3 per code). Returns the key that opens missions 2-20.
import { json, normCode, cleanId, MAX_DEVICES } from './_lib.js';

export async function onRequestPost({ request, env }) {
  let body = {};
  try { body = await request.json(); } catch (e) {}
  const code = normCode(body.code);
  const device = cleanId(body.device, 40);
  if (!code || device.length < 8) return json({ ok: false, error: 'bad' }, 400);

  const raw = await env.CA64.get('code:' + code);
  if (!raw) return json({ ok: false, error: 'unknown' }, 404);
  const rec = JSON.parse(raw);
  if (rec.revoked) return json({ ok: false, error: 'revoked' }, 403);

  if (!rec.devices.includes(device)) {
    if (rec.devices.length >= MAX_DEVICES) return json({ ok: false, error: 'limit', max: MAX_DEVICES }, 403);
    rec.devices.push(device);
    rec.last = new Date().toISOString();
    await env.CA64.put('code:' + code, JSON.stringify(rec));
  }
  return json({ ok: true, key: env.MASTER_KEY, devices: rec.devices.length, max: MAX_DEVICES });
}
