// ============ GUEST PORTAL ("My booking" on truqui.com) ============
// Paste as a new file ("Guest Portal") in the WEBSITE API Apps Script, then add
// ONE line to doPost (see bottom) and deploy a new version.
//
// The website sends { action: 'guestLookup', code, lastName }. This reads the
// "Bookings Marco" workbook:
//   • Reservaciones  → the stay (by "Código" = the Stays reservation code)
//   • Saldos Marco   → payments, matched by the same
//                      "Huésped - Propiedad - Llegada - Salida" key your sheet uses
// and returns ONLY a short summary. Wrong code, wrong last name, or a platform
// booking (Airbnb/VRBO/“API …” channels) all return { notFound: true }.

const GP_SPREADSHEET_ID = '1gH3y5R1f8nL-Hf9IaZ9V6kBeEWMffbrMQOXs21LHCbY'; // "Bookings Marco"
const GP_RES_TAB = 'Reservaciones';
const GP_PAY_TAB = 'Saldos Marco';
const GP_EXCLUDED_CHANNEL = /^api\b|airbnb|vrbo|homeaway|booking\.com|expedia/i;
const GP_MONTHS = { ene: 1, feb: 2, mar: 3, abr: 4, may: 5, jun: 6, jul: 7, ago: 8, sep: 9, sept: 9, oct: 10, nov: 11, dic: 12,
                    jan: 1, apr: 4, aug: 8, dec: 12 };

function gpNorm_(s) {
  return String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}
function gpNum_(v) {
  if (typeof v === 'number') return v;
  const n = Number(String(v == null ? '' : v).replace(/[^0-9.\-]/g, ''));
  return isFinite(n) ? n : 0;
}
function gpDate_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  const s = String(v || '').trim();
  let m = s.match(/^(\d{1,2})[-\/ ]([a-zA-Z]{3,4})[-\/ ](\d{2,4})$/);          // 02-ene-2026
  if (m && GP_MONTHS[m[2].toLowerCase()]) {
    const y = m[3].length === 2 ? '20' + m[3] : m[3];
    return y + '-' + String(GP_MONTHS[m[2].toLowerCase()]).padStart(2, '0') + '-' + m[1].padStart(2, '0');
  }
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);                                // 02/01/2026 (dd/mm/yyyy)
  if (m) return m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0');
  return s;
}
// Column number (0-based) by header text, accent/case-insensitive. -1 if missing.
function gpCol_(headers, test) {
  const h = headers.map(gpNorm_);
  for (let i = 0; i < h.length; i++) if (typeof test === 'string' ? h[i] === gpNorm_(test) : test(h[i])) return i;
  return -1;
}

function guestLookup_(form) {
  const NOT_FOUND = { notFound: true };
  const code = String(form.code || '').trim().toUpperCase();
  const lastName = gpNorm_(form.lastName);
  if (!code || lastName.length < 2) return NOT_FOUND;

  const ss = SpreadsheetApp.openById(GP_SPREADSHEET_ID);

  // ── The reservation ──
  const res = ss.getSheetByName(GP_RES_TAB).getDataRange().getValues();
  const H = res[0];
  const c = {
    code: gpCol_(H, 'Código'), guest: gpCol_(H, 'Huésped'), villa: gpCol_(H, 'Propiedad'),
    in: gpCol_(H, 'Llegada'), out: gpCol_(H, 'Salida'),
    key: gpCol_(H, x => x.indexOf('huesped propiedad llegada salida') === 0),
    usd: gpCol_(H, 'Ganas (USD)'), mxn: gpCol_(H, 'Ganas (MXN)'), usdmxn: gpCol_(H, 'USD-MXN'),
    channel: gpCol_(H, 'Canal'), status: gpCol_(H, 'Status'), guests: gpCol_(H, 'Huespedes'),
  };

  const matches = res.slice(1).filter(r => String(r[c.code]).trim().toUpperCase() === code);
  if (!matches.length) return NOT_FOUND;
  // If a code appears more than once (cancel + rebook), prefer the active row
  const row = matches.find(r => !/^cancel/.test(gpNorm_(r[c.status]))) || matches[0];

  const guestName = String(row[c.guest] || '').trim();
  if ((' ' + gpNorm_(guestName) + ' ').indexOf(' ' + lastName + ' ') === -1) return NOT_FOUND;
  if (GP_EXCLUDED_CHANNEL.test(String(row[c.channel] || ''))) return NOT_FOUND;

  const usd = c.usd >= 0 ? gpNum_(row[c.usd]) : 0;
  const mxn = c.mxn >= 0 ? gpNum_(row[c.mxn]) : 0;
  let currency = usd > 0 ? 'USD' : 'MXN';
  let total = usd > 0 ? usd : mxn;
  const key = String(row[c.key] || '').trim();

  // ── Payments (Saldos Marco) ──
  const pay = ss.getSheetByName(GP_PAY_TAB).getDataRange().getValues();
  const P = pay[0];
  const p = {
    key: gpCol_(P, x => x.indexOf('cliente huesped') === 0 && x.indexOf('check out') > -1),
    amount: gpCol_(P, 'Monto Reportado'), via: gpCol_(P, 'Via Reportado'), mxn: gpCol_(P, 'MXN'),
    date: gpCol_(P, 'Fecha Reportado'), method: gpCol_(P, 'Plataforma Pago'),
  };
  const rows = key && p.key >= 0 ? pay.slice(1).filter(r => String(r[p.key]).trim() === key) : [];
  const payCur = r => (/^mx/i.test(String(r[p.via])) ? 'MXN' : (/usd/i.test(String(r[p.via])) ? 'USD' : currency));
  const mixed = rows.some(r => payCur(r) !== currency);

  let payments;
  if (mixed && p.mxn >= 0) {
    // Payments in a different currency than the stay → show everything in MXN
    currency = 'MXN';
    total = c.usdmxn >= 0 ? gpNum_(row[c.usdmxn]) : total;
    payments = rows.map(r => ({ date: gpDate_(r[p.date]), amount: gpNum_(r[p.mxn]), method: String(r[p.method] || ''), currency: 'MXN' }));
  } else {
    payments = rows.map(r => ({ date: gpDate_(r[p.date]), amount: gpNum_(r[p.amount]), method: String(r[p.method] || ''), currency: currency }));
  }
  payments = payments.filter(x => x.amount > 0);
  const paid = Math.round(payments.reduce((s, x) => s + x.amount, 0) * 100) / 100;

  const st = gpNorm_(row[c.status]);
  const cancelled = /^cancel/.test(st);
  return {
    code: code,
    guestFirstName: guestName.split(/\s+/)[0] || '',
    villa: String(row[c.villa] || '').trim(),
    checkin: gpDate_(row[c.in]),
    checkout: gpDate_(row[c.out]),
    guests: c.guests >= 0 ? (gpNum_(row[c.guests]) || null) : null,
    status: cancelled ? 'cancelled' : (st === 'activa' ? 'confirmed' : String(row[c.status] || '')),
    currency: currency,
    total: total,
    paid: paid,
    // Nothing is "pending" on a cancelled stay
    pending: cancelled ? 0 : Math.max(0, Math.round((total - paid) * 100) / 100),
    payments: payments,
  };
}

// ── In doPost, next to the other actions, add this ONE line: ──
//     if (form.action === 'guestLookup') return jsonOutput_(guestLookup_(form));
