// Paste this into the sheet: Extensions > Apps Script. See signup/README.md
function doPost(event) {
  const answer = body => ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const { email, name } = JSON.parse(event.postData.contents);
    if (!email) return answer({ ok: false });
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    const known = sheet.getRange("B:B").getValues().some(([cell]) => String(cell).toLowerCase() === email.toLowerCase());
    // The ' keeps a name such as "=1+1" as plain text, never a formula
    if (!known) sheet.appendRow([new Date(), "'" + email, name ? "'" + name : ""]);
    SpreadsheetApp.flush();
    return answer({ ok: true });
  } catch (error) {
    return answer({ ok: false });
  } finally {
    lock.releaseLock();
  }
}
