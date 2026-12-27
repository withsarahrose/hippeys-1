// Paste this into the sheet: Extensions > Apps Script. See signup/README.md
const SEND_MESSAGES_TO = "mattf@hippeysmeats.com";

// The ' keeps something typed as "=1+1" as plain text, never a formula
const plain = value => value ? "'" + value : "";

function doPost(event) {
  const answer = body => ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const entry = JSON.parse(event.postData.contents);
    const book = SpreadsheetApp.getActiveSpreadsheet();
    if (!entry.email) return answer({ ok: false });
    if (entry.type === "signup") addSignUp(book, entry);
    else if (entry.type === "message") addMessage(book, entry);
    else return answer({ ok: false });
    SpreadsheetApp.flush();
    return answer({ ok: true });
  } catch (error) {
    console.error(error);
    return answer({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

function addSignUp(book, { email, name }) {
  const sheet = book.getSheets()[0];
  const known = sheet.getRange("B:B").getValues().some(([cell]) => String(cell).toLowerCase() === email.toLowerCase());
  if (!known) sheet.appendRow([new Date(), plain(email), plain(name)]);
}

function addMessage(book, { email, name, phone, reason, product, message }) {
  let sheet = book.getSheetByName("Messages");
  if (!sheet) {
    sheet = book.insertSheet("Messages", book.getSheets().length); // after the sign-ups
    sheet.appendRow(["Date", "Name", "Email", "Phone", "Reason", "Product", "Message"]);
  }
  sheet.appendRow([new Date(), name, email, phone, reason, product, message].map((cell, i) => i ? plain(cell) : cell));
  try {
    MailApp.sendEmail({
      to: SEND_MESSAGES_TO, replyTo: email, subject: "Website message: " + reason,
      body: ["Name: " + name, "Email: " + email, "Phone: " + (phone || "Not provided"),
        "Product: " + (product || "No particular one"), "", message].join("\n"),
    });
  } catch (error) {
    console.error(error); // the message is still in the sheet
  }
}
