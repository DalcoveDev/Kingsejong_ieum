"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon, type IconName } from "@/components/icons";
import { LogoMark } from "@/components/logo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui";
import { useStore } from "@/lib/store";

const rules: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "user",
    title: "Be a person, not a performance",
    body: "Correct the sentence, not the person. Ask before giving feedback, keep notes short, and never mock an accent or a mistake.",
  },
  {
    icon: "lock",
    title: "Keep it private by link",
    body: "Calls and chats are private-by-link, not public rooms. Do not forward a room link, screenshot a conversation, or record a call without everyone's consent.",
  },
  {
    icon: "alert",
    title: "No money, ever",
    body: "Sejong Ieum is free. Asking for payment, gifts, crypto, or “tutoring fees” inside a match is a reportable offence. So is moving the conversation to another app to avoid moderation.",
  },
  {
    icon: "shield",
    title: "Respect the boundary",
    body: "No romantic pressure, no repeated contact after a no, no requests for personal details, photos, or addresses. A buddy is a practice partner, not a date or a therapist.",
  },
  {
    icon: "flag",
    title: "Speak up early",
    body: "If something feels off, block the person and file a report. You do not need proof or a perfect explanation. Leaving early is always allowed.",
  },
];

const minorRules = [
  "The platform is for approved members aged 15 and over. Under-15 accounts are not created.",
  "Learners aged 15–17 need a guardian to confirm consent during onboarding.",
  "Guardian consent is a recorded flag in this demo, not live verification.",
  "Calls with a minor should have a guardian aware of the time and the room link.",
  "Any sexual, romantic, or money-related contact with a minor is an immediate report to the team and, where relevant, the authorities.",
  "Moderators can remove a match or a room without notice when a minor's safety is at risk.",
];

const privacyPoints = [
  "The demo stores your passport, messages, corrections, practice cards and report/block state in this browser's localStorage.",
  "No account, email, phone number, or server is used. Clearing site data removes everything.",
  "In production, collect the minimum: a display name, city, time zone, level, and KSI enrolment reference where relevant.",
  "Do not publish exact addresses, school names, phone numbers, or daily routines on the community board.",
  "Translation and moderation are labelled, opt-in, and limited. This demo's translation is an offline phrasebook.",
  "You can reset the demo at any time from Passport → Reset demo data.",
];

