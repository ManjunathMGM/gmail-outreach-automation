# Gmail Outreach Automation (Google Apps Script)

A simple outreach automation setup built using Google Sheets, Gmail, and Google Apps Script. I built this because I didn’t want to rely on external tools or extensions that are either paid or too rigid when free. So I decided to automate my own manual outreach work, which gets repetitive and honestly annoying to do every day.

---

## What’s Inside

This repo contains three small scripts that work together.

### 1) Initial Outreach Sender (sendBulkEmails.gs)

- Reads email IDs from a Google Sheet  
- Looks for a Gmail draft using a specific subject line and uses that draft as the email template  
- Sends the email to everyone listed in the Google Sheet  
- Keeps formatting and attachments exactly as they are in the draft  

You just write your email once, save it as a draft, and the script handles the rest.

---

### 2) Follow-Up Draft Generator (createDailyFollowUpDraftsFast.gs)

- Searches your sent emails using a specific subject  
- Finds emails sent between 3 to 10 days ago  
- Skips threads where someone has already replied  
- Creates follow-up drafts automatically  

The 3–10 day window is just what I use.  
You can change it in the code by editing:

`older_than:3d newer_than:10d`

You can also write your own follow-up message directly inside the script.

---

### 3) Draft Sender + Archiver (sendAndArchiveDraftsFast.gs)

- Sends prepared drafts in bulk  
- Optionally archives the threads after sending  

I archive outreach emails to keep my inbox clean during high-volume outreach. You can remove that part if you prefer not to archive.

---

## Why This Exists

Manual outreach gets messy and tedious fast:

- copy paste work  
- missed follow-ups  
- inconsistent messaging  
- inbox clutter  

This setup creates a simple flow:

Google Sheet → Gmail Draft → Automation → Logging

It keeps things structured while still giving you control.

---

## Important Notes

- Replace all placeholder values before running the scripts.
- Gmail has daily sending limits, so avoid sending very large volumes at once.
- The follow-up system is intentionally split into two steps. First create drafts, then send them. This reduces Gmail throttling and avoids sending large volumes in one run.
- You can modify the scripts however you want.
- All scripts log their activity (emails processed, sent, skipped, errors). You can view this in Apps Script under Execution log.
- You can also add buttons inside Google Sheets to run these scripts instead of opening Apps Script each time. The downside is you won’t see logs and accidental clicks can trigger the script. Choose whichever workflow works better for you.

Note:

When generating follow-ups, the reply will show:

TO: your email  
CC: the recipient  

This happens because of how `createDraftReplyAll()` works.

I could not figure out a cleaner way to structure the follow-up reply so it directly goes from my email to the recipient while still staying in the same thread.  
If you know a better way to fix this logic, feel free to suggest improvements.

---

## How To Use

1. Open a Google Sheet  
2. Go to Extensions → Apps Script  
3. Paste the script you want to use  
4. Replace the placeholders like:
   - sheet name  
   - Gmail draft subject  
   - follow-up message 
5. Click Run  
6. Grant permissions when Google asks  

That’s it.

---

## Extra Note

This was vibe coded and built for my own use case.  
You are free to tweak, improve, and modify it however you like.

Also, if you know a simpler or better way to run this entire workflow using free tools or a different setup, feel free to suggest. Always open to improvements :)
