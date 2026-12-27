# Factory sale sign-ups and contact messages

The "Notify me" forms on Home, Factory Sale and in the footer add a row to a
Google Sheet. The Contact page adds a row to its "Messages" tab and emails the
message to the address at the top of `sheet.gs`.

Until the sheet is connected, sign-ups show a Facebook button and the contact
form opens the visitor's email app.

**Connect it:**

1. Open the sheet. Its first tab needs these headings in row 1: Date, Email,
   First name.
2. Choose Extensions > Apps Script, replace what is there with `sheet.gs`, and save.
3. Choose Deploy > New deployment > Web app. Set "Execute as" to yourself and
   "Who has access" to Anyone. Allow it, then copy the web app URL.
4. In Cloudflare, open the `hippeys-1` Worker > Settings > Variables and Secrets.
   Add one named `SIGNUP_SHEET_URL`, type **Secret**, with that URL.

The forms then switch over by themselves. Keep the URL private: anyone who has it can
add rows. It cannot be used to read the sheet.

**After changing `sheet.gs`:** paste it in again, then Deploy > Manage
deployments > Edit > New version. The URL stays the same.

**Turn it off:** delete that secret.

| File | What it does |
|---|---|
| `../js/signup.js` | Shows the sign-up forms and sends them |
| `../js/contact.js` | Sends the contact form |
| `worker.js` | Checks what people send and passes it to the sheet. Also starts `comments/worker.js` |
| `sheet.gs` | Adds the rows and emails the messages. A sign-up is added once per email address |
