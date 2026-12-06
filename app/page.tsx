import Link from "next/link";
import { Avatar } from "@/components/avatar";
import { CorrectionCard } from "@/components/correction-card";
import { Icon } from "@/components/icons";
import { OfficialLogo } from "@/components/logo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge, SectionHeading } from "@/components/ui";
import { demoCorrections, demoProfiles } from "@/lib/data";

const aline = demoProfiles.find((profile) => profile.id === "aline")!;
const jiwon = demoProfiles.find((profile) => profile.id === "jiwon")!;
const seedCorrection = demoCorrections[0];

const coreFeatures = [
  {
    icon: "spark" as const,
    title: "Ieum Match",
    kicker: "One person, one week",
    body: "A weekly match with one approved Korean buddy, chosen for level, interests and a real overlap in your calendars. You get the score and the reasons — not a swipe feed.",
    detail: "Availability overlap · level fit · shared interests",
  },
  {
    icon: "chat" as const,
    title: "Conversation Room",
    kicker: "Text, voice, correction",
    body: "Real text chat with assistive translation, Korean text-to-speech, voice notes, and inline corrections with a word-level diff and a reason you can keep.",
    detail: "Translation toggle · 45-second voice notes · block state",
  },
  {
    icon: "id" as const,
    title: "Level Passport",
    kicker: "A placement that follows you",
    body: "A five-question placement, your Sejong Korean book, a TOPIK estimate, interests and availability — the things a good match actually needs.",
    detail: "Level 1–6 · KSI book 1–8 · guardian consent for 15–17",
  },
  {
    icon: "cards" as const,
    title: "Daily Practice",
    kicker: "Corrections become cards",
    body: "Every correction can become a flashcard. Review with Again, Hard, Good or Easy; the scheduler moves the due date and keeps the habit small.",
    detail: "Spaced repetition · starter deck · Hangul lab",
  },
  {
    icon: "calendar" as const,
    title: "Culture Sessions",
    kicker: "A room with a time on it",
    body: "Seeded culture sessions with CAT/KST times, capacity, RSVP and a real Jitsi room. KSI-only rooms lock unless the student is currently enrolled.",
    detail: "Open rooms · KSI-only rooms · past-session summaries",
  },
];

const supporting = [
  {
    icon: "book" as const,
    title: "Correction Notebook",
    body: "Every saved correction in one place, with tags, word diff and a weekly summary.",
  },
  {
    icon: "mic" as const,
    title: "Voice & Pronunciation",
    body: "Record a voice note in the browser, play it back, and hear the corrected phrase.",
  },
  {
    icon: "users" as const,
    title: "Community Board",
    body: "Short posts, native corrections, a prompt of the day, and a lounge only current KSI students can see.",
  },
  {
    icon: "flame" as const,
    title: "Streaks & Badges",
    body: "A light weekly streak in the shell and on the home page. No guilt mechanics.",
  },
  {
    icon: "shield" as const,
    title: "Trust & Safety",
    body: "A 15+ gate, approved membership, guardian consent, clear rules, and local report and block actions.",
  },
];

const featureTones = [
  "bg-sejong-tint text-sejong",
  "bg-red-tint text-red",
  "bg-ochre-tint text-ochre-deep",
  "bg-jade-tint text-jade",
  "bg-celadon-tint text-jade-deep",
];

const supportingTones = [
  "text-sejong",
  "text-red",
  "text-ochre-deep",
  "text-jade",
  "text-plum",
];

const roles = [
  {
    role: "Learner",
    assigned: "Sejong Ieum team, after approval",
    can: "Member community, weekly match, practice, open sessions",
    tone: "blue" as const,
  },
  {
    role: "Buddy",
    assigned: "Sejong Ieum team, after verification",
    can: "Learner matches, corrections, open sessions",
    tone: "red" as const,
  },
  {
    role: "Moderator",
    assigned: "Admin",
    can: "Reports, KSI enrolment review",
    tone: "gold" as const,
  },
  {
    role: "Admin",
    assigned: "Existing admin",
    can: "Role assignment, enrolment verification, moderation",
    tone: "gray" as const,
  },
];

