# Factory sale sign-ups

The "Notify me" forms on Home, Factory Sale and in the footer add a row to a
Google Sheet. Until the sheet is connected, visitors see a Facebook button.

**Connect it:**

1. Open the sheet. Its first tab needs these headings in row 1: Date, Email,
   First name.
2. Choose Extensions > Apps Script, replace what is there with `sheet.gs`, and save.
3. Choose Deploy > New deployment > Web app. Set "Execute as" to yourself and
   "Who has access" to Anyone. Allow it, then copy the web app URL.
4. In Cloudflare, open the `hippeys-1` Worker > Settings > Variables and Secrets.
   Add one named `SIGNUP_SHEET_URL`, type **Secret**, with that URL.

The forms then show by themselves. Keep the URL private: anyone who has it can
add rows. It cannot be used to read the sheet.

**Turn it off:** delete that secret.

| File | What it does |
|---|---|
| `../js/signup.js` | Shows the forms and sends them |
| `worker.js` | Checks each sign-up and passes it to the sheet. Also starts `comments/worker.js` |
| `sheet.gs` | Adds the row, once per email address |