export default function SafetyPage() {
  const { me, partner, reportUser, blockUser, unblockUser } = useStore();
  const [reason, setReason] = useState("Uncomfortable contact");
  const [note, setNote] = useState("");
  const [done, setDone] = useState<"report" | "block" | null>(null);

  const blocked = Boolean(me && partner && me.blockedIds.includes(partner.id));

  function fileReport() {
    if (!partner) return;
    reportUser(partner.id, reason, note);
    setDone("report");
  }

  function toggleBlock() {
    if (!partner) return;
    if (blocked) {
      unblockUser(partner.id);
      setDone(null);
    } else {
      blockUser(partner.id);
      setDone("block");
    }
  }

  return (
    <div>
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden border-b border-line">
          <div className="pointer-events-none absolute -right-20 -top-10 hidden select-none font-korean text-[15rem] leading-none text-red/[0.05] lg:block">
            안전
          </div>
          <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-tint text-red">
                <Icon name="shield" size={20} />
              </span>
              <p className="eyebrow">Trust &amp; safety · public rules</p>
            </div>
            <h1 className="mt-5 max-w-2xl font-display text-4xl leading-[1.02] text-ink sm:text-[3.6rem]">
              A language exchange needs a door that closes.
            </h1>
            <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-gray">
              Sejong Ieum matches one current King Sejong Institute learner with one verified
              buddy for one real conversation a week. Membership is approved, not open sign-up.
              That closeness only works if the rules are clear, the exit is easy, and minors are
              protected. This is a product policy demo, not legal advice.
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <a href="#rules" className="btn btn-primary px-5 py-2.5">
                Read the rules <Icon name="arrowRight" size={13} />
              </a>
              <a href="#report" className="btn btn-secondary px-5 py-2.5">
                Report or block
              </a>
              <Link href="/demo" className="btn btn-ghost px-4 py-2.5">
                Open the demo
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.72rem] font-medium text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Icon name="shield" size={13} className="text-sejong" /> Approved members only
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="check" size={13} className="text-sejong" /> 15+ only
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="check" size={13} className="text-sejong" /> Guardian consent under 18
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="check" size={13} className="text-sejong" /> Free, no money
              </span>
            </div>
          </div>
        </section>

        <section id="rules" className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
          <p className="eyebrow">The five rules</p>
          <h2 className="mt-3 font-display text-3xl text-ink sm:text-[2.4rem]">
            Short enough to remember on a bad day.
          </h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {rules.map((rule, index) => (
              <article key={rule.title} className="rounded-2xl border border-line bg-white/60 p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sejong-tint text-sejong">
                    <Icon name={rule.icon} size={16} />
                  </span>
                  <span className="font-mono text-[0.68rem] font-medium tracking-[0.12em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl text-ink">{rule.title}</h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-gray">{rule.body}</p>
              </article>
            ))}
            <div className="flex flex-col justify-center rounded-2xl border border-sejong/20 bg-sejong-tint/50 p-5">
              <p className="font-display text-xl text-ink">The one-line version</p>
              <p className="mt-2 text-[0.86rem] leading-relaxed text-sejong">
                Kind corrections, clear boundaries, no money, and leave the moment you feel unsafe.
              </p>
            </div>
          </div>
        </section>

        <section id="minors" className="border-y border-line bg-white/40">
          <div className="mx-auto grid max-w-4xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow">Under 18</p>
              <h2 className="mt-3 font-display text-3xl leading-tight text-ink">
                Minors get a smaller, safer room.
              </h2>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-gray">
                The 15+ gate is not a formality. A learner under 18 needs a guardian in the loop,
                and the team can restrict matching, calls, or the community board for any account
                where safety is uncertain.
              </p>
              <div className="mt-4 rounded-xl border border-[#E9D7AE] bg-[#FBF1DC]/60 px-4 py-3">
                <p className="flex items-start gap-2 text-[0.76rem] leading-relaxed text-[#7A5A12]">
                  <Icon name="alert" size={14} className="mt-0.5 shrink-0" />
                  In the demo, guardian consent is a local checkbox. It does not verify a real
                  guardian or a real age.
                </p>
              </div>
            </div>
            <ul className="space-y-2.5">
              {minorRules.map((rule) => (
                <li
                  key={rule}
                  className="flex items-start gap-3 rounded-xl border border-line bg-paper px-4 py-3 text-[0.82rem] leading-relaxed text-gray"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sejong-tint text-sejong">
                    <Icon name="check" size={11} />
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="privacy" className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow">Privacy</p>
              <h2 className="mt-3 font-display text-3xl leading-tight text-ink">
                Small data, clearly held.
              </h2>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-gray">
                The demo is deliberately backend-free. In production, the same principle applies:
                collect the minimum needed for a safe match, and say where it lives.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-white/60 p-5">
              <ul className="space-y-3">
                {privacyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[0.82rem] leading-relaxed text-gray">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sejong/60" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
                <Badge tone="gray">localStorage</Badge>
                <Badge tone="gray">No account</Badge>
                <Badge tone="gray">No paid API</Badge>
              </div>
            </div>
          </div>
        </section>

        <section id="report" className="border-y border-line bg-white/40">
          <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
              <div>
                <p className="eyebrow">Report and block</p>
                <h2 className="mt-3 font-display text-3xl leading-tight text-ink">
                  Try the safety actions.
                </h2>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-gray">
                  Blocking stops the conversation for this profile. Reporting records a reason in
                  this browser. Neither action notifies the other person in the demo, and neither
                  needs a perfect explanation.
                </p>
                <div className="mt-5 space-y-2.5">
                  {[
                    ["Block", "The composer closes. You can unblock at any time."],
                    ["Report", "A local record with a reason and an optional note."],
                    ["Escalate", "In production, a moderator queue and a written response SLA."],
                  ].map(([title, body]) => (
                    <div key={title} className="flex items-start gap-3">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sejong text-[0.58rem] font-semibold text-white">
                        <Icon name="check" size={10} />
                      </span>
                      <p className="text-[0.8rem] leading-relaxed text-gray">
                        <span className="font-semibold text-ink">{title}.</span> {body}
                      </p>
                    </div>
                  ))}
                </div>
                <Link href="/demo" className="btn btn-secondary mt-6 px-5 py-2.5">
                  Open the demo to try it
                </Link>
              </div>

              <div className="rounded-2xl border border-line bg-paper p-5">
                {me && partner ? (
                  <>
                    <div className="flex items-center justify-between">
                      <p className="eyebrow">Demo safety panel</p>
                      <Badge tone={blocked ? "red" : "gray"}>
                        {blocked ? "Blocked" : "Not blocked"}
                      </Badge>
                    </div>
                    <p className="mt-2 text-[0.78rem] leading-relaxed text-gray">
                      Acting on your current match,{" "}
                      <span className="font-semibold text-ink">{partner.name}</span>.
                    </p>

                    <label className="mt-4 block">
                      <span className="text-[0.62rem] font-semibold tracking-[0.1em] text-muted uppercase">
                        Reason
                      </span>
                      <select
                        value={reason}
                        onChange={(event) => setReason(event.target.value)}
                        className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-sejong/50"
                      >
                        <option>Uncomfortable contact</option>
                        <option>Harassment</option>
                        <option>Money request</option>
                        <option>Under 18 concern</option>
                        <option>Other</option>
                      </select>
                    </label>
                    <label className="mt-3 block">
                      <span className="text-[0.62rem] font-semibold tracking-[0.1em] text-muted uppercase">
                        Note (optional)
                      </span>
                      <input
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                        placeholder="What happened?"
                        className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-sejong/50"
                      />
                    </label>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <button type="button" onClick={toggleBlock} className="btn btn-secondary px-4 py-2">
                        <Icon name="lock" size={13} /> {blocked ? "Unblock" : "Block"}
                      </button>
                      <button
                        type="button"
                        onClick={fileReport}
                        disabled={!note.trim()}
                        className="btn btn-red px-4 py-2"
                      >
                        <Icon name="flag" size={13} /> File report
                      </button>
                    </div>
                    {done && (
                      <p className="mt-3 flex items-center gap-2 rounded-lg bg-[#F4F9F5] px-3 py-2 text-[0.74rem] text-[#2F6B4F]">
                        <Icon name="check" size={13} />
                        {done === "report"
                          ? "Report stored locally. A moderator queue is not part of this demo."
                          : blocked
                            ? "Conversation blocked locally."
                            : "Conversation unblocked."}
                      </p>
                    )}
                  </>
                ) : (
                  <div className="text-center">
                    <LogoMark className="mx-auto h-12 w-12" />
                    <p className="mt-4 font-display text-xl text-ink">No active match yet.</p>
                    <p className="mt-2 text-[0.8rem] leading-relaxed text-gray">
                      Open the demo as Aline to try block and report against a real seeded match,
                      or build your own passport.
                    </p>
                    <div className="mt-4 flex justify-center gap-2">
                      <Link href="/demo" className="btn btn-primary px-4 py-2">
                        Open the demo
                      </Link>
                      <Link href="/onboarding" className="btn btn-secondary px-4 py-2">
                        Build a passport
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
          <div className="rounded-[1.5rem] border border-line bg-paper-2/60 p-6 sm:p-8">
            <h2 className="font-display text-2xl text-ink">Contact and escalation</h2>
            <p className="mt-2 max-w-2xl text-[0.85rem] leading-relaxed text-gray">
              In this demo there is no live inbox. In production, publish a monitored safety
              address, a response-time target, a moderator escalation path, and a clear route for
              urgent concerns involving a minor.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                ["Safety inbox", "safety@example.org", "Monitored, 48h target"],
                ["Moderator queue", "Reports triaged", "Block first, review second"],
                ["Minor escalation", "Immediate review", "Guardian + authorities where needed"],
              ].map(([title, value, detail]) => (
                <div key={title} className="rounded-xl border border-line bg-white/70 px-4 py-3">
                  <p className="text-[0.6rem] font-semibold tracking-[0.12em] text-muted uppercase">
                    {title}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">{value}</p>
                  <p className="text-[0.68rem] text-muted">{detail}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 border-t border-line pt-4 text-[0.7rem] leading-relaxed text-muted">
              This page is a product policy demo, not legal advice. Adapt it with a lawyer for your
              jurisdiction before launch.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
