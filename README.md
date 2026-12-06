# Sejong Ieum (세종 이음)

A practice layer for people already learning Korean at a King Sejong Institute, matched
with approved Korean buddies. One real conversation a week, kind corrections, and daily
practice between lessons.

Membership is **approved, not open sign-up**. Learners are current King Sejong Institute
students (or approved by the Sejong Ieum team); buddies are verified native speakers.

Built as a working demo that runs with **no accounts, no API keys and no paid services**.
Built on the King Sejong Institute curriculum. The official KSIF logo is used at the project
owner's direction and remains KSIF property; unless separately agreed in writing, this is not
an official KSIF service.

---

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production check:

```bash
npm run build
npm start
```

The demo works offline for everything except the video/voice room (Jitsi) and Google Fonts.
All personal data is stored in this browser's `localStorage`.

---

## Two ways in

| Route | What it does |
|---|---|
| `/demo` | Signs in as **Aline**, a level-2 KSI learner in Kigali, matched with **Jiwon** in Seoul. Fastest way to see everything. |
| `/onboarding` | Creates your own passport: age gate (15+), role, 5-question placement, interests, availability, guardian consent for 15–17. Retaking the placement from the passport edits that profile in place (and keeps a verified KSI status). In the real product, membership and buddy status are approved by the team. |

You can reset the demo from **Passport → Reset demo data**.

### Suggested 5-minute walkthrough

1. **Home** — this week's match, the question of the week, next culture session.
2. **Conversation** — translation is ON and the correction from Jiwon is inline. To use
   corrector tools, switch to **Jiwon** in Passport → Demo controls, then open the
   conversation; only the buddy role sees them. The diff, the note and a new flashcard are
   created. Send a message, then send a voice note with the mic.
3. **Video / voice** — open the room from the chat header. Video and voice-only are both
   one tap; the call is a real Jitsi room in the browser.
4. **Practice** — review the seeded correction with Again / Hard / Good / Easy. The
   scheduler updates the due date.
5. **Sessions** — RSVP to a culture session and open its room.
6. **Community** — post two sentences, switch on Native tools, correct a post.
7. **Passport / Safety** — assigned role, KSI enrollment status, level, interests, guardian policy, block and report. Switch between **Aline (KSI learner)** and **Jiwon (verified buddy)**; toggle **Demo access preview → Open only** and watch the KSI room and KSI lounge lock.

---

## Access model: assigned roles + KSI-only spaces

Membership is **approved, not open sign-up**. The platform is for current King Sejong
Institute learners, verified Korean buddies and staff, all aged 15+. Every role is assigned,
and the King Sejong Institute spaces are narrower still.

| Role | Assigned by | Can use |
|---|---|---|
| `learner` | Sejong Ieum team, after approval | Member community, weekly match, practice, open sessions |
| `buddy` | Sejong Ieum team, after verification | Learner matches, corrections, open sessions |
| `moderator` | Admin | Reports, KSI enrollment review |
| `admin` | Existing admin | Role assignment, enrollment verification, moderation |

**KSI-only access is separate from the account role.** A learner gets the KSI badge and
unlocks KSI rooms / the KSI lounge only when all of these are true:

1. `ksi_status = 'active'` on the profile,
2. a `ksi_enrollments` row with `status = 'verified'`,
3. today is between the course `term_start` and `term_end`.

A finished term loses access. Being a past student is not enough. Approved learners who
are between courses keep the member community, the weekly match and practice.

In the demo, Aline is a verified current KSI student at the Kigali institute; Eric is
pending. The passport has a **Demo access preview** switch so you can see both sides without
a backend, plus a persona switch between **Aline (KSI learner)** and **Jiwon (Korean
buddy)** — correction tools follow the assigned role, so only the buddy sees them. Roles are
seeded and displayed with the assigner — the demo does not contain a full admin console.

**Postgres enforcement:** in `supabase/schema.sql`, roles and KSI status cannot be changed
by the client (a trigger protects them), `assign_account_role()` and
`verify_ksi_enrollment()` are staff-only security-definer RPCs, and RLS filters KSI sessions
and KSI posts through `has_active_ksi()`.

