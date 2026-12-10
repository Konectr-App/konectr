# Konectr Bug Log

> Since 2026-10-05 founder reports go straight to GitHub Issues. Index of the last 30 days: `docs/FOUNDER_ISSUES.md`.

**Capture inbox only (since 2026-10-01).** The tracker for every bug and task is GitHub Issues in
`Konectr/konectr-mvp` (`Development/docs/ENGINEERING.md`). Log here only when you can't reach GitHub (phone
without the GitHub app, a cloud session without issue access). The next Mac session turns each Open entry
into an issue (quoting BUG-NNN), moves it to "Moved to issues" with the issue number, and works it there.
This file never holds status.

**Rules**
- Log sessions only append entries. No code changes happen in a logging session.
- Newest bugs go at the top of "Open".
- Each Open entry becomes a GitHub issue at the next Mac session; status lives on the issue, not here.

**Entry format**

```
### BUG-NNN · <short title>
- **Logged:** YYYY-MM-DD
- **Area:** web (konectr.app) / mobile iOS / mobile Android / backend / other
- **Page / screen:** <URL or screen name>
- **What happened:** <observed behaviour>
- **Expected:** <what should happen>
- **Steps to reproduce:** <if known>
- **Severity:** P0 blocker / P1 major / P2 minor / P3 cosmetic
- **Status:** Open
```

---

## Open

### BUG-021 · "This week near you" cards show a blank grey avatar; the plan page shows the person's photo (check before build 97 submission)
- **Logged:** 2026-12-10 (GitHub issues unreachable from the capture session; **move this to a GitHub issue in Konectr-App/konectr-mvp, P1, must be checked before build 97 is submitted, then delete it here**)
- **Area:** mobile iOS, Nearby > "This week near you" sheet vs plan page
- **Evidence:** two founder screenshots, 8:05:
  1. "This week near you" sheet: **"Saturday Christmas Potluck @ Dua Sentral Residence, KL"** (SAT 12, 7-9 PM) with "someone from your circle is in" and **"1 in · 7 spots left"** -- the face is an **empty grey circle** (founder circled it). The other card, "BTS IN KL, FOR NON TICKET OWNER..." (FRI 11, Go-Kart BTSKL), "1 in · 4 spots left", also shows an empty grey circle.
  2. Tapping the potluck card opens the plan page: **Who's going · 1 of 8 = Pat**, with Pat's **real photo** (founder circled it).