export default function HomePage() {
  return (
    <div>
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-24 top-10 hidden select-none font-korean text-[18rem] leading-none text-sejong/[0.045] lg:block">
            이음
          </div>
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-20">
            <div className="relative animate-fade-up">
              <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-line bg-white/70 px-3 py-1.5">
                <OfficialLogo className="h-6 w-auto" />
                <span className="hidden h-4 w-px bg-line sm:block" />
                <span className="text-[0.66rem] font-medium tracking-[0.05em] text-gray">
                  For King Sejong Institute learners
                </span>
              </div>
              <p className="eyebrow flex items-center gap-2.5">
                <span className="flex gap-1" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-sejong" />
                  <span className="h-1.5 w-1.5 rounded-full bg-red" />
                  <span className="h-1.5 w-1.5 rounded-full bg-ochre" />
                  <span className="h-1.5 w-1.5 rounded-full bg-jade" />
                  <span className="h-1.5 w-1.5 rounded-full bg-celadon" />
                </span>
                A practice layer between lessons
              </p>
              <h1 className="mt-6 max-w-xl font-display text-[3.35rem] leading-[0.98] tracking-[-0.03em] text-ink sm:text-[4.6rem] lg:text-[5.15rem]">
                One real
                <br />
                <span className="text-sejong">conversation</span>
                <br />
                a week. In Korean.
              </h1>
              <p className="mt-6 max-w-lg text-[1.02rem] leading-relaxed text-gray">
                Already learning Korean at a King Sejong Institute? Match with an approved
                Korean buddy, get kind corrections, and turn every mistake into daily practice.
                Built for learners who want to use the language between lessons, not just collect
                them.
              </p>
              <p className="mt-3 max-w-lg font-korean text-sm leading-relaxed text-muted">
                매주 한 번, 진짜 한국어로. 실수는 기록되고, 기록은 연습이 됩니다.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-2.5">
                <Link href="/demo" className="btn btn-primary px-6 py-3.5">
                  Try the demo as Aline
                  <Icon name="arrowRight" size={14} />
                </Link>
                <Link href="/onboarding" className="btn btn-secondary px-5 py-3.5">
                  Build your passport
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.72rem] font-medium text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="check" size={13} className="text-sejong" /> Current KSI learners + verified buddies
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="shield" size={13} className="text-sejong" /> Approved members only
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="check" size={13} className="text-sejong" /> 15+ with guardian consent under 18
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="check" size={13} className="text-sejong" /> No sign-up in the demo
                </span>
              </div>
            </div>

            {/* Match card */}
            <div className="relative animate-fade-up [animation-delay:120ms]">
              <div className="absolute -left-4 -top-4 hidden h-24 w-24 rounded-full border border-sejong/15 sm:block" />
              <div className="relative rounded-[1.75rem] border border-line bg-white/80 p-5 shadow-[0_30px_70px_-45px_rgba(27,31,36,0.45)] sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="eyebrow">Week 14 · Ieum Match</p>
                    <p className="mt-1 text-sm font-semibold text-ink">Aline &amp; Jiwon</p>
                  </div>
                  <Badge tone="green">
                    <Icon name="check" size={11} /> 92% fit
                  </Badge>
                </div>

                <div className="mt-5 flex items-center gap-4">
                  <Avatar profile={aline} size="lg" />
                  <div className="flex-1 border-y border-line py-3 text-center">
                    <p className="font-display text-2xl leading-none text-sejong">92</p>
                    <p className="mt-1 text-[0.58rem] font-semibold tracking-[0.16em] text-muted uppercase">
                      match score
                    </p>
                  </div>
                  <Avatar profile={jiwon} size="lg" />
                </div>

                <div className="mt-5 space-y-2.5">
                  {[
                    "Saturday morning is free for both of you",
                    "You both chose cooking, history and language exchange",
                    "Aline is in Sejong Korean 2; Jiwon volunteers at level 2–3",
                  ].map((reason) => (
                    <div key={reason} className="flex items-start gap-2.5 text-[0.78rem] leading-relaxed text-gray">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sejong/50" />
                      {reason}
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between rounded-xl bg-paper-2/70 px-3.5 py-3">
                  <div>
                    <p className="text-[0.62rem] font-semibold tracking-[0.12em] text-muted uppercase">
                      Next conversation
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ink">Saturday · 19:00 KST</p>
                  </div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sejong text-white">
                    <Icon name="video" size={16} />
                  </span>
                </div>

                <div className="mt-4 rounded-xl border border-[#CFE0D5] bg-[#F4F9F5] p-3.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[0.6rem] font-semibold tracking-[0.12em] text-[#2F6B4F] uppercase">
                      Correction of the week
                    </p>
                    <Badge tone="green">Grammar</Badge>
                  </div>
                  <p className="mt-2 font-korean text-sm leading-relaxed text-ink">
                    <del className="rounded bg-[#F7E8EC] px-0.5 text-red/70">문을 닫았어요</del>{" "}
                    <span className="text-muted">→</span>{" "}
                    <ins className="rounded bg-[#DDEFE2] px-0.5 font-medium text-[#2F6B4F] no-underline">
                      문이 닫혀 있었어요
                    </ins>
                  </p>
                  <p className="mt-1.5 text-[0.72rem] leading-relaxed text-[#4C6B58]">
                    “The door was closed,” not “someone closed the door.”
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-5 -right-3 hidden rounded-2xl border border-line bg-paper px-4 py-3 shadow-lg sm:block">
                <p className="text-[0.6rem] font-semibold tracking-[0.14em] text-muted uppercase">
                  This week
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-ink">
                  <Icon name="flame" size={14} className="text-red" /> 6-week streak
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Premise */}
        <section className="border-y border-line bg-white/45">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <p className="eyebrow">Why another Korean app?</p>
                <h2 className="mt-4 max-w-md font-display text-3xl leading-[1.08] text-ink sm:text-[2.6rem]">
                  Most apps teach you Korean. They don’t give you a Korean.
                </h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  {
                    icon: "book" as const,
                    title: "Lessons end",
                    body: "You finish the unit and close the app. Nobody is waiting to hear the sentence out loud.",
                  },
                  {
                    icon: "chat" as const,
                    title: "Corrections vanish",
                    body: "A kind stranger fixes your sentence in a chat, then the chat scrolls away.",
                  },
                  {
                    icon: "cards" as const,
                    title: "Practice drifts",
                    body: "Without a small, specific next step, the habit lasts a fortnight.",
                  },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl border border-line bg-paper p-5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sejong-tint text-sejong">
                      <Icon name={item.icon} size={16} />
                    </span>
                    <h3 className="mt-4 font-display text-xl text-ink">{item.title}</h3>
                    <p className="mt-2 text-[0.82rem] leading-relaxed text-gray">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-line bg-paper-2/60 px-5 py-4 text-sm text-gray">
              <span className="font-semibold text-ink">So we built the layer after the lesson:</span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="spark" size={14} className="text-sejong" /> one match
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="chat" size={14} className="text-sejong" /> one conversation
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="cards" size={14} className="text-sejong" /> one correction kept
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="reset" size={14} className="text-sejong" /> repeat next week
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2.5 rounded-2xl border border-line bg-white/60 px-5 py-3.5">
              <span className="mr-1 text-[0.6rem] font-semibold tracking-[0.16em] text-muted uppercase">
                오방색 · the Korean colour base
              </span>
              {[
                ["쪽빛", "Sejong blue", "bg-sejong"],
                ["단청 적", "Dancheong red", "bg-red"],
                ["황", "Ochre", "bg-ochre"],
                ["단청 녹", "Jade", "bg-jade"],
                ["청자", "Celadon", "bg-celadon"],
              ].map(([kr, en, swatch]) => (
                <span
                  key={en}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-2.5 py-1"
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${swatch}`} aria-hidden="true" />
                  <span className="font-korean text-[0.7rem] text-ink">{kr}</span>
                  <span className="text-[0.58rem] tracking-[0.08em] text-muted uppercase">{en}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="A small loop, designed to survive a busy week."
            lead="No streak guilt and no infinite feed. Three steps, one hour, and something concrete to practise before the next call."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                n: "01",
                title: "Build your passport",
                body: "A five-question placement, your age gate, role, interests and availability. Under 18 adds a guardian consent step. Everything is stored locally in this demo.",
                link: { href: "/onboarding", label: "Build a passport" },
              },
              {
                n: "02",
                title: "Meet your match",
                body: "One learner with one buddy, with the score and the reasons visible. Availability, level and interests all count. Accept the match and open the conversation.",
                link: { href: "/demo", label: "See a match" },
              },
              {
                n: "03",
                title: "Turn the call into practice",
                body: "Text, voice notes or a Jitsi room. Every correction can become a flashcard, and the scheduler tells you what to review tomorrow.",
                link: { href: "/practice", label: "Open the practice" },
              },
            ].map((step) => (
              <article key={step.n} className="relative flex flex-col rounded-2xl border border-line bg-white/60 p-6">
                <span className="font-mono text-[0.7rem] font-medium tracking-[0.14em] text-sejong/60">
                  {step.n}
                </span>
                <h3 className="mt-4 font-display text-2xl text-ink">{step.title}</h3>
                <p className="mt-3 flex-1 text-[0.85rem] leading-relaxed text-gray">{step.body}</p>
                <Link
                  href={step.link.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-sejong hover:text-sejong-deep"
                >
                  {step.link.label}
                  <Icon name="arrowRight" size={13} />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* The loop visual */}
        <section className="border-y border-line bg-white/45">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="eyebrow">The loop</p>
              <h2 className="mt-4 max-w-lg font-display text-3xl leading-[1.08] text-ink sm:text-[2.6rem]">
                A correction is only useful if it comes back.
              </h2>
              <p className="mt-4 max-w-lg text-[0.98rem] leading-relaxed text-gray">
                Jiwon fixes one sentence in the conversation. The fix enters the notebook with the
                reason, becomes a card in the practice deck, and returns on a schedule. The next
                call starts with the thing you got wrong last time.
              </p>
              <div className="mt-7 space-y-3">
                {[
                  ["Conversation", "Aline writes: 문을 닫았어요."],
                  ["Correction", "Jiwon changes it to 문이 닫혀 있었어요 and explains why."],
                  ["Notebook", "The correction is saved with the grammar tag and word diff."],
                  ["Practice", "Again / Hard / Good / Easy moves the card’s due date."],
                ].map(([label, body], index) => (
                  <div key={label} className="flex items-start gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sejong text-[0.65rem] font-semibold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink">{label}</p>
                      <p className="text-[0.8rem] leading-relaxed text-gray">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <CorrectionCard correction={seedCorrection} authorName="Jiwon" compact />
              <div className="rounded-2xl border border-line bg-paper p-5">
                <div className="flex items-center justify-between">
                  <p className="eyebrow">Due today · Practice</p>
                  <Badge tone="red">3 cards</Badge>
                </div>
                <p className="mt-4 font-korean text-lg text-ink">문이 닫혀 있었어요</p>
                <p className="mt-1 text-sm text-gray">The door was closed</p>
                <div className="mt-4 grid grid-cols-4 gap-2">
                  {["Again", "Hard", "Good", "Easy"].map((rating) => (
                    <span
                      key={rating}
                      className={`rounded-lg border px-2 py-2 text-center text-[0.65rem] font-semibold ${
                        rating === "Good"
                          ? "border-sejong bg-sejong text-white"
                          : "border-line bg-white text-gray"
                      }`}
                    >
                      {rating}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-[0.68rem] text-muted">
                  <span>Interval · 1 day</span>
                  <span>Next review · tomorrow</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeading
            eyebrow="The product"
            title="Five core features. Five supporting ones."
            lead="Everything here runs in the demo without an account, a paid API or a backend. The production path is documented in the README."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {coreFeatures.map((feature, index) => (
              <article
                key={feature.title}
                className={`rounded-2xl border border-line bg-white/60 p-6 ${
                  index === 0 ? "md:col-span-2 md:grid md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-8" : ""
                }`}
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${
                        featureTones[index % featureTones.length]
                      }`}
                    >
                      <Icon name={feature.icon} size={18} />
                    </span>
                    <span className="text-[0.62rem] font-semibold tracking-[0.14em] text-muted uppercase">
                      {feature.kicker}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl text-ink">{feature.title}</h3>
                </div>
                <div>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-gray md:mt-0">{feature.body}</p>
                  <p className="mt-3 text-[0.7rem] font-medium tracking-[0.04em] text-sejong/80">
                    {feature.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {supporting.map((item, index) => (
              <div key={item.title} className="rounded-2xl border border-line bg-paper-2/40 p-4">
                <Icon
                  name={item.icon}
                  size={16}
                  className={supportingTones[index % supportingTones.length]}
                />
                <h3 className="mt-3 text-sm font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[0.74rem] leading-relaxed text-gray">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Access */}
        <section id="access" className="border-y border-line bg-white/45">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <SectionHeading
              eyebrow="Access model"
              title="Approved members. Assigned roles. KSI spaces that stay closed."
              lead="Membership is approved, not open sign-up. Current King Sejong Institute learners, verified buddies and staff get assigned roles. KSI-only rooms and the KSI lounge also need a verified, currently active enrolment — not just a past course."
            />

            <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="overflow-hidden rounded-2xl border border-line bg-paper">
                <div className="grid grid-cols-[0.8fr_1fr_1.4fr] gap-4 border-b border-line bg-paper-2/70 px-4 py-3 text-[0.6rem] font-semibold tracking-[0.14em] text-muted uppercase sm:px-5">
                  <span>Role</span>
                  <span>Assigned by</span>
                  <span>Can use</span>
                </div>
                {roles.map((item) => (
                  <div
                    key={item.role}
                    className="grid grid-cols-[0.8fr_1fr_1.4fr] items-start gap-4 border-b border-line/70 px-4 py-4 last:border-0 sm:px-5"
                  >
                    <Badge tone={item.tone}>{item.role}</Badge>
                    <p className="text-[0.76rem] leading-relaxed text-gray">{item.assigned}</p>
                    <p className="text-[0.76rem] leading-relaxed text-gray">{item.can}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-sejong/20 bg-sejong-tint/60 p-6">
                <div className="flex items-center gap-2">
                  <Icon name="lock" size={16} className="text-sejong" />
                  <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-sejong uppercase">
                    KSI-only access
                  </p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray">
                  A learner unlocks KSI rooms and the KSI lounge only when all three are true:
                </p>
                <ol className="mt-4 space-y-3">
                  {[
                    "ksi_status is active on the profile",
                    "a ksi_enrollments row is verified",
                    "today is inside the course term",
                  ].map((item, index) => (
                    <li key={item} className="flex items-start gap-2.5 text-[0.8rem] text-ink">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[0.6rem] font-semibold text-sejong">
                        {index + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ol>
                <p className="mt-4 border-t border-sejong/15 pt-3 text-[0.72rem] leading-relaxed text-gray">
                  A finished term loses access. Being a past student is not enough. In the demo,
                  Aline is verified and Eric is pending; the Passport has a preview switch for both
                  sides.
                </p>
                <Link href="/demo" className="btn btn-secondary mt-5 w-full px-4 py-2.5">
                  See both sides in the demo
                  <Icon name="arrowRight" size={13} />
                </Link>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                ["Learner", "Aline · verified KSI student", "Rwanda · Sejong Korean 2", "blue"],
                ["Buddy", "Jiwon · verified volunteer", "Seoul · level 2–3", "red"],
                ["Pending", "Eric · KSI enrolment pending", "Rwanda · Sejong Korean 1", "gold"],
              ].map(([role, name, detail, tone]) => (
                <div key={role} className="flex items-center gap-3 rounded-2xl border border-line bg-paper p-4">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-[0.6rem] font-semibold ${
                      tone === "blue"
                        ? "bg-sejong-tint text-sejong"
                        : tone === "red"
                          ? "bg-red-tint text-red"
                          : "bg-[#FBF1DC] text-[#7A5A12]"
                    }`}
                  >
                    {role === "Learner" ? "L" : role === "Buddy" ? "B" : "P"}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{name}</p>
                    <p className="text-[0.7rem] text-muted">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Safety */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="eyebrow">Trust & safety</p>
              <h2 className="mt-4 max-w-md font-display text-3xl leading-[1.08] text-ink sm:text-[2.6rem]">
                A language exchange needs a door that closes.
              </h2>
              <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-gray">
                This is a product policy demo, not legal advice. The rules are written for a 15+
                audience, with extra consent for minors, clear contact boundaries, and a local
                report and block flow you can try.
              </p>
              <Link href="/safety" className="btn btn-secondary mt-6 px-5 py-3">
                Read the safety rules
                <Icon name="arrowRight" size={13} />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  icon: "shield" as const,
                  title: "15+ gate",
                  body: "Under 18 needs guardian confirmation during onboarding. The demo records it locally.",
                },
                {
                  icon: "lock" as const,
                  title: "Private by link",
                  body: "Calls are private-by-link, not a public room. For production, use a Jitsi deployment you control.",
                },
                {
                  icon: "alert" as const,
                  title: "No money, no pressure",
                  body: "The rules page covers contact details, money, consent, reporting and minors.",
                },
                {
                  icon: "flag" as const,
                  title: "Report and block",
                  body: "Report or block from the conversation and passport. The demo stores the action locally.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-line bg-white/60 p-5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-red-tint text-red">
                    <Icon name={item.icon} size={16} />
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-[0.76rem] leading-relaxed text-gray">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quote */}
        <section className="relative overflow-hidden border-y border-indigo-deep bg-indigo text-white">
          <div className="dancheong-rule absolute inset-x-0 top-0" />
          <div className="pointer-events-none absolute -right-16 -top-12 hidden select-none font-korean text-[13rem] leading-none text-white/[0.045] lg:block">
            이음
          </div>
          <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8">
            <Icon name="quote" size={24} className="mx-auto text-celadon/80" />
            <blockquote className="mt-6 font-display text-2xl leading-[1.35] sm:text-[2.1rem]">
              “I stopped waiting until I was ready. I started with one conversation, one correction,
              and one card on the bus.”
            </blockquote>
            <div className="mt-6 flex items-center justify-center gap-3">
              <Avatar profile={aline} size="sm" className="border-white/30 bg-white/10 text-white" />
              <div className="text-left">
                <p className="text-sm font-semibold">Aline Uwase</p>
                <p className="text-[0.7rem] text-celadon/80">KSI learner · Kigali</p>
              </div>
            </div>
          </div>
          <div className="dancheong-rule absolute inset-x-0 bottom-0" />
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-paper-2/70 px-6 py-14 text-center sm:px-12">
            <div className="dancheong-rule absolute inset-x-0 top-0" />
            <div className="pointer-events-none absolute inset-0 paper-grid opacity-40" />
            <div className="relative mx-auto max-w-2xl">
              <div className="mx-auto flex w-fit items-center gap-3">
                <OfficialLogo className="h-10 w-auto" />
                <span className="seal h-9 w-9 text-xs">이음</span>
              </div>
              <p className="eyebrow mt-5">The next conversation is the practice</p>
              <h2 className="mt-4 font-display text-3xl leading-[1.05] text-ink sm:text-[3.1rem]">
                Start with one real conversation.
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-gray">
                The demo signs you in as Aline, a level-2 KSI learner in Kigali, matched with
                Jiwon in Seoul. You can switch to Jiwon, preview the KSI lock, and reset the demo
                at any time.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-2.5">
                <Link href="/demo" className="btn btn-primary px-6 py-3.5">
                  Open the demo
                  <Icon name="arrowRight" size={14} />
                </Link>
                <Link href="/onboarding" className="btn btn-secondary px-5 py-3.5">
                  Build your passport
                </Link>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[0.7rem] text-muted">
                <span>Free</span>
                <span className="h-1 w-1 rounded-full bg-line" />
                <span>15+</span>
                <span className="h-1 w-1 rounded-full bg-line" />
                <span>No backend in the demo</span>
                <span className="h-1 w-1 rounded-full bg-line" />
                <span>localStorage only</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
