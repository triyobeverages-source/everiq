/**
 * Everiq orders → Google Sheet.
 *
 * Paste this whole file into the Google Sheet's Extensions → Apps Script editor
 * (replacing what is there), put your own secret text in SECRET below, then
 * Deploy → New deployment → Web app, Execute as: Me, Who has access: Anyone.
 * Copy the Web app URL into Vercel as ORDERS_SHEET_URL, and the same secret text
 * as ORDERS_SHEET_SECRET. Full steps: README.md, "Orders Google Sheet".
 *
 * The website sends each paid order here once it is confirmed. An order is never
 * added twice: if its Razorpay order id is already in the sheet, it is skipped.
 */
const SECRET = "PASTE-YOUR-SECRET-HERE";
const SHEET_NAME = "Orders";
const HEADERS = [
  "Received (IST)", "Order number", "Mode", "Name", "Phone", "Email",
  "Address line 1", "Address line 2", "City", "State", "PIN code",
  "Items", "Cans paid for", "Free cans", "Total (Rs.)", "Payment method",
  "Razorpay payment id", "Razorpay order id",
];
const ORDER_ID_COLUMN = HEADERS.indexOf("Razorpay order id") + 1;

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: "bad-request" });
  }
  if (!data || data.secret !== SECRET || SECRET === "PASTE-YOUR-SECRET-HERE") return reply({ ok: false, error: "secret" });
  const row = data.row;
  if (!Array.isArray(row) || row.length !== HEADERS.length) return reply({ ok: false, error: "bad-row" });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sheet = getSheet();
    const orderId = String(row[ORDER_ID_COLUMN - 1]);
    const last = sheet.getLastRow();
    if (last > 1) {
      const found = sheet.getRange(2, ORDER_ID_COLUMN, last - 1, 1).createTextFinder(orderId).matchEntireCell(true).findNext();
      if (found) return reply({ ok: true, duplicate: true });
    }
    // A leading ' keeps Sheets from reading text like "+91 …" or "=…" as a formula.
    sheet.appendRow(row.map((v) => (typeof v === "string" && /^[=+\-@]/.test(v) ? "'" + v : v)));
    return reply({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = book.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
