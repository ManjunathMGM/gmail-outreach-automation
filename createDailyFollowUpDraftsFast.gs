/**
 * DAILY FOLLOW-UP DRAFT AUTOMATION
 *
 * Purpose:
 * Automatically creates follow-up email drafts for outreach emails
 * that were sent earlier but haven't received replies.
 *
 * Workflow:
 * 1. Search sent emails with a specific subject.
 * 2. Filter emails sent between 3–10 days ago.
 * 3. Skip threads with multiple back-and-forth replies.
 * 4. Create a follow-up draft reply in Gmail.
 *
 * Setup Required:
 * - Replace ENTER_SUBJECT_TO_SEARCH with your outreach email subject.
 * - Paste your follow-up message in ENTER_YOUR_FOLLOWUP_MESSAGE_HERE.
 */

function createDailyFollowUpDraftsFast() {

  // === CONFIGURATION ===

  var subjectToSearch = "ENTER_SUBJECT_TO_SEARCH";

  // === FOLLOW-UP MESSAGE ===
  // Paste your follow-up email HTML/text below.
  // You can copy it directly from a Gmail draft if needed.

  var followUpMessage = `
    ENTER_YOUR_FOLLOWUP_MESSAGE_HERE
  `;


  // === SEARCH SENT EMAIL THREADS ===
  // Filters:
  // - Must be in Sent
  // - Must match subject
  // - Sent between 3 to 10 days ago

  Logger.log("=== DAILY FOLLOW-UP STARTED ===");

  var query = 'in:sent subject:"' + subjectToSearch + '" older_than:3d newer_than:10d';
  var threads = GmailApp.search(query);

  Logger.log("Threads detected: " + threads.length);


  // === METRICS TRACKING ===

  var draftsCreated = 0;
  var skipped = 0;
  var errors = 0;


  // === MAIN LOOP ===

  for (var i = 0; i < threads.length; i++) {

    // Progress logging every 100 threads
    if ((i + 1) % 100 === 0) {
      Logger.log(
        "Progress → Checked: " + (i + 1) +
        "/" + threads.length +
        " | Drafts: " + draftsCreated +
        " | Skipped: " + skipped +
        " | Errors: " + errors
      );
    }

    var thread = threads[i];
    var messages = thread.getMessages();

    // Skip if there are multiple replies already
    if (messages.length !== 1) {
      skipped++;
      continue;
    }

    try {

      // Create follow-up draft reply
      thread.createDraftReplyAll("", {
        htmlBody: followUpMessage
      });

      draftsCreated++;

    } catch (e) {

      errors++;
      Logger.log("Error on thread #" + (i + 1) + " → " + e.toString());
    }
  }


  // === FINAL REPORT ===

  Logger.log("=== FINAL REPORT ===");
  Logger.log("Drafts created: " + draftsCreated);
  Logger.log("Skipped: " + skipped);
  Logger.log("Errors: " + errors);
  Logger.log("=== DAILY FOLLOW-UP FINISHED ===");
}