---

## What is actually implemented

### Core five

| Feature | State in this build |
|---|---|
| **Ieum Match** | Weekly match card, score, reasons, availability overlap, accept/decline is represented by the seeded match. The scoring rules are documented in the brief; a live matching job is a backend task. |
| **Conversation Room** | Real text chat, translation toggle, Korean text-to-speech, inline corrections with word diff + reason, prompts, block state, voice notes. |
| **Level Passport** | Real 5-question placement, level/KSI book/TOPIK estimate, interests, availability, age and guardian consent, local persistence. |
| **Daily Practice** | Real spaced repetition (Again/Hard/Good/Easy), starter deck, corrections become cards, Hangul lab with pronunciation, progress stats. |
| **Culture Sessions** | Seeded calendar, CAT/KST conversion, RSVP with capacity, past-session summaries, real Jitsi room links. **KSI-only rooms are locked unless the student has a verified, currently active KSI course.** |

### Supporting five

- **Correction Notebook** — saved corrections, tag filters, word-level diff, weekly summary.
- **Voice & Pronunciation** — in-browser `MediaRecorder` voice notes, playback, 45-second cap.
- **Community Board** — posts, likes, native corrections, prompt of the day, and a **KSI lounge** visible only to verified current KSI students.
- **Streaks & Badges** — week/streak display in the shell and home (lightweight, not a full system).
- **Trust & Safety** — 15+ gate, guardian consent, rules page, local report/block actions, call safety.

### Video and voice

- **Voice notes**: recorded in the chat composer, stored as a data URL in local state, playable
  inline. Capped at 45 seconds because the demo uses browser storage.
- **Video/voice rooms**: `/call` embeds **Jitsi Meet** in an iframe. The domain defaults to
  `meet.jit.si` and can be changed with `NEXT_PUBLIC_JITSI_DOMAIN`. No account, no key, no
  meeting limit, no cost. "Voice only" starts with the camera muted.
- **Culture rooms**: each session links to its own Jitsi room.
- **Speech**: Korean playback uses the browser's `SpeechSynthesis` (`ko-KR`), so no TTS bill.

Rooms are private-by-link, not end-to-end encrypted group calls. For a real cohort, use a
Jitsi deployment you control or Jitsi as a service, and keep the same UI.

### Honest limitations

- **No real auth** — the demo uses local profiles so you can try the full loop without signing up.
- **No backend** — messages, corrections and voice notes live in `localStorage` (a few voice notes
  can fill the quota; the app keeps working in memory if a save fails).
- **Translation is a phrasebook** — seeded messages and common phrases translate; arbitrary text
  falls back to no translation. The live app should call a translation API and label it as assistive.
- **Matching is seeded** — one learner ↔ one buddy. The scorer is specified, not running.
- **Roles and KSI access are demo state** — Aline is seeded as verified, Eric as pending; the
  passport switch previews access. There is no live admin console or coordinator review in the demo.
- **Moderation is local** — report/block update local state; there is no review queue yet.
- **No automated tests** — verified with `npx tsc --noEmit` and `next build`, plus route smoke checks.

---

## Stack and why it is free

| Layer | Choice | Cost |
|---|---|---|
| App | Next.js 15 (App Router) + TypeScript | Free / open source |
| UI | Tailwind CSS 4, custom brand tokens | Free |
| Demo state | React context + `localStorage` | Free |
| Fonts | Google Fonts (Inter, Noto Sans KR, Gowun Batang) | Free |
| Calls | Jitsi Meet public instance | Free |
| Hosting | Vercel free tier (or any Node host) | Free |
| Production database | **PostgreSQL** — use Supabase's free Postgres, Neon, or any managed Postgres. The RLS file targets Supabase Auth/Storage. | Free to start |
| Production auth/storage | Supabase free tier (or another auth provider + S3-compatible storage) | Free to start |

No payment provider, no ads, no paid API is required to run or demo this.

### Why Supabase for production

