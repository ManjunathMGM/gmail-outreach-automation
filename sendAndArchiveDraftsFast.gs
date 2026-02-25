/**
 * DRAFT SENDER + ARCHIVER AUTOMATION
 *
 * Purpose:
 * Sends existing Gmail drafts in bulk and archives the email threads
 * after sending to keep the inbox clean.
 *
 * Workflow:
 * 1. Fetch all Gmail drafts.
 * 2. Process drafts in batches (up to 500 per run).
 * 3. Skip drafts without recipients.
 * 4. Send draft emails.
 * 5. Archive the corresponding threads.
 * 6. Log progress and final metrics.
 *
 * Use Case:
 * - Outreach campaigns
 * - Follow-ups prepared earlier
 * - Batch sending with inbox hygiene
 */

function sendAndArchiveDraftsFast() {

  Logger.log("=== DRAFT SENDER STARTED ===");

  // Fetch all drafts from Gmail
  var drafts = GmailApp.getDrafts();
  var totalDetected = drafts.length;

  // Safety cap: process max 500 drafts in one run
  var limit = Math.min(500, totalDetected);

  // Metrics tracking
  var attempted = 0;
  var sent = 0;
  var archived = 0;
  var skipped = 0;
  var errors = 0;

  Logger.log("Drafts detected: " + totalDetected);
  Logger.log("Processing: " + limit);


  // === MAIN LOOP ===

  for (var i = 0; i < limit; i++) {

    try {
      var draft = drafts[i];
      var message = draft.getMessage();

      // Skip drafts with no recipient
      if (!message.getTo()) {
        skipped++;
        continue;
      }

      attempted++;

      // Send the draft email
      draft.send();
      sent++;

      // Archive the email thread after sending
      /**  I archive outreach emails to prevent my inbox from getting cluttered and to keep
      outreach threads organized separately. You can remove the below two lines 
      if you don't want emails to be archived. */
      
      message.getThread().moveToArchive();
      archived++;

      // Progress log every 10 drafts
      if ((i + 1) % 10 === 0) {
        Logger.log(
          "Progress → Checked: " + (i + 1) +
          " | Sent: " + sent +
          " | Archived: " + archived +
          " | Skipped: " + skipped +
          " | Errors: " + errors
        );
      }

    } catch (e) {
      errors++;
      Logger.log("Error at draft #" + (i + 1) + ": " + e.toString());
    }
  }


  // === FINAL REPORT ===

  Logger.log("=== FINAL REPORT ===");
  Logger.log("Detected: " + totalDetected);
  Logger.log("Attempted: " + attempted);
  Logger.log("Sent: " + sent);
  Logger.log("Archived: " + archived);
  Logger.log("Skipped: " + skipped);
  Logger.log("Errors: " + errors);
  Logger.log("=== DRAFT SENDER FINISHED ===");
}
