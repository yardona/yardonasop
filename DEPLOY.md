# Yardona SOP Platform — v1.2 Update

You already have the app deployed. This version fixes two things from v1.1:

1. ✅ **Smart search in the top bar** — start typing and you'll see a live dropdown of matching SOPs. Tap the magnifying glass button (or press Enter) to do a full AI-style search.
2. ✅ **Ranked results instead of wall of SOPs** — when multiple SOPs could apply, the AI shows a "Best match" card at the top plus 2 alternatives. Tap any card to see the full steps.

## How to push this update

### Fastest way — update the 3 changed files on GitHub

1. Go to your `yardona-sop` repo on GitHub → open the `public/` folder
2. Update these 3 files one at a time:
   - `sops.js` (unchanged since v1.1, skip if you already updated)
   - `app.js` (major update — new search + ranking logic)
   - `index.html` (new search bar + result card styles)

For each file:
   - Click the filename → pencil icon (top right)
   - Cmd+A (or Ctrl+A) → Delete
   - Copy the new file contents → paste
   - Scroll down → **Commit changes**

3. Vercel auto-deploys within 60 seconds
4. Team refreshes the app

### Alternative — nuke and re-upload

1. Repo → **Settings** → bottom of page → **Delete this repository**
2. Create fresh repo named `yardona-sop`
3. Drag in all contents of this zip
4. Re-import in Vercel if needed (it should auto-reconnect)

---

## What changed

### Top search bar

**Before:** Type → press Enter (easy to miss on mobile)
**Now:**
- A **green magnifying glass button** lives inside the search bar — tap it to search
- A **live dropdown** appears as you type showing the top 5 matching SOPs — tap any of them directly to jump in
- An **X button** clears the search

### Ranked results

**Before:** Asking "how do I start the backpack blower" could expand Backpack Blower AND Toro Snowblower AND Spring Cleanup all at once, making the page huge.

**Now:** You get:
- A prominent **"Best match" card** at the top (green border, green icon) — the most relevant SOP
- An **"Other possibilities"** section with up to 2 alternatives shown as compact cards
- Tap any card → that SOP expands fully with steps and videos
- If only 1 SOP matches strongly, it expands automatically (no wasted taps)

The scoring considers: exact title matches, title word overlap, curated keyword matches, and step content. We tested with real queries and the best match is consistently the right one.

---

## Example searches to try

After deploying, try these to see the ranking work:

- `"yard gate code"` → General Operations is #1 by a huge margin
- `"how to scrape ice"` → Scraping is #1, Snow Shoveling is a distant #2
- `"power rake"` → Power Rake is #1, Power Broom is #2 (makes sense, similar equipment)
- `"customer review"` → Code of Conduct is #1, Review Bonus is #2
- `"fill truck with gas"` → Fueling is #1, General Ops (mentions gas rules) is #2

---

## Previous features still in place

- All 17 SOPs with real training videos (YouTube, Loom, Google Drive)
- Multiple videos per SOP with source-specific icons
- iPhone safe-area fix (nav bar visible above home indicator)
- Light mode locked
- Service logs section
- Team member management
- Voice memo + photo upload UI
- Suggestions system

---

## Still coming (needs a developer)

- Data persistence (Supabase integration)
- Real voice transcription (OpenAI Whisper)
- Real photo/video uploads
- User login / accounts

---

**Yardona SOP Platform v1.2** — Smart search + ranked AI results
