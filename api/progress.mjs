import { createHash, timingSafeEqual } from 'node:crypto';
import { del, get, put } from '@vercel/blob';
import saves from '../js/merge.js'; // the same file the page loads, so both join two saves in the same way

const NO_STORE = { 'Cache-Control': 'no-store' };
const MAX_BYTES = 2 * 1024 * 1024;
const PERSONAL_PATH = 'progress/personal.json';

/* With SAVE_PASS set on Vercel, the save only opens with that passphrase. Without it, anyone who knows the address can read or overwrite the save.
   It comes in the header X-Save-Pass, or in the body when the page is just closing, because sendBeacon can't send headers. */
const wanted = () => (process.env.SAVE_PASS || '').trim(), sha = s => createHash('sha256').update(s).digest();
async function refused(request, given) {
  if (!wanted()) return null;
  try { given ??= decodeURIComponent(request.headers.get('x-save-pass') || ''); } catch { given = ''; }
  if (timingSafeEqual(sha(String(given).trim()), sha(wanted()))) return null;
  await new Promise(go => setTimeout(go, 400)); // so that trying one phrase after another takes forever
  return Response.json({ error: 'locked' }, { status: 401, headers: NO_STORE });
}

async function readExistingBlob(path) {
  try {
    const result = await get(path, { access: 'private' });
    if (!result || result.statusCode !== 200 || !result.stream) return null;
    const text = await new Response(result.stream).text();
    return JSON.parse(text);
  } catch (err) {
    const msg = String(err?.message || err || '');
    if (/not\s*found|404|BlobNotFoundError/i.test(msg)) return null;
    throw err;
  }
}

export async function GET(request) {
  const url = new URL(request.url);
  if (url.searchParams.get('health') === '1') {
    return Response.json(
      { ok: true, blobConfigured: Boolean(process.env.BLOB_READ_WRITE_TOKEN), passphrase: Boolean(wanted()) },
      { status: 200, headers: NO_STORE }
    );
  }
  const no = await refused(request); if (no) return no;
  try {
    const data = await readExistingBlob(PERSONAL_PATH);
    if (!data) return Response.json({ found: false }, { status: 200, headers: NO_STORE });
    return Response.json({ found: true, data }, { status: 200, headers: NO_STORE });
  } catch (err) {
    return Response.json({ error: 'Failed to read progress.', detail: String(err?.message || err || '') }, { status: 500, headers: NO_STORE });
  }
}

async function saveHandler(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body.' }, { status: 400, headers: NO_STORE });
  }
  const no = await refused(request, body?.pass); if (no) return no;
  const incoming = body?.data;
  if (!incoming || typeof incoming !== 'object' || typeof incoming.ans !== 'number') {
    return Response.json({ error: 'Invalid progress payload.' }, { status: 400, headers: NO_STORE });
  }
  try {
    // Merge with existing personal cloud save unless an explicit reset was requested.
    const existing = body?.reset ? null : await readExistingBlob(PERSONAL_PATH);
    const merged = existing ? saves.mergeStates(incoming, existing) : incoming;
    const payload = JSON.stringify(merged);
    if (Buffer.byteLength(payload, 'utf8') > MAX_BYTES) {
      return Response.json({ error: 'Progress payload too large.' }, { status: 413, headers: NO_STORE });
    }
    await put(PERSONAL_PATH, payload, {
      access: 'private',
      allowOverwrite: true,
      addRandomSuffix: false,
      contentType: 'application/json',
    });
    return Response.json({ ok: true, savedAt: Date.now(), data: merged }, { status: 200, headers: NO_STORE });
  } catch (err) {
    return Response.json({ error: 'Failed to save progress.', detail: String(err?.message || err || '') }, { status: 500, headers: NO_STORE });
  }
}

export async function DELETE(request) {
  const no = await refused(request); if (no) return no;
  try {
    await del(PERSONAL_PATH);
    return Response.json({ ok: true }, { status: 200, headers: NO_STORE });
  } catch (err) {
    const msg = String(err?.message || err || '');
    if (/not\s*found|404|BlobNotFoundError/i.test(msg)) {
      return Response.json({ ok: true }, { status: 200, headers: NO_STORE });
    }
    return Response.json({ error: 'Failed to reset progress.', detail: msg }, { status: 500, headers: NO_STORE });
  }
}

export const PUT = saveHandler;
export const POST = saveHandler;
