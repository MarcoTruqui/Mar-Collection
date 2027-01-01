// ============ GUEST PORTAL ("My booking" on truqui.com) ============
// Paste as a new file ("Guest Portal") in the WEBSITE API Apps Script, then add
// ONE line to doPost (see bottom) and deploy a new version.
//
// The website sends { action: 'guestLookup', code, lastName }.
//
// 1. "Bookings Marco" → tab Reservaciones
//      A = Código (Stays reservation code)  → finds the row
//      B = Huésped                          → the name the guest typed must be in it
//                                             (first name, last name or both)
//      F = "Huésped - Propiedad - Llegada - Salida" → the payment ID
//      M = Pagado?  "Si" → paid in full, nothing owed. Empty / No / No-ant →
//                   the balance comes from the payments below
// 2. "Saldos Marco" (separate file) → every year tab: 2026, 2027, 2028…
//    (a year tab that doesn't exist yet is simply skipped; "Copia de …" is ignored)
//      H = that same ID (can appear on several rows; all are added up)
//      C = Plataforma Pago
//        • PayPal paid (column O) BEFORE 3 Jul 2026 → amount L, currency M
//        • anything else (incl. PayPal on/after 3 Jul 2026) → amount Q, currency R
//
// Only a short summary goes back. Wrong code, wrong name, or a platform booking
// (Airbnb/VRBO/“API …” channels) all return { notFound: true }.

const GP_BOOKINGS_ID = '1gH3y5R1f8nL-Hf9IaZ9V6kBeEWMffbrMQOXs21LHCbY'; // "Bookings Marco"
const GP_RES_TAB = 'Reservaciones';
const GP_PAYMENTS_ID = '1W3zEZ3fD97XYfJv6d8zcjQb5b8pMfFun39hxArgXPsA'; // "Saldos Marco"
const GP_PAY_TABS = /^20(2[6-9]|[3-9]\d)$/; // tabs named just with the year, 2026 onwards
const GP_PAYPAL_SWITCH = '2026-07-03'; // PayPal before this date → L/M, from it on → Q/R

// Columns as letters → 0-based index
const GP_COL = l => l.toUpperCase().charCodeAt(0) - 65;
// Reservaciones
const R_CODE = GP_COL('A'), R_GUEST = GP_COL('B'), R_KEY = GP_COL('F'), R_PAID = GP_COL('M');
// Saldos Marco / year tabs (same columns every year)
const P_PLATFORM = GP_COL('C'), P_KEY = GP_COL('H'), P_AMOUNT_OLD = GP_COL('L'), P_CUR_OLD = GP_COL('M'),
      P_DATE = GP_COL('O'), P_AMOUNT = GP_COL('Q'), P_CUR = GP_COL('R'), P_DATE_IN = GP_COL('P');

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
// Any date the sheets use → 'yyyy-MM-dd' ('' if it can't be read)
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
  return '';
}
// "USD", "Banamex MXN", "MX", "BofA USD" … → 'USD' | 'MXN' | ''
function gpCur_(v) {
  const s = String(v || '').toUpperCase();
  if (/USD|DLLS?|DOLAR/.test(s)) return 'USD';
  if (/MXN|\bMX\b|PESO/.test(s)) return 'MXN';
  return '';
}
// The name typed must match the guest's name: every word typed has to be one of
// the words in column B ("Smith", "John", "John Smith" all work for John Smith).
function gpNameMatches_(typed, guestName) {
  const t = gpNorm_(typed), g = gpNorm_(guestName);
  if (t.length < 2 || !g) return false;
  const words = g.split(' ');
  if (t.split(' ').every(w => words.indexOf(w) !== -1)) return true;
  // Apostrophes/spaces typed differently: "OConnell" vs "O'Connell"
  const squash = s => s.replace(/ /g, '');
  return squash(t).length >= 4 && squash(g).indexOf(squash(t)) !== -1;
}