It is the shortest path from this demo to a real product on a free tier: Postgres for the data
model, email magic-link auth (including guardian consent records), Realtime for chat,
Storage for voice notes, and row-level security so participants can only read their own
conversations. `supabase/schema.sql` is a starter schema with policies.

Alternative: Neon (Postgres) + Auth.js + a realtime service; more wiring, more control.

### Production handoff (in order)

1. Create a free Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Copy `.env.example` to `.env.local` and fill the two public keys.
4. Add `@supabase/supabase-js` and `@supabase/ssr`.
5. Replace the actions in `lib/store.tsx` with Supabase queries. The UI only depends on the
   context API (`me`, `partner`, `data`, `sendMessage`, `addCorrection`, ...), so pages do not
   change.
6. Move matching into a scheduled Postgres function or Edge Function; write matches with the
   service role, never from the client. Assign account roles only with
   `assign_account_role()`, and verify KSI enrollment only with
   `verify_ksi_enrollment()` — never from the browser.
7. Add translation + moderation Edge Functions; keep translation labelled and opt-in.
8. For production calls, point `NEXT_PUBLIC_JITSI_DOMAIN` at your own Jitsi/JaaS deployment
   (free tier) instead of `meet.jit.si`.
9. Deploy to Vercel; set the Supabase env vars.
10. Do not add a paywall. The product promise is free for approved KSI learners and verified
    buddies.

---

## Project structure

```
app/
  page.tsx                 Landing page (brand system)
  onboarding/page.tsx      Age gate, role, placement, interests, review
  demo/page.tsx            One-click demo as Aline
  (app)/                   Signed-in shell (sidebar + mobile nav)
    home/                  Weekly match, prompt, next session, stats
    chat/                  Conversation, translation, corrections, voice notes
    call/                  Jitsi video / voice-only room
    practice/              SRS deck + Hangul lab
    sessions/              Culture calendar + RSVP + rooms
    community/             Posts + native corrections
    notebook/              Corrections, tags, weekly report
    passport/              Level, interests, safety, demo reset
  safety/                  Public rules, minors, privacy, report/block demo
components/                Logo, avatar, icons, app shell, speech
lib/
  data.ts                  Demo profiles, messages, sessions, posts, deck
  store.tsx                All state + actions (replace this for production)
  srs.ts                   Spaced repetition
  translate.ts             Offline phrasebook (placeholder)
  diff.ts                  Word diff for corrections
  format.ts                Timezone / date / avatar helpers
  types.ts                 Shared types
supabase/schema.sql        Starter schema + RLS policies
```

---

## Brand

- Korean colour base (오방색): Sejong Blue `#004C97`, Dancheong Red `#8A1538`, Ochre `#C99A2E`,
  Jade `#2F6B4F`, Celadon `#A9C7B8`, on hanji paper `#F9F4EB` with ink `#1B1F24`.
- The header, footer and landing page use the official King Sejong Institute Foundation logo
  from `public/brand/ksif-logo.svg`, reproduced without alteration. It remains KSIF property;
  confirm permission before any public launch.
- `public/brand/ksif-symbol.svg` is a crop of the official CI symbol, used for the favicon and
  compact app marks. `app/icon.svg` places that symbol on a hanji tile.
- Fonts: Inter, Noto Sans KR and Gowun Batang from Google Fonts. No official KSIF webfont is
  bundled.
- A five-colour dancheong rule, hanji paper grain and a small 이음 seal carry the identity
  through the UI. The design tokens live in `app/globals.css`.
- The product name is **Sejong Ieum** as a working title; review it before launch to avoid
  implying institutional endorsement beyond the logo permission above.

## Age and safety

The app is 15+. Under 18 requires guardian confirmation in onboarding (recorded as a local
consent flag in the demo). The rules page covers contact details, money, consent, reporting,
minors and privacy. This is a product policy demo, not legal advice.

## License

Code is provided for the project owner to adapt. Fonts and Jitsi remain under their own
licences. The King Sejong Institute name and identity belong to KSIF; this project is
independent.
