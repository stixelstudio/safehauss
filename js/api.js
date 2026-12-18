/* SafeHauss Journey — Phase 2 API client (talks to the Google Apps Script web app).
   Loaded by guest.html and host.html. With no API_URL set, or with ?demo=1, the app stays in DEMO mode.
   Browser storage here holds only a short host session id / the guest link token for this tab (sessionStorage):
   it is NOT secure storage and never holds PINs, unit numbers or Wi-Fi passwords. */
(function () {
  'use strict';
  const SH = (window.SH = window.SH || {});

  /* Paste the web-app URL here after deploying (Deploy → Web app → URL ending in /exec). */
  SH.API_URL = SH.API_URL || 'https://script.google.com/macros/s/AKfycbwIHi1pQnxCykwH6Cfohv8saRH1vdy5AW9OJEq5uuzsajO8SqD8tB5DAbcGkR5f_XjC/exec';
  /* Google OAuth Client ID (Web) for host sign-in — not a secret. */
  SH.GOOGLE_CLIENT_ID = SH.GOOGLE_CLIENT_ID || '230126397573-83u06u9m0g3urrl0bbmmvqcdjb0g1mph.apps.googleusercontent.com';

  const SS = window.sessionStorage, K_T = 'sh7_t', K_S = 'sh7_sess';
  const TIMEOUT_MS = 25000;
  const READ_ONLY = /^(ping|guest\.get|guest\.access|guest\.qr|host\.me|host\.boot|host\.dashboard|bk\.(list|get|quote)|settings\.get|audit\.list|pay\.file|notice\.list|ical\.get)$/;

  class ApiError extends Error { constructor(code, msg, data) { super(msg || code); this.code = code; this.data = data; } }

  const live = () => !!SH.API_URL && !/[?&]demo=1\b/.test(location.search);

  async function post(body) {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
    try {
      // text/plain = "simple" request → no CORS preflight (Apps Script cannot answer OPTIONS)
      const r = await fetch(SH.API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow', cache: 'no-store', credentials: 'omit', signal: ctl.signal });
      if (!r.ok) throw new ApiError('SERVER', 'HTTP ' + r.status);
      try { return await r.json(); } catch (e) { throw new ApiError('SERVER', 'Bad response from server (not JSON)'); }
    } finally { clearTimeout(timer); }
  }

  async function call(action, data) {
    if (!live()) throw new ApiError('DEMO', 'Demo mode — no server');
    const body = Object.assign({}, data || {}, { action });
    let res;
    try { res = await post(body); } catch (e) {
      if (e instanceof ApiError) throw e;
      if (!READ_ONLY.test(action)) throw new ApiError('NETWORK', 'No connection — please try again');
      try { res = await post(body); } catch (e2) { throw new ApiError('NETWORK', 'No connection — please try again'); } // one retry for reads
    }
    if (!res || res.ok !== true) {
      const err = new ApiError((res && res.err) || 'SERVER', res && res.msg, res && res.data);
      if (err.code === 'AUTH' && body.session) { SS.removeItem(K_S); window.dispatchEvent(new CustomEvent('sh:signin')); }
      throw err;
    }
    return res;
  }

  /* ---------- guest ---------- */
  function guestToken() {
    const m = /[#&]t=([0-9a-f]{64})\b/.exec(location.hash);
    if (m) {
      SS.setItem(K_T, m[1]);
      history.replaceState(null, '', location.pathname + location.search); // keep the token out of the address bar
    }
    return SS.getItem(K_T) || '';
  }
  const guest = (action, data) => call(action, Object.assign({}, data, { t: guestToken() }));

  /** Ask the server for the private access details. Returns {until, items}. Never stored anywhere. */
  const reveal = () => guest('guest.access');

  /* ---------- host ---------- */
  const session = () => SS.getItem(K_S) || '';
  async function signIn(idToken) {
    const r = await call('host.login', { idToken });
    SS.setItem(K_S, r.session);
    return { email: r.email, role: r.role, name: r.name };
  }
  async function signOut() { try { await call('host.logout', { session: session() }); } catch (e) { /* already gone */ } SS.removeItem(K_S); }
  const host = (action, data) => call(action, Object.assign({}, data, { session: session() }));

  /* ---------- files (receipt / refund QR) ---------- */
  const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
  function fileToUpload(file) {
    return new Promise((resolve, reject) => {
      if (!file) return reject(new ApiError('INVALID', 'Choose a file'));
      if (OK_TYPES.indexOf(file.type) < 0) return reject(new ApiError('INVALID', 'Only JPG, PNG, WEBP or PDF'));
      if (file.size > 5 * 1024 * 1024) return reject(new ApiError('INVALID', 'File is larger than 5 MB'));
      const fr = new FileReader();
      fr.onload = () => resolve({ name: file.name.slice(0, 80), mime: file.type, b64: String(fr.result).split(',')[1] || '' });
      fr.onerror = () => reject(new ApiError('INVALID', 'File could not be read'));
      fr.readAsDataURL(file);
    });
  }

  guestToken(); // take the token out of the address bar as soon as the page loads

  SH.api = { live, call, guest, guestToken, reveal, host, session, signIn, signOut, fileToUpload, ApiError };
})();
