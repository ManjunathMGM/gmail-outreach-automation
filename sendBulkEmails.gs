/**
 * BULK OUTREACH AUTOMATION SCRIPT
 *
 * Strategy:
 * 1. Collect recipient emails from a Google Sheet.
 * 2. Use a pre-written Gmail draft (for personalization + attachments).
 * 3. Send structured outreach emails in bulk.
 * 4. Log success and failure for tracking performance.
 *
 * Setup Required:
 * - Replace ENTER_SHEET_NAME_HERE with your sheet tab name.
 * - Replace ENTER_DRAFT_SUBJECT_HERE with your exact Gmail draft subject.
 * - Ensure emails are listed in the specified column.
 */

function sendBulkEmails() {
  const SHEET_NAME = "Sheet1";
  const DRAFT_SUBJECT = "Exploring Opportunities to Contribute to Your Team";
  const EMAIL_COLUMN_RANGE = "A2:A"; // Change column if emails are not in Column A


  // === STEP 1: CONNECT TO GOOGLE SHEET ===

  const sheet = SpreadsheetApp
    .getActiveSpreadsheet()
    .getSheetByName(SHEET_NAME);

  if (!sheet) {
    throw new Error("Sheet not found. Please verify the sheet name.");
  }


  // === STEP 2: FETCH CLEAN EMAIL LIST ===
  // - Reads from specified column
  // - Removes empty cells
  // - Trims whitespace

  const emails = sheet
    .getRange(EMAIL_COLUMN_RANGE + sheet.getLastRow())
    .getValues()
    .flat()
    .map(e => e.toString().trim())
    .filter(e => e);

  if (emails.length === 0) {
    throw new Error("No email addresses found in the specified column.");
  }


  // === STEP 3: FETCH GMAIL DRAFT ===
  // This ensures:
  // - Formatting stays intact
  // - Attachments are preserved
  // - Content can be edited without touching code

  const drafts = GmailApp.getDrafts();
  const draft = drafts.find(d =>
    d.getMessage().getSubject() === DRAFT_SUBJECT
  );

  if (!draft) {
    throw new Error("Draft with the specified subject was not found.");
  }

  const message = draft.getMessage();
  const subject = message.getSubject();
  const body = message.getBody();
  const attachments = message.getAttachments();


  // === STEP 4: SEND EMAILS + TRACK PERFORMANCE ===

  let sentCount = 0;
  let failedCount = 0;

  emails.forEach((email, index) => {
    try {

      GmailApp.sendEmail(email, subject, " ", {
        htmlBody: body,
        attachments: attachments
      });

      sentCount++;
      console.log(`Sent ${sentCount}/${emails.length} → ${email}`);

    } catch (err) {

      failedCount++;
      console.log(`Failed at ${index + 1}/${emails.length} → ${email}`);
      console.log(err.message);
    }
  });


  // === FINAL REPORT ===

  console.log("=================================");
  console.log("OUTREACH SUMMARY");
  console.log(`Total emails processed: ${emails.length}`);
  console.log(`Successfully sent: ${sentCount}`);
  console.log(`Failed deliveries: ${failedCount}`);
  console.log("=================================");
}
