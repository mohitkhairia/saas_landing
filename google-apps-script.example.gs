/**
 * Google Apps Script — receives contact form submissions and appends a row
 * to a Google Sheet. Deploy as a Web App ("Execute as: Me", "Who has access:
 * Anyone") and copy the URL into GOOGLE_SHEET_WEBHOOK_URL in .env.local.
 *
 * Setup:
 *   1. Create a Google Sheet. Add a tab named "Contacts".
 *   2. Open Extensions → Apps Script. Paste this file in.
 *   3. Replace SHEET_ID below with the ID from your sheet's URL
 *      (https://docs.google.com/spreadsheets/d/<SHEET_ID>/edit).
 *   4. Click Deploy → New deployment → type: Web app.
 *      - Description: "Contact form webhook"
 *      - Execute as: Me
 *      - Who has access: Anyone (with the link)
 *   5. Copy the deployment URL. Put it in .env.local as GOOGLE_SHEET_WEBHOOK_URL.
 */

const SHEET_ID = "REPLACE_WITH_YOUR_SHEET_ID";
const SHEET_NAME = "Contacts";

const HEADERS = [
  "timestamp",
  "name",
  "email",
  "company",
  "budget",
  "timeline",
  "services",
  "message",
  "userAgent",
  "referer",
];

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);

    const ss = SpreadsheetApp.openById(SHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

    // Ensure header row.
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    }

    const row = HEADERS.map(function (h) {
      return body[h] || "";
    });
    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput("ok");
}