- **Bug:** the same person (Pat, who is in the founder's Circle) shows as a photo on the plan page and as a blank placeholder on the card. The card never loads a face, an avatar "look", or even initials.
- **Expected:**
  - The card's face stack follows the **same visibility rule as the plan page** (the Two faces / photo privacy rule, #171 / #278 / #758): real photo where the viewer may see it, otherwise the person's avatar look, otherwise initials. **Never a blank grey circle.**
  - Same face on every surface for the same viewer and person (card, plan page, Your week rows, map preview, chat).
  - Counts include web RSVPs (see BUG-011).
- **Likely causes:** the card query doesn't return the participant's photo/look fields, or the card widget renders a placeholder before the image loads and never swaps; or the card uses a different (stricter) visibility check than the plan page.
- **Also seen (minor):** plan page title repeats the venue: "Saturday Christmas Potluck @ Dua Sentral Residence, KL · Dua Sentral Residence Tower". When the title already contains the venue, don't append it again.
- **Acceptance:**
  - [ ] Card face stack shows photo / look / initials per the shared rule; no empty circles.
  - [ ] Card and plan page show the same face for the same viewer (test: Circle member, plan-mate, stranger, web guest).
  - [ ] Checked on device on the build 97 candidate before submission.
- **Severity:** P1 -- **must be checked before build 97 is submitted** (founder, 2026-12-10)
- **Status:** Open

### BUG-020 · Plan page is one long scroll: the full note pushes everything else down (must ship in build 99)
- **Logged:** 2026-12-09 (GitHub issues unreachable from the capture session; **move this to a GitHub issue in Konectr-App/konectr-mvp, P1, release blocker for build 99, then delete it here**)
- **Area:** mobile iOS, plan page (founder's own plan)
- **Evidence:** founder screen recording, 6:01 PM, 5.7 s: plan **"Paintball · Mudtrekker Paintball Park Parking"** (Sat 19 Dec, 11:00 AM-1:00 PM, 21 km, Who's going 1 of 20). Founder: "long scroll of too much info".
- **What the recording shows (top to bottom):**
  1. Cover, title, date/time/distance, Directions / Add to calendar, Who's going (1 + 5 open circles).
  2. The **entire "Here for..." note, unclipped**, about 40 lines: title line, pitch, video link, date, time, full venue address, price, a "Notes" list (dress code, pellets, lunch, carpool, RSVP and payment instructions with bank details, reminders).
  3. Only after all of that: "You started this", **Change cover · Reposition**, **Free / Paid** toggle, "Paid · RM 100", **LINKS** (Mudtrekker, Add link), and **Plan chat · No messages yet** at the very bottom.
- **Why it's a problem:** the things people act on (who's going, Join / chat, links, starter controls) are buried under a wall of text; much of the note repeats what the header already shows (date, time, venue, price).
- **Expected:**
  1. **Note collapsed** to ~4 lines with **"Read more"**, opening the full note in a sheet (with tappable links per #494).
  2. **Key facts once, in structured rows** near the top: When, Where (with Directions), Price ("RM 100 · paid"), Links. The note is for the extra detail only.
  3. **Plan chat entry near the top** (under Who's going), not at the end of the page.
  4. **Starter-only controls** (Change cover, Reposition, Free/Paid, Add link) move into an **Edit plan** sheet from the "..." menu or an Edit button, instead of sitting inline on the page every visitor scrolls past.
  5. Page height for a typical plan fits in ~1.5 screens.
- **Privacy note for the fix session:** starters put payment details (bank account numbers) in notes, and the note also shows on the public web share page. Consider showing the note's payment section only to people who joined, or a "Payment details" field visible to members only (founder to decide).
- **Acceptance:**
  - [ ] Note collapsed with Read more; full note in a sheet.
  - [ ] Structured When / Where / Price / Links rows; no duplicated facts in view.
  - [ ] Plan chat entry above the fold for members.
  - [ ] Starter controls behind Edit plan; visitors never see them.
  - [ ] Same layout on web `/a/[code]` for the note (collapsed + Read more).
  - [ ] Before/after screenshots of this paintball plan in the PR.
- **Severity:** P1 -- **release blocker for build 99** (founder, 2026-12-09)
- **Status:** Open

### BUG-019 · "Your plans": separate horizontal scroll for the date strip and the plans list
- **Logged:** 2026-12-09 (GitHub issues unreachable from the capture session; **move this to a GitHub issue in Konectr-App/konectr-mvp, P1, release blocker for build 98, then delete it here**). Related: capture log BUG-005 / This Week swipe.
- **Area:** mobile iOS, "Your plans" screen (filters Upcoming / Today / This weekend / N...; week strip M-S 7-13 with dots; selected Sun 13 Dec; list "Sunday 13 Dec · Weekend late lunch · Lot 10 Hutong · 1:00-3:00 PM")
- **Evidence:** founder screenshot, 5:59, with left/right arrows drawn under the date strip.
- **Founder ask:**
  > Scroll horizontally on the date strip and the plans section separately. Smooth scroll on the dates to stop at what I want; once I select the date, its plans show. The horizontal scroll on plans is just next day.
- **Requested behaviour:**
  1. **Date strip = free, smooth scroll** (not locked to Mon-Sun weeks). Momentum scroll through past and future days, snapping to day cells, stopping wherever the finger stops. Scrolling the strip does **not** change the selected day.
  2. **Tap a date** -> it becomes selected and the list below shows that day's plans.
  3. **Plans list = swipe left/right for next/previous day**, one day per swipe (paged). The strip follows: the selected circle moves and the strip auto-scrolls to keep it in view.
  4. Today keeps its outline ring; selected day = filled circle (as now); dots under each day keep showing how many plans (orange for days you're in, as now).
  5. Empty day after a swipe: short "Nothing on Thu 10 Dec" + "Start a plan" (not a blank page).
  6. The calendar icon (top right) still opens the month view for jumping far ahead.
  7. Gestures don't fight: vertical scroll of the list still works; horizontal swipe on the list only pages days; the iOS back-swipe edge still goes back.
- **Acceptance:**
  - [ ] Strip scrolls freely with momentum across weeks; selection unchanged until a tap.
  - [ ] Tap date -> list shows that day.
  - [ ] Swipe list -> next/previous day; strip selection and position follow.
  - [ ] Empty-day state with Start a plan.
  - [ ] Filter chips (Today, This weekend...) still work and move the selection accordingly.
  - [ ] Smooth on a mid-range Android; works with VoiceOver (strip days are buttons; list announces the day).
- **Severity:** P1 -- **release blocker for build 98** (founder, 2026-12-09)
- **Status:** Open

### BUG-018 · Plan cover: can't reposition (drag/crop) the photo after choosing it
- **Logged:** 2026-12-09 (GitHub issues unreachable from the capture session). **Don't open a new issue: add this as a comment on #825** (plan cover full-screen viewer + "drag to reposition / focal point" in the cover picker, recommended there on 2026-11-27), then delete it here.
- **Area:** mobile, plan page > change cover (ring_kit cover editor)
- **What happened:** founder: "cannot reposition cover". After picking a cover image there is no way to move it, so the header crop shows whatever the centre crop gives (posters lose their text; faces get cut).
- **Expected:**
  - After picking (and when editing an existing cover): a crop screen showing **exactly the header frame**; drag to move, pinch to zoom; Save / Cancel.
  - Stored as a focal point / crop rect with the cover (not a re-uploaded cropped file), so the full image stays available for the full-screen viewer (#825).
  - Every surface that shows the cover uses the same focal point (Your week cards, map preview, chat header, web `/a/[code]` hero and `og:image`; one shared rule per #736).
  - "Reposition" option on an existing cover without re-uploading.
- **Acceptance:**
  - [ ] Drag + pinch crop on iOS and Android; result matches the plan page header exactly.
  - [ ] Focal point saved server-side; migration shown before applying.
  - [ ] All cover surfaces (app + web) honour it.
  - [ ] Reposition existing cover without re-upload.
- **Severity:** P2 (with #825 and #736)
- **Status:** Open

### BUG-017 · Plan drafts are lost when the app closes -- auto-save drafts on device (must ship in build 98)
- **Logged:** 2026-12-09 (GitHub issues unreachable from the capture session; **move this to a GitHub issue in Konectr-App/konectr-mvp, P1, release blocker for build 98, then delete it here**)
- **Area:** mobile, create sheet (2.1 "I'm up for...") and "Here for..." note editor
- **What happened:** founder writes a full plan (activity, place, time, long note) but closes the app or gets pulled away before posting. Reopening starts from blank; everything is lost.
- **Requested (founder):** keep unfinished plans as **drafts**, stored on the device (local storage / cache), with a place to find them.

**Behaviour**
1. **Auto-save while typing**: every change to the create sheet (activity, venue, date/time, spots, note, cover, tags, Circle broadcast choice) is saved locally, debounced ~1 s, and on app background / sheet close. No "Save draft" button needed.
2. **Resume prompt**: opening the create sheet with a draft present shows a quiet banner "Continue your draft · Cafe hopping, Sat 10 AM" [Continue] [Start fresh]. Start fresh keeps the old draft in the list (not deleted).
3. **Drafts list**: a small "Drafts (2)" entry in the create sheet (and on the Plans tab of Chats / "Your week" if there's room) showing title, place, time, last edited. Swipe to delete. Max ~10 drafts; oldest dropped after 30 days.
4. **Posting clears it**: a successfully posted plan removes its draft. A failed post (no network) keeps the draft and says so.
5. **Stale times**: if a draft's date/time has passed, show "Time has passed, pick a new time" instead of posting into the past (see #740).
6. **Device-only**: drafts live in local storage on the device (e.g. Hive / shared_preferences / sqflite), per signed-in user; cleared on sign-out and account deletion. No server writes until posted. (Founder asked for device storage; cross-device sync is not needed.)
7. Same auto-save for long text elsewhere where loss hurts: the "Here for..." editor (part of the plan), withdraw note, feedback form.

**Minimal UI:** nothing new appears unless a draft exists.

- **Acceptance:**
  - [ ] Kill the app mid-plan (swipe away, force quit, crash, phone restart) -> reopen -> draft restored with every field.
  - [ ] Resume banner + Drafts list; delete a draft; post clears it; failed post keeps it.
  - [ ] Past-time drafts can't post without a new time.
  - [ ] Drafts scoped to the signed-in user; cleared on sign-out / account deletion.
  - [ ] Works offline; no server traffic for drafts.
  - [ ] Unit tests for save/restore of every field; device test on iOS + Android.
  - [ ] Analytics: plan_draft_restored, plan_draft_posted, plan_draft_discarded (#473).
- **Severity:** P1 -- **release blocker for build 98**
- **Status:** Open

### BUG-016 · Feature: saved replies in chat + saved plan text, subtle and minimal
- **Logged:** 2026-12-07 (GitHub issues unreachable from the capture session; **move this to a GitHub issue in Konectr-App/konectr-mvp, label feature, then delete it here**)
- **Area:** mobile, chat composer + create sheet "Here for..." note
- **Founder ask:** "saved replies and activity text, subtle minimal options".
- **Why:** the founder (and active starters) type the same things again and again: chat lines like "Table's booked under Konectr Circle", "I'm at the entrance, orange cap", and long plan notes with venue tips, parking, "first time? start here" (see the Tea Kadai and bowling notes in earlier reports). Retyping is slow and error-prone on a phone.

**1. Saved replies (chat)**
- The existing quick chips row above the composer ("On my way", "Running 5 min late", ...) gets the user's own saved replies at the end, plus a small **"+"** chip to add one.
- Save from a sent message too: long-press your own message -> **Save as reply**.
- Manage in one small sheet (long-press a chip -> Edit / Delete; drag to reorder). Limit ~10, 200 chars each.
- Tapping a saved reply **fills the composer** (doesn't send), so it can be tweaked first.
- Private to the user; synced across devices.

**2. Saved plan text (create sheet / "Here for...")**
- In the note editor, a quiet **"Use saved"** text button opens the user's saved notes (title + first line); tap to insert.
- **"Save this note"** option after writing one; editable, max ~5 saved notes, 1000 chars (the note limit).
- Optional: "Do it again" (#600) pre-fills the last note automatically, so saved notes matter most for new plans.

**Minimal rules:** no new screens in the main flow, no onboarding about it, hidden until the user saves their first item (then the chip / "Use saved" appear). Works in plan chats, DMs, groups, and the web chat panel later (not required now).

- **Acceptance:**
  - [ ] Add / edit / delete / reorder saved replies; tap inserts into the composer.
  - [ ] Long-press own message -> Save as reply.
  - [ ] Save / use / delete saved plan notes in the "Here for..." editor.
  - [ ] Stored server-side per user (RLS: owner only); synced across devices.
  - [ ] Nothing new visible until the first item is saved.
  - [ ] Analytics: saved_reply_created, saved_reply_used, saved_note_created, saved_note_used (#473).
- **Priority:** founder feature request; slot with the chat composer work (#511, #576)
- **Status:** Open

### BUG-015 · No "Anonymous" members: first name mandatory (blocker for build 97); console shows "Anonymous" + a likely duplicate account
- **Logged:** 2026-12-07 (GitHub issues unreachable from the capture session; **move this to a GitHub issue in Konectr-App/konectr-mvp with label area:console, then delete it here**). No member emails are recorded here on purpose (this file is in a repo); the founder's screenshot has them.
- **Area:** admin console (konectr-analytics), Users list. Founder screenshot, Monday 7 Dec 2026, 8:16.
- **What happened:**
  - Two rows show the name **"Anonymous"** with a **"?"** avatar, although each has a real sign-in email and is a normal account (Activities 0). Founder circled both.
  - The second "Anonymous" row's email is almost identical to the email of the member just above it ("Zizie Normi"), one letter different. Founder struck through the named row's email and circled the Anonymous one: likely **the same person with two accounts** (one finished sign-up, one abandoned or created with a typo email).
  - A "Deleted" member (red pill) is still listed among active users.
- **Likely causes to check:**
  - "Anonymous" = profile with no first name: sign-up stopped after the email/code step, before "About you". The console falls back to "Anonymous" instead of saying what happened.
  - Sign-up lets a second account be created for the same person (new email, typo) with no duplicate check (same phone? same device?).
- **Expected:**
  - Console never says "Anonymous" for a real account: show "No name yet" plus a status chip, e.g. **"Sign-up incomplete · stopped at: About you"**, and the sign-up date.
  - Filter / sort: Complete, Incomplete, Deleted; Deleted rows hidden by default.
  - **Possible duplicates** flagged (same phone, same device, near-identical email) with a merge or delete action for admins.
  - App side: incomplete sign-ups get a nudge to finish (ties to #452 sign-up flow and #757 first-run step); consider auto-cleaning accounts that never finished after N days (founder to decide).
- **Acceptance:**
  - [ ] No "Anonymous" label in the console; incomplete accounts show their status and last step reached.
  - [ ] Incomplete / Deleted filters; Deleted hidden by default.
  - [ ] Duplicate-account detection (read-only first: count how many pairs exist on prod).
  - [ ] Decide what happens to the two accounts in the screenshot (merge or delete the unused one) with the member's consent.
- **Founder decision (2026-12-07): build 97 ships with no "Anonymous" anywhere. A first name is mandatory.**
  - **New sign-ups:** no account becomes usable without a first name. The name step can't be skipped; the server rejects finishing sign-up (and any join, chat, plan or Pulse action) while `first_name` is empty. Enforce in the database too (check constraint or a guard in the "complete profile" RPC), not only in the app.
  - **Existing nameless accounts:** on next app open, a full-screen "What's your first name?" step appears before anything else and can't be dismissed. Read-only count on prod first: how many accounts have no first name, and whether any are in plans or chats.
  - **Display fallback while old builds are still out:** never "Anonymous" -- show "New member" in the app and "No name yet · sign-up incomplete" in the console.
  - **Validation:** 1-30 characters, letters (any script), spaces, hyphens and apostrophes; trimmed; no emails, phone numbers or links as names.
  - Web RSVP already requires a name; keep it.
- **Severity:** P1 -- **release blocker for build 97**
- **Status:** Open

### BUG-014 · Chats > People lists empty Direct chats with people I never messaged
- **Logged:** 2026-12-03 (GitHub issues unreachable from the capture session; **move this to a GitHub issue in Konectr-App/konectr-mvp, then delete it here**). Check against #592 (`create_standalone_dm` lets any member open a DM with anyone).
- **Area:** mobile iOS, Chats > People tab (account: Konectr Official)
- **Evidence:** founder screenshot, 10:16. Under **DIRECT**: Syed, Joo, Tommy, Dev, Tamil, KOH JIA CHEN... every row "No messages yet". Under **GROUPS**: "NEW PEOPLE, HOT TEA! 🫖…" with "N" initial, also "No messages yet". Top row: Konectr line "We read every message."
- **What happened:** founder: "I have never initiated chat with them." Direct chat rows exist for people with no message from either side, so the list fills with empty conversations and real chats get buried.
- **Likely causes to check:**
  - A DM thread is created as a side effect (opening a profile, Add to Circle, a Pulse "Say hi" button, a match, the plan crew sheet), not when the first message is sent.
  - The other person created the thread (opened a DM with you) but never wrote; #592 says any member can do this through the API.
  - The list query shows every `conversations` row the user is a member of, with no "has at least one message" filter.
  - Circle members are being rendered as DM rows.
- **Expected (industry pattern: WhatsApp, iMessage, Instagram):**
  - A Direct chat **appears in the list only once a message exists**. Opening a compose screen or a profile creates nothing visible until the first message is sent.
  - Empty threads created by someone else never show up for the recipient.
  - Swipe to **delete / hide** a chat; it returns only if a new message arrives.
  - Same rule for groups: an empty group shows only for its creator (with the invite state), not as "No messages yet" noise (see BUG-013).
- **Acceptance:**
  - [ ] Read-only SQL on prod: for the founder's account, which DM rows have zero messages, who created them and from which code path.
  - [ ] List hides conversations with no messages (server-side filter in the list RPC).
  - [ ] DM thread is created on first send, not on compose/profile open (or created hidden until then).
  - [ ] Swipe to hide/delete in the People list.
  - [ ] Ties in with #592 (lock down who can open a DM) so strangers can't spawn threads.
  - [ ] One-off cleanup: hide existing empty DM threads for all users (migration shown before applying).
- **Severity:** P2 (clutter, looks like spam, buries real chats)
- **Status:** Open

### BUG-013 · Group created from a finished plan can't be undone, deleted or left
- **Logged:** 2026-12-03 (GitHub issues unreachable from the capture session; **move this to a GitHub issue in Konectr-App/konectr-mvp, then delete it here**). Relates to 2.1 groups work (#598 server group invites, #599 app groups, #600 past plans / Do it again).
- **Area:** mobile iOS, Chats > group created from a past plan
- **Evidence:** founder screenshot, 10:14. Header **"Group Chat · 1 in · 3 invited"**, banner "Waiting for Pat, Syahirah +1", empty state "Start the chat · Say hi to everyone going". No menu, no settings; only back and an avatar.
- **What happened:** founder created a group from a finished activity and **cannot delete it or undo it**. Invites already went to 3 people. One accidental tap creates a group and notifies others with no way back.
- **Expected (industry pattern: WhatsApp, iMessage, Telegram, Instagram):**
  1. **Confirm before creating**: "Start a group with Pat, Syahirah and 1 more? They'll get an invite." [Start group] [Cancel].
  2. **Undo right after**: snackbar "Group created · Undo" for ~5-10 s; Undo deletes it and withdraws the invites (no push sent until the undo window ends, or a follow-up "cancelled" removes the invite).
  3. **Group menu** (tap header or "…"): Group info, Rename (replace the generic "Group Chat" title), Add people, Mute, **Leave group**.
  4. **Creator can delete** while nobody has accepted: "Delete group" removes it and cancels pending invites for everyone. After people have joined: creator can **Leave**; deleting for everyone needs a confirm ("This removes the chat for 2 people").
  5. Invitees can **Decline**; a declined/expired invite disappears from their list.
- **Acceptance:**
  - [ ] Confirm sheet before creating a group from a past plan.
  - [ ] Undo snackbar after creating; undo fully reverses (group, invites, notifications).
  - [ ] Group menu with Rename, Leave, Delete (rules above), reachable from the header.
  - [ ] Pending invites can be cancelled by the creator; invitees can decline.
  - [ ] Server-side: delete/leave via RPC with membership checks; invite rows cleaned up; no orphan chat in anyone's list.
  - [ ] Founder's accidental group from this screenshot can be removed once shipped.
  - [ ] Analytics: group_created, group_create_undone, group_deleted, group_left (#473).
- **Severity:** P1 (irreversible action that notifies other people)
- **Status:** Open

### BUG-012 · App icon badge stuck at "4" for ~2 months; no way to clear it (must fix before build 96 submission)
- **Logged:** 2026-12-01 (GitHub issues unreachable from the capture session; **move this to a GitHub issue in Konectr-App/konectr-mvp, label P1 + release blocker for build 96, then delete it here**)
- **Area:** mobile iOS (founder's iPhone, App Library screenshot), push + notifications
- **What happened:** the Konectr app icon shows a red badge **4** and has done so for about 2 months. Opening the app, reading Notifications and chats, and even **deleting and reinstalling** the app do not clear it. Founder: "no clear indication of how to clear it. How is a user supposed to know and get things reset once the app is open."
- **Why reinstall doesn't fix it:** iOS sets the icon badge from the `badge` value in each push payload. A reinstall clears the local badge, but the next push sets it straight back to the server's number. So the server keeps computing 4 from items the user can't see or can't mark read.
- **Industry standard (iMessage, WhatsApp, Instagram, Slack):**
  1. **Badge = what the user can see and clear in the app**: unread in-app notifications + unread chat messages (plan chats + DMs). Nothing else, never a hidden count.
  2. **One server source of truth** (e.g. `get_unread_badge_count(user)`), used both for the push `badge` field and the in-app tab dots, so they always agree.
  3. **The app resets the badge itself** on open/foreground and after anything is read: set the OS badge to the real unread count (`0` when all read). iOS: `setBadgeCount`; Android: clear delivered notifications / launcher badge.
  4. **Reading clears it**: opening a chat marks its messages read; opening Notifications (or tapping a row) marks those read; "Mark all read" works and sets the badge to 0.
  5. **Every unread item has a visible home**: tab dot or count on Chats / bell, so the user can find what the number refers to.
  6. Items for deleted/ended plans, left chats, blocked users or archived chats **don't count** (or are auto-marked read).
- **Likely causes to check:**
  - Push `badge` computed from a table/query that includes rows not shown in the app (archived chats, chats of plans already left/ended, system messages, notifications filtered out of the list, Konectr Official broadcast rows).
  - App never calls set-badge on launch/foreground, so the OS keeps the last push value.
  - Server never recomputes after reads (badge only increments).
  - Chats tab and bell show no unread marker for those 4 items, so there is no path to clear them.
- **Acceptance:**
  - [ ] Read-only SQL on prod for the founder's account: what makes up the 4, item by item.
  - [ ] Push `badge` and in-app counts come from the same server function; tests for app + web-guest chats, notifications, archived/left/ended/blocked cases.
  - [ ] App sets the OS badge to the true count on open, on foreground and after each read; 0 when all read (iOS + Android).
  - [ ] "Mark all read" in Notifications clears the bell and the badge.
  - [ ] Founder's phone: badge clears after opening the app and reading; stays clear after reinstall.
  - [ ] One-off: recompute for all users at release so nobody keeps a stale number.
- **Severity:** P1 (visible on every home screen, erodes trust, reported by founder for 2 months)
- **Deadline:** fixed and device-checked **before build 96 is submitted**
- **Status:** Open

### BUG-011 · Your week rows: show that people are joining (web RSVPs make plans look empty)
- **Logged:** 2026-11-30 (GitHub issues unreachable from the capture session; **move this to a GitHub issue in Konectr-App/konectr-mvp, then delete it here**)
- **Area:** mobile (latest 2.1 build), Nearby > Your week list
- **Evidence:** two founder screenshots, 6:24 AM, account "Konectr"
- **What happened:**
  - Only some rows show who's going. "NEW PEOPLE, HOT TEA! · Tea Kadai @Brickfields" (Thu 6:00 PM) shows a face stack: photo + "S" + "+3" (founder circled it).
  - Other plans show nothing on the right: "CHEERS FROM THE 57TH! · Marinis on 57" (Sat 9 PM), "KL CAR FREE SUNDAY! · DBKL Square" (Sun 7:30 AM), "Coffee · Muara Arts" (Sun 3 PM). Founder circled the empty space.
  - Founder's read: those plans have people who joined from the web (`/a/[code]` RSVP); web guests aren't shown, so it looks like nobody is joining.
- **Expected:** a mini indicator on every row that people are joining, counting app members + web RSVPs together.
  - Tiny and right-aligned like the existing face stack: faces (photo or initials; web guests initials only) + "+N", or "4 going" when there are no faces.
  - Nothing at 0. Same count as the plan page's "Who's going · X of Y".
- **Likely causes:** the row reads `activity_participants` only and ignores active `web_rsvps`; or the stack hides itself when no participant has a photo; or seeded / Konectr Official plans are excluded from the participant query.
- **Acceptance:**
  - [ ] Every row with at least 1 other person shows the indicator; count = app members + active web RSVPs, matches the plan page.
  - [ ] Web guests as initials only; blocked users excluded; viewer not counted among "others".
  - [ ] Same indicator on Explore/area plan rows and the map preview (#739).
  - [ ] Read-only SQL check on prod for the 4 plans above: app participants vs web RSVPs.
- **Severity:** P2 (active plans look dead; hurts joins)
- **Status:** Open

### BUG-010 · Nearby > Your plans: option to pin an activity when a day has several (feature request)
- **Logged:** 2026-10-02
- **Area:** mobile iOS (dark mode, seen 7:47)
- **Page / screen:** Nearby (home) -> "Your plans" (Upcoming) -> day group "Saturday" with 5+ plans (F1 Week - Go-Kart, Afternoon coffee cat..., Walk and explore, Evening park loop, Drinks after work, ...) separated by "≈ N min between plans" travel hints
- **Evidence:** Screenshot from founder ("PIN ACTIVITY" drawn over the Saturday list)
- **Requested:** Give users the **option to pin** the activity of their choice when they have multiple activities on the same day, so the one they care about stays at the top of that day.
  - Entry point: add "📌 Pin to top" / "Unpin" to the row's "..." menu (and long-press).
  - Pinned plan floats to the top of its day group with a small pin icon; others keep their time order. Suggest max 1 pinned per day (pinning another replaces it) -- confirm with founder.
  - Pin is per user (private), persisted server-side so it syncs across devices; auto-clears once the activity is past.
  - Optional: the pinned plan becomes the "NEXT UP" card on Home for that day; travel-time hints should still compute in chronological order, not pinned order.
- **Also seen on this screen (verify):**
  - A grey **"Show menu" tooltip is stuck** on screen over the F1 Week row (iOS long-press tooltip from the "..." button) -- should disappear on release or not show at all (`tooltip: null` / custom semantics label).
  - Titles truncate hard ("F1 Week - G...", "Afternoon · LYL...") because the host avatar + "Circle" chip + "..." eat the row width -- consider 2-line titles or moving the Circle chip below the title.
  - The sticky "Your plans / Upcoming" header clips the card scrolling under it (top "Evening out" row half-cut with no fade/background).
  - The orange "+" FAB overlaps the "..." menu of the row behind it -- add bottom padding / hide FAB on scroll.
- **Severity:** P3 (enhancement) + P2 for the stuck tooltip
- **Status:** Open (feature part) · Stuck "Show menu" tooltip fixed 2026-10-03 in `14a620dd` (PR #164, rides build 73, Konectr/konectr-mvp#163). Pin-to-top is blocked by the feature freeze: parked as PF-51. Other "verify" items (title truncation, sticky header clip, FAB overlap) not yet triaged.

### BUG-007 · Messages > Activity Chatter: add a sorting mechanism (feature request)
- **Logged:** 2026-10-01
- **Area:** mobile iOS (dark mode, seen 8:38 -- older build, bottom nav still shows "Suggested" tab)
- **Page / screen:** Bottom nav Messages -> "Activity Chatter" tab -> chat list
- **Evidence:** Screenshot from founder ("SORT ME" + up/down arrow drawn over list)
- **Current behaviour (from screenshot):** Fixed implicit order -- appears to be by last message time (HIKE @ BUKIT GASING 7:28 PM, then Wed, Wed), with chats that have "No messages yet" (GAMES & CHILL, Let's Go bowling!) dumped at the bottom with no date. User can't change the order; no way to bring the soonest upcoming activity to the top.
- **Requested:** A sort control on the Activity Chatter list. Suggested options:
  1. **Recent activity** (last message / system event time) -- default
  2. **Happening soonest** (activity start date ascending; past activities last or archived)
  3. **Unread first**
  4. Optional: **A-Z**
  - UI: small "Sort" chip/icon next to the Activity Chatter / Direct toggle (bottom sheet with radio options), remember the last choice per user (local storage).
  - Show each row's activity date (e.g. "Sat, Oct 3") so date-based sorting is legible -- rows currently show "N going" but not the activity date for every chat.
  - Consider the same control on the "Direct" tab (recent / unread).
- **Related:** BUG-006 (inconsistent avatars) is visible here too -- letter initials vs ☕ emoji.
- **Severity:** P3 (enhancement)
- **Status:** Open · blocked by the feature freeze; same box as parked PF-25 (noted there 2026-10-01).

---

## Fixed

### BUG-009 · Profile > Pinned photos: uploading one photo adds it twice (duplicate)
- **Logged:** 2026-10-02
- **Area:** mobile iOS (seen 4:24)
- **Page / screen:** Profile tab -> "Pinned photos" ("Visible to your Circle, matches and plan-mates") -> "+ Add photo" / "+" tile
- **Evidence:** Screenshot from founder -- the same picnic selfie appears in **slot 1 and slot 2** (both circled), slot 3 empty "+". Founder drew a "2" next to the profile-completion banner (75%).
- **What happened:** Adding a single pinned photo results in two identical photos in the grid.
- **Expected:** One upload = one photo. Re-picking the same image should be ignored or replace, never duplicated. Profile completion % counts unique photos only.
- **Likely causes to check (for the fix session):** upload handler fired twice (double tap on "+ Add photo" not debounced, or both the header "+ Add photo" and the "+" tile listeners triggered); optimistic local insert + realtime/refetch insert of the same row (no dedupe by id/storage path); insert retried after a slow response; image picker callback registered twice after rebuild. Check the DB/storage: are there 2 rows / 2 storage objects, or 1 row rendered twice?
- **Also seen on this screen (verify):**
  - A hard black full-width divider line under the "Complete your profile" banner looks out of place vs the rest of the soft UI.
  - Bottom nav bar overlaps the "Your Interests" chips (Wine Tasting / Street Food peek out below the nav) -- check bottom padding so the last content clears the floating nav.
  - Confirm whether the duplicate photo is inflating the 75% completion score.
- **Severity:** P1 (user-facing data bug on own profile, visible to others)
- **Status:** Fixed 2026-10-03 · `14a620dd` (konectr-mvp PR #164, merged to main, rides 1.1.2 build 73) · Issue Konectr/konectr-mvp#162 · Display bug, not a duplicate upload: photos loaded newest-first, and a slot whose photo changed cached the previous photo under the new one's key, so two slots showed the same picture. Now oldest-first, renders only a settled url, fresh cache key. The row deleted at 16:25 KL on 10-02 was most likely a different photo. Completion % never counted pinned photos.

### BUG-008 · Website still uses beta/waitlist CTAs -- switch to App Store + Play Store now both apps are live
- **Logged:** 2026-10-02
- **Area:** web (konectr.app) -- sitewide, highest impact on `/a/[code]` RSVP share page
- **Page / screen:** `/a/[code]` RSVP page (e.g. the Merdeka 118 teh tarik plan, "Started by Konectr", 5 spots left) seen on iPhone at 4:28
- **Evidence:** Screenshot from founder, circled: the RSVP form block (name / email / +60 phone / "I'm in") and the bottom CTA block ("OR" -> black "Get Konectr on iPhone" + "Already on Konectr? Open in the app")
- **Context:** Konectr is now **live on both the App Store and Google Play**. The web still treats the app as iPhone-only beta / Android waitlist.
- **What's wrong:**
  - CTA says "Get Konectr on iPhone" only (from `TestFlightRequestCTA.tsx` -- TestFlight-era component); Android visitors get the "Coming soon to Android -- get notified" waitlist (`AndroidWaitlistCTA.tsx`) instead of a Play Store link.
  - Download is visually secondary ("OR" under the web RSVP form). Now that the app is public, installing the app should be the primary path, with the web RSVP as the fallback.
  - Store URL env vars `NEXT_PUBLIC_IOS_STORE_URL` / `NEXT_PUBLIC_ANDROID_STORE_URL` were still unset at last check, so `smartLink.ts` falls back to `https://konectr.app/#waitlist`.
  - Also verify: in the screenshot "I'm in ->" looks **disabled (pale)** even though name + phone are filled -- confirm whether the phone validation is rejecting `102833593` (9 digits after +60) or it's just the styling.
- **Expected / requested:**
  - Platform-aware primary CTA everywhere: iOS -> **App Store** ("Download on the App Store" badge), Android -> **Google Play** ("Get it on Google Play" badge), desktop -> both badges + QR code. Keep "Already on Konectr? Open in the app" deep link.
  - On `/a/[code]`: decide hierarchy (founder call) -- recommended: "Join in the app" (store/deep link with share code) as primary, web RSVP form kept as "No app? RSVP on web" secondary.
  - Retire TestFlight request flow + Android waitlist on the web (or hide behind the store URLs being set). Remove/replace "beta" and "waitlist" copy sitewide.
- **Files to sweep (grep hits for testflight / store URL / #waitlist / AndroidWaitlist):**
  - `src/app/a/[code]/` -- `ActivityRsvpPage.tsx`, `TestFlightRequestCTA.tsx`, `AndroidWaitlistCTA.tsx`, `redesign/SimpleStateLayout.tsx` (ended / not-found states)
  - `src/app/r/[code]/page.tsx` (referral landing -- step 1 "install")
  - `src/lib/smartLink.ts`, `src/lib/usePrimaryCta.ts` (shared CTA destination), `src/lib/seo.ts` (`APP_STRUCTURED_DATA` MobileApplication still points at TestFlight -> use store URLs, add Android)
  - `src/components/Navigation.tsx`, `src/components/sections/` (Hero, FindYourVibe, CTAFooter Tally waitlist)
  - Pages: about, how-it-works, gamification, feedback (+ detail), blog post, `/hyrox`, `/h/[slug]`, `/leaderboard`
  - `public/llms.txt` (TestFlight link), `public/.well-known/assetlinks.json` (confirm real Android SHA-256, not placeholder) + AASA
  - `messages/*.json` (8 locales) for "beta" / "waitlist" / "coming soon to Android" strings; `src/config/brand.ts` launch copy
  - `/api/testflight-request`, `/api/android-waitlist` -- keep for history or retire
- **Founder actions:** set `NEXT_PUBLIC_IOS_STORE_URL` + `NEXT_PUBLIC_ANDROID_STORE_URL` in Vercel (production + preview) with the real store links; update Tally waitlist form / homepage waitlist section decision.
- **Severity:** P0 / P1 -- every shared link is the app's main acquisition funnel and currently can't send Android users to the store
- **Status:** Fixed 2026-10-03 · `2077df3` on `fix/buglog-008` (konectr-web, PR #23, not yet merged to main) · Issue Konectr/konectr-mvp#160 · One store-URL source with the live listings as fallback; share pages, hubs, /hyrox and the home footer now show App Store / Google Play (desktop both), store button above the RSVP form. Pale "I'm in" was the required email field, not phone validation.

### BUG-006 · Messages > Activity Chatter: chat avatars show broken "?" glyph and are inconsistent
- **Logged:** 2026-10-01
- **Area:** mobile iOS (dark mode, seen 9:43)
- **Page / screen:** Bottom nav Messages -> "Activity Chatter" tab -> chat list
- **Evidence:** Screenshot from founder, three avatars circled
- **What happened:**
  - "EAT, CHAT & MEET THE ..." (title starts with 🥐) -> avatar shows a **grey diamond "?"** (Unicode replacement character).
  - "ZERO SKILL. MAXIMUM ..." (title starts with 🤸) -> avatar shows a **yellow diamond "?"**.
  - "A LITTLE COFFEE, ..." (title starts with ☕) -> avatar shows ☕ correctly, but the emoji is then **duplicated** in the title right next to it.
  - Titles without a leading emoji ("Sunday HYROX simulation", "Sled + wall balls...") show a **letter initial "S"** -- so the list mixes letters, emoji and broken glyphs.
- **Likely root cause (strong hypothesis):** the avatar takes the **first character of the title via a code-unit index** (e.g. `title[0]` / `substring(0,1)`). ☕ (U+2615) is one UTF-16 unit so it survives; 🥐 and 🤸 are astral emoji (surrogate pairs), so taking one code unit yields half a surrogate pair -> rendered as "?" in a diamond. Fix: use grapheme clusters (Dart `characters` package: `title.characters.first`) everywhere initials/emoji are derived (also check profile initials, crew stacks, Participants sheet, web `/a/[code]` initials).
- **Expected:** One consistent avatar rule for activity chats. Preferred: the **activity category/vibe icon** (☕ Chill, 💪 Active, etc. per `category_reference.dart`) or the activity's photo -- not a character from the title. Never render a broken glyph. If an emoji avatar is used, strip that emoji from the displayed title to avoid duplication.
- **Severity:** P2 (visible on a core screen; looks broken)
- **Status:** Fixed 2026-10-02 · `cfdf6e7e` on `fix/buglog-005-006` (konectr-mvp, pushed, not yet merged to main) · Initials now use the first grapheme, not a UTF-16 unit, in the shared helper + 4 other sites. Avatar design (title emoji vs category vs venue photo, the duplicated-emoji part) still open as FOUNDER_BUGLOG_2026-09 item 31.

### BUG-005 · "This Week" tab: swipe to last week doesn't work
- **Logged:** 2026-10-01
- **Area:** mobile iOS (dark mode, seen 9:52)
- **Page / screen:** Bottom nav "This Week" tab -> THIS WEEK header (16 SEP - 22 SEP), "This week I want run club, weekend plans and meet new people" intent sentence, "This weekend" list (Pickle ball, Sun 20, 3:00 PM, Bistari Condominium)
- **Evidence:** Screenshot from founder -- page indicator under the header shows **2 dots with the 2nd (current week) active**, implying a previous page (last week) exists to the left
- **What happened:** Swiping right to go back to last week does nothing. The dot indicator advertises a swipeable previous page but the gesture doesn't navigate.
- **Expected:** Swipe right -> last week's page (with its dates/plans); swipe left -> back to this week. Dots update with the page. If last week isn't meant to be reachable, remove the 2-dot indicator so it doesn't promise a swipe.
- **Likely causes to check (for the fix session):** PageView gesture swallowed by a parent/child horizontal gesture (tab-level swipe, horizontally scrollable chips in the intent sentence, or the iOS back-swipe edge gesture); PageView `physics` set to NeverScrollable; initialPage = last index with no page built at index 0; or dots rendered from a hardcoded count.
- **Also check:** tapping the dots should switch weeks too (accessibility / discoverability).
- **Severity:** P2
- **Status:** Fixed 2026-10-02 · `cfdf6e7e` on `fix/buglog-005-006` (konectr-mvp, pushed, not yet merged to main) · Dots hidden when there is no pager (city_lately is off live, so no previous page was ever built). There is no 'last week' page; the left page is Lately.

### BUG-004 · Create Activity "Here for..." text box looks dated / clunky -- modernise
- **Logged:** 2026-10-01
- **Area:** mobile iOS (seen 3:57 PM)
- **Page / screen:** Create Activity sheet -> "Here for..." section -> "Here for... (optional)" multiline field
- **Evidence:** Screenshot from founder (field contains pasted venue + Google Maps link: "📍 LYL International Karting Circuit, Monkeys Canopy, Cheras -- https://share.google/YQwRvdq0BUaPOdTrb...", text selected)
- **What's wrong (from screenshot):**
  - Old-style Material **outlined box with floating label** ("Here for... (optional)") that duplicates the section header "Here for..." directly above it -- redundant.
  - **Text is oversized** for a description field and wraps into a narrow column (text area doesn't use the field's full width; large empty gutter on the right).
  - **Selection highlight renders as chunky salmon blocks per line with gaps** between lines (line-height / selection colour) -- looks broken.
  - **Pasted URL shown raw** and breaks mid-word across lines ("https:// / share.google/ / YQwRvdq0...") -- no link detection/shortening.
  - Field content gets **cut off behind the iOS edit menu + "I'm in" button**; the field doesn't auto-grow/scroll nicely with the keyboard up.
- **Expected / requested (founder):** Make it feel like a **modern 2026 text box** (iMessage / Notion / Linear / Threads composer style):
  - No outlined border + floating label; soft filled background (subtle rounded rect), placeholder text that disappears on type, single header (drop the duplicate label).
  - Body-size text (~16pt), comfortable line height, full-width wrapping, auto-grow to a max height then internal scroll.
  - Native-looking selection colour (brand tint at low opacity, continuous, no gaps).
  - Detect links: show pasted URLs as a compact chip/preview (e.g. "📍 Google Maps" link) instead of raw wrapped text; never break mid-word awkwardly.
  - Optional character counter subtly in the corner if there's a limit.
  - Field and CTA stay visible above the keyboard (proper keyboard insets / scroll-into-view).
  - Apply the same text-field style consistently across the app (other Create Activity inputs, chat, profile edit) -- consider a shared input component.
- **Severity:** P2 (UX/design polish)
- **Status:** Fixed 2026-10-02 · `db5fcca7` on `fix/buglog-003-004` (konectr-mvp, pushed, not yet merged to main) · Filled borderless field, single header, 16pt text, continuous selection, counter only when typing; plan-name field matches. Link chips left out (new capability).

### BUG-003 · "You're in!" post-create dialog: clipped text, no cancel/close -- redesign minimal
- **Logged:** 2026-10-01
- **Area:** mobile iOS (seen 4:04 PM)
- **Page / screen:** Create Activity sheet -> submit -> "You're in! Let's see who vibes." success dialog (activity: "F1 Week - Go-Kart Grand Prix!")
- **Evidence:** Screenshot from founder
- **What happened:**
  - a) **Broken / clipped text:** the primary button label "Go to activity" is cut off -- only the top half of the glyphs render (vertical clipping, button height/padding or text-scale issue). The activity title "Grand Prix!" line above it is also clipped at the bottom where it meets the button area.
  - b) **No cancel / close:** the dialog has only "Go to activity" and "Undo". There is no X or "Close/Done" to simply dismiss and stay where you are. ("Undo" deletes the activity, so it is not a cancel.)
  - Also seen: the hero icon is a plain yellow circle (looks like a missing emoji/illustration placeholder); behind the dialog the Create Activity submit button is still showing a loading spinner.
- **Expected / requested change (founder, design):** Redesign this dialog to be **minimalistic**:
  - Clean title + activity name, no clipped text at any text scale (test with iOS Larger Text / Dynamic Type).
  - Actions:
    1. **Go to activity** (primary)
    2. **Go to that day** -- opens the calendar on the activity's date (NEW)
    3. **Close / Done** -- dismiss, stay on current screen (NEW, explicit cancel; also allow tap-outside / X)
    4. Undo -- keep, but de-emphasised (text link)
  - Replace or remove the yellow-circle placeholder.
  - Ensure the Create Activity sheet's loading spinner is resolved/closed once the success dialog shows.
- **Severity:** P2 (bug parts: clipped text, missing close) + design change request
- **Status:** Fixed 2026-10-02 · `db5fcca7` on `fix/buglog-003-004` (konectr-mvp, pushed, not yet merged to main) · X / tap-outside / back now close the dialog and the create sheet (Android back no longer strands a spinning wizard), tick animation replaces the yellow dot, graphite CTA label. Clipped label was already fixed in 6fb67497 (live in 1.1.1). 'Go to that day' is freeze-parked as PF-50.

### BUG-002 · Keyboard stuck open on Home screen, won't dismiss
- **Logged:** 2026-10-01
- **Area:** mobile iOS (seen once, 4:09 PM)
- **Page / screen:** Home ("Good afternoon, Konectr") -- Your plans / "This weekend" / Next Up card (F1 Week - Go-Kart Gra..., Sat Oct 3)
- **Evidence:** Screenshot from founder (keyboard covering bottom half of Home, no text field visible or focused on screen)
- **What happened:** The iOS keyboard stayed on screen over the Home feed and refused to go away. No visible text input on the page, so there was nothing to tap "done"/return on, and it would not dismiss. Happened once; trigger not captured.
- **Expected:** Keyboard only appears while a text field is focused and dismisses when leaving that field/screen (tap outside, scroll, or navigating back to Home).
- **Likely causes to check (for the fix session):** a TextField on a previous screen/sheet (search, chat, create-plan, circle sheet) kept focus when its route was popped or a sheet was dismissed, so the FocusNode stayed attached; Home has no tap-outside / scroll-to-dismiss (`FocusScope.of(context).unfocus()`, `keyboardDismissBehavior: onDrag`); an offstage/hidden TextField in the Home tree holding focus.
- **Repro to try:** open any screen/sheet with a text field (search, chat, create plan, add to circle), focus it, then go back / swipe-dismiss the sheet / switch tabs to Home while keyboard is up.
- **Severity:** P1 major (blocks half the screen; user may have to force-close)
- **Status:** Fixed 2026-10-02 · `b3e66d9a` on `fix/buglog-001-002` (konectr-mvp, pushed, not yet merged to main) · Keyboard now dismissed on every tab change and Discover segment switch. Cause: Explore search kept focus because Pulse keep-alive holds the Discover tab alive.

### BUG-001 · "Add to Circle" from activity Participants sheet: profile sheet bounces open/closed repeatedly before request sends
- **Logged:** 2026-10-01
- **Area:** mobile iOS
- **Page / screen:** Activity detail (Pickleball @ Bistari Co..., Sun Oct 4, 3:00 PM) -> Participants (3) sheet -> tap participant "Timmy" -> profile sheet -> "Add to Circle"
- **Evidence:** Screen recording `ScreenRecording_10-01-2026_6-32-17AM_1.MP4` (9.3s), timeline below
- **What happened:**
  - 0.0-2.0s: Timmy's profile sheet is open (avatar is just a "T" initial, no photo/details), "Add to Circle" button shown.
  - ~2.0s: after tapping "Add to Circle", the profile sheet slides DOWN and the Participants sheet is revealed. No in-sheet confirmation.
  - ~3.0s: the profile sheet RE-OPENS by itself ("Loading profile..." then Timmy's profile again, still showing "Add to Circle" -- button state never changes to "Requested").
  - ~3.75s: "Add to Circle" button briefly disappears, then reappears.
  - ~5.0-5.25s: profile sheet dismisses, flashes open AGAIN for a frame, then dismisses.
  - ~5.5-6.5s: Participants sheet visible, then it also dismisses.
  - ~6.75s: back on the activity page, green toast "Circle request sent to Timmy" appears -- only after the whole sheet stack has collapsed.
- **Expected:** One tap on "Add to Circle" sends the request once, the button changes in place to "Requested"/"Pending" (disabled), a confirmation shows on the profile sheet, and the user stays on the profile/Participants sheet. No sheet should re-open itself.
- **Likely causes to check (for the fix session):** a pop/navigation fired on tap plus a rebuild/listener re-pushing the profile sheet (double navigation); participant list refresh re-triggering the "open profile" action; snackbar shown on the root scaffold after popping all sheets; button state not bound to circle-request status.
- **Also verify:** whether multiple circle requests were sent to Timmy (check for duplicate rows in the circle request table for this pair); profile sheet showing only an initial "T" with no photo/bio -- confirm whether that is expected for this user or a loading/data bug.
- **Severity:** P1 major (core social action feels broken, possible duplicate requests)
- **Status:** Fixed 2026-10-02 · `b3e66d9a` on `fix/buglog-001-002` (konectr-mvp, pushed, not yet merged to main) · Profile sheet now guards double taps and confirms in place with a disabled 'Request sent' button; the toast that rendered under the modals is gone. No code reopened the sheets: the bounce was re-taps with no feedback. Duplicates impossible (unique index + ON CONFLICT DO NOTHING, verified live).