function guestLookup_(form) {
  const NOT_FOUND = { notFound: true };
  const code = String(form.code || '').trim().toUpperCase();
  if (!code) return NOT_FOUND;

  // ── 1. The reservation (Bookings Marco → Reservaciones) ──
  const res = SpreadsheetApp.openById(GP_BOOKINGS_ID).getSheetByName(GP_RES_TAB).getDataRange().getValues();
  const H = res[0];
  // Other details are still found by their header text, wherever they sit
  const hc = name => H.map(gpNorm_).indexOf(gpNorm_(name));
  const c = {
    villa: hc('Propiedad'), in: hc('Llegada'), out: hc('Salida'),
    usd: hc('Ganas (USD)'), mxn: hc('Ganas (MXN)'), usdmxn: hc('USD-MXN'),
    channel: hc('Canal'), status: hc('Status'), guests: hc('Huespedes'),
  };

  const matches = res.slice(1).filter(r => String(r[R_CODE]).trim().toUpperCase() === code);
  if (!matches.length) return NOT_FOUND;
  // If a code appears more than once (cancel + rebook), prefer the active row
  const row = matches.find(r => !/^cancel/.test(gpNorm_(r[c.status]))) || matches[0];

  const guestName = String(row[R_GUEST] || '').trim();
  if (!gpNameMatches_(form.lastName, guestName)) return NOT_FOUND;
  if (c.channel >= 0 && GP_EXCLUDED_CHANNEL.test(String(row[c.channel] || ''))) return NOT_FOUND;

  const usd = c.usd >= 0 ? gpNum_(row[c.usd]) : 0;
  const mxn = c.mxn >= 0 ? gpNum_(row[c.mxn]) : 0;
  const currency = usd > 0 ? 'USD' : 'MXN';
  const total = usd > 0 ? usd : mxn;
  // The stay's own exchange rate (MXN per USD), to add up payments made in the other currency
  const usdMxnTotal = c.usdmxn >= 0 ? gpNum_(row[c.usdmxn]) : 0;
  const rate = usd > 0 && usdMxnTotal > 0 ? usdMxnTotal / usd : 0;
  const key = String(row[R_KEY] || '').trim();

  // ── 2. Payments (Saldos Marco → year tabs), every row with the same ID in H ──
  let payments = [];
  if (key) {
    const k = gpNorm_(key);
    const seen = {};
    const rows = [];
    SpreadsheetApp.openById(GP_PAYMENTS_ID).getSheets()
      .filter(sh => GP_PAY_TABS.test(sh.getName().trim()))
      .forEach(sh => {
        const tab = sh.getName();
        sh.getDataRange().getValues().slice(1).filter(r => gpNorm_(r[P_KEY]) === k).forEach(r => {
          // The very same payment copied into another year's tab counts once
          const sig = [r[P_PLATFORM], gpDate_(r[P_DATE]), r[P_AMOUNT_OLD], r[P_AMOUNT]].join('|');
          if (seen[sig] && seen[sig] !== tab) return;
          seen[sig] = tab;
          rows.push(r);
        });
      });
    payments = rows
      .map(r => {
        const platform = String(r[P_PLATFORM] || '').trim();
        const paidOn = gpDate_(r[P_DATE]);
        const oldPaypal = /paypal/i.test(platform) && paidOn && paidOn < GP_PAYPAL_SWITCH;
        const amount = gpNum_(oldPaypal ? r[P_AMOUNT_OLD] : r[P_AMOUNT]);
        const cur = gpCur_(oldPaypal ? r[P_CUR_OLD] : r[P_CUR]) || currency;
        return { date: paidOn || gpDate_(r[P_DATE_IN]), amount: amount, method: platform, currency: cur };
      })
      .filter(x => x.amount > 0)
      .sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
  }

  // Add everything up in the stay's currency (other currency → the stay's own rate)
  let paid = 0, unconvertible = false;
  payments.forEach(x => {
    if (x.currency === currency) paid += x.amount;
    else if (rate) paid += currency === 'USD' ? x.amount / rate : x.amount * rate;
    else unconvertible = true;
  });
  paid = Math.round(paid * 100) / 100;

  const st = gpNorm_(row[c.status]);
  const cancelled = /^cancel/.test(st);
  // Column M "Si" (also "SI", "Sí", "Si (WA-MT)"…) → the team marked it fully paid
  const markedPaid = !cancelled && /^si\b/.test(gpNorm_(row[R_PAID]));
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
    paid: markedPaid ? total : paid,
    // Nothing is "pending" on a cancelled stay; if a payment can't be converted,
    // don't guess (null → the page shows "—" instead of an amount)
    pending: cancelled || markedPaid ? 0 : unconvertible ? null : Math.max(0, Math.round((total - paid) * 100) / 100),
    payments: payments,
  };
}

// ── In doPost, next to the other actions, add this ONE line: ──
//     if (form.action === 'guestLookup') return jsonOutput_(guestLookup_(form));
