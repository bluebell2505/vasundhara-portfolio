// Paste into Extensions > Apps Script of a Google Sheet, then Deploy > New deployment > Web app
// (Execute as: Me, Who has access: Anyone). Copy the /exec URL into GOOGLE_SCRIPT_URL.
const SECRET = "change-me-to-a-long-random-string"; // must equal GOOGLE_SCRIPT_SECRET
const TO = "vasundhara.dixit.25@gmail.com";

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.secret !== SECRET) return out({ ok: false });
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(["Time", "Name", "Email", "Project", "Message"]);
  sh.appendRow([new Date(), d.name, d.email, d.project, d.message]);
  MailApp.sendEmail({
    to: TO,
    replyTo: d.email,
    subject: "Portfolio message from " + d.name,
    body: "Name: " + d.name + "\nEmail: " + d.email + "\nProject: " + d.project + "\n\n" + d.message,
  });
  return out({ ok: true });
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
