"use client";

import Link from "next/link";
import { Avatar } from "@/components/avatar";
import { CorrectionCard } from "@/components/correction-card";
import { Icon } from "@/components/icons";
import { Badge, ProgressBar, Stat } from "@/components/ui";
import { formatDate, kstAndCat, relativeDay } from "@/lib/format";
import { useStore } from "@/lib/store";

export default function HomePage() {
  const { me, partner, data, dueCount, streak, hasKsiAccess, canAccessSession } = useStore();

  if (!me) return null;

  const now = Date.now();
  const futureSessions = data.sessions
    .filter((session) => new Date(session.startsAt).getTime() > now)
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());
  const nextSession = futureSessions[0] ?? data.sessions[0];
  const nextAccess = nextSession ? canAccessSession(nextSession) : false;
  const times = nextSession ? kstAndCat(nextSession.startsAt) : null;

  const sharedAvailability = partner
    ? me.availability.filter((slot) => partner.availability.includes(slot))
    : [];
  const sharedInterests = partner
    ? me.interests.filter((interest) => partner.interests.includes(interest))
    : [];
  const score = partner
    ? Math.min(
        98,
        Math.max(
          64,
          78 +
            sharedAvailability.length * 6 +
            sharedInterests.length * 3 -
            Math.abs(me.level - partner.level),
        ),
      )
    : 0;

  const matchReasons = partner
    ? [
        sharedAvailability.length > 0
          ? `You both have ${sharedAvailability.join(" and ").toLowerCase()} free.`
          : "Your evening windows overlap across the two time zones.",
        sharedInterests.length > 0
          ? `You both chose ${sharedInterests.join(", ").toLowerCase()}.`
          : "You both asked for a patient, practical conversation partner.",
        partner.side === "native"
          ? `${partner.name} volunteers with level ${me.level <= 3 ? "1–3" : "4–6"} learners.`
          : "You are both learning, so the corrections run in two directions.",
      ]
    : [
        "A match is being prepared for this week.",
        "The score, reasons and availability overlap will appear here.",
        "You can still use the practice deck and the member community.",
      ];

  const savedCorrections = data.corrections
    .filter((correction) => correction.saved)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const latestCorrection = savedCorrections[0];
  const dueCards = data.cards.filter((card) => new Date(card.due).getTime() <= now).slice(0, 3);
  const prompt = data.posts.find((post) => post.id === "p3");
  const ksi = hasKsiAccess(me);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">
            {formatDate(new Date().toISOString(), { weekday: "long", day: "numeric", month: "long" })}
          </p>
          <h1 className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
            Good to see you, {me.name.split(" ")[0]}.
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray">
            One conversation, one correction, and {dueCount} {dueCount === 1 ? "card" : "cards"} waiting
            today. Small is the point.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/chat" className="btn btn-primary px-4 py-2.5">
            Open conversation
            <Icon name="arrowRight" size={13} />
          </Link>
          <Link href="/practice" className="btn btn-secondary px-4 py-2.5">
            {dueCount > 0 ? `Review ${dueCount}` : "Practice"}
          </Link>
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-[1.55fr_0.85fr]">
        <section className="rounded-[1.5rem] border border-line bg-white/70 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="eyebrow">This week’s Ieum Match</p>
              <h2 className="mt-1.5 font-display text-2xl text-ink">
                {partner ? `${me.name.split(" ")[0]} & ${partner.name.split(" ")[0]}` : "Matching this week"}
              </h2>
            </div>
            {partner ? (
              <Badge tone="green">
                <Icon name="check" size={11} /> Match accepted
              </Badge>
            ) : (
              <Badge tone="gold">Preparing</Badge>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Avatar profile={me} size="lg" />
            <div className="min-w-[7rem] flex-1 rounded-2xl border border-line bg-paper px-4 py-3 text-center">
              <p className="font-display text-3xl leading-none text-sejong">{score || "—"}</p>
              <p className="mt-1 text-[0.58rem] font-semibold tracking-[0.16em] text-muted uppercase">
                match score
              </p>
            </div>
            {partner ? (
              <Avatar profile={partner} size="lg" />
            ) : (
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-line text-muted">
                ?
              </span>
            )}
          </div>

          <div className="mt-5 grid gap-2.5">
            {matchReasons.map((reason) => (
              <div key={reason} className="flex items-start gap-2.5 text-[0.82rem] leading-relaxed text-gray">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sejong/50" />
                {reason}
              </div>
            ))}
          </div>

          {partner && (
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
              <span className="text-[0.62rem] font-semibold tracking-[0.12em] text-muted uppercase">
                Overlap
              </span>
              {sharedAvailability.length > 0 ? (
                sharedAvailability.map((slot) => (
                  <Badge key={slot} tone="blue">
                    {slot}
                  </Badge>
                ))
              ) : (
                <Badge tone="gray">Evening across both zones</Badge>
              )}
              <span className="ml-auto text-[0.68rem] text-muted">
                {partner.city} · {partner.timezone.replace("_", " ")}
              </span>
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/chat" className="btn btn-primary px-4 py-2.5">
              <Icon name="chat" size={14} /> Continue the conversation
            </Link>
            <Link href="/call" className="btn btn-secondary px-4 py-2.5">
              <Icon name="video" size={14} /> Video or voice room
            </Link>
            <Link href="/passport" className="btn btn-ghost px-3 py-2.5">
              Match details
            </Link>
          </div>
        </section>

        <div className="space-y-4">
          <section className="rounded-2xl border border-line bg-paper-2/60 p-5">
            <div className="flex items-center justify-between">
              <p className="eyebrow">Your streak</p>
              <Icon name="flame" size={17} className="text-red" />
            </div>
            <p className="mt-3 font-display text-4xl leading-none text-ink">
              {streak}
              <span className="ml-1 text-base text-muted">weeks</span>
            </p>
            <ProgressBar value={Math.min(100, (streak / 12) * 100)} tone="red" className="mt-4" />
            <p className="mt-2 text-[0.72rem] leading-relaxed text-gray">
              A light count of weeks with one real conversation. No punishment for a missed week.
            </p>
          </section>

          <section className="rounded-2xl border border-line bg-white/70 p-5">
            <div className="flex items-center justify-between">
              <p className="eyebrow">KSI access</p>
              <Icon name="lock" size={15} className={ksi ? "text-sejong" : "text-muted"} />
            </div>
            {ksi ? (
              <>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-[#2F6B4F]">
                  <Icon name="check" size={13} /> Active student
                </p>
                <p className="mt-1 text-[0.72rem] leading-relaxed text-gray">
                  {me.ksiInstitute} · {me.ksiCourse}
                </p>
                <p className="mt-1 text-[0.68rem] text-muted">
                  Term {me.termStart} → {me.termEnd}
                </p>
              </>
            ) : (
              <>
                <p className="mt-2 text-sm font-semibold text-ink">Open spaces only</p>
                <p className="mt-1 text-[0.72rem] leading-relaxed text-gray">
                  KSI rooms and the KSI lounge need an active, verified enrolment for the current
                  term.
                </p>
              </>
            )}
            <Link href="/passport" className="mt-3 inline-flex items-center gap-1 text-[0.72rem] font-semibold text-sejong">
              Open the passport <Icon name="arrowRight" size={12} />
            </Link>
          </section>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-2xl border border-line bg-white/70 p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="eyebrow">Next culture session</p>
              <h2 className="mt-1.5 font-display text-xl leading-tight text-ink">
                {nextSession?.title ?? "No session scheduled"}
              </h2>
            </div>
            <Badge tone={nextSession?.ksiOnly ? "blue" : "gray"}>
              {nextSession?.ksiOnly ? "KSI-only" : "Open"}
            </Badge>
          </div>
          {nextSession && times && (
            <>
              <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-ink">
                <Icon name="clock" size={14} className="text-sejong" />
                {relativeDay(nextSession.startsAt)} · {times.kst} KST · {times.cat} CAT
              </p>
              <p className="mt-1.5 text-[0.78rem] leading-relaxed text-gray">
                {nextSession.description}
              </p>
              <div className="mt-3 flex items-center justify-between text-[0.7rem] text-muted">
                <span>
                  {nextSession.attendees.length}/{nextSession.capacity} going · {nextSession.durationMin} min
                </span>
                {!nextAccess && (
                  <span className="inline-flex items-center gap-1 font-semibold text-red">
                    <Icon name="lock" size={11} /> Locked
                  </span>
                )}
              </div>
            </>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/sessions" className="btn btn-secondary px-4 py-2">
              All sessions
            </Link>
            {nextSession && nextAccess && (
              <Link href={`/call?room=${nextSession.room}`} className="btn btn-ghost px-3 py-2">
                <Icon name="video" size={13} /> Open room
              </Link>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-white/70 p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="eyebrow">Question of the week</p>
              <h2 className="mt-1.5 font-display text-xl leading-tight text-ink">
                {prompt ? prompt.body : "이번 주에 가장 기뻤던 일은 뭐였어요?"}
              </h2>
            </div>
            <Icon name="spark" size={17} className="text-sejong" />
          </div>
          <p className="mt-2 font-korean text-[0.82rem] leading-relaxed text-gray">
            {prompt?.translation ?? "What made you happiest this week?"}
          </p>
          <p className="mt-3 text-[0.78rem] leading-relaxed text-gray">
            Answer in the community, then bring it to the conversation. One sentence is enough.
          </p>
          <Link href="/community" className="btn btn-secondary mt-4 px-4 py-2">
            Answer on the board <Icon name="arrowRight" size={12} />
          </Link>
        </section>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <section>
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Latest correction</p>
              <h2 className="mt-1.5 font-display text-2xl text-ink">A sentence that came back</h2>
            </div>
            <Link href="/notebook" className="text-[0.72rem] font-semibold text-sejong">
              Notebook →
            </Link>
          </div>
          <div className="mt-4">
            {latestCorrection ? (
              <CorrectionCard correction={latestCorrection} authorName="Jiwon" compact />
            ) : (
              <div className="rounded-2xl border border-dashed border-line bg-white/50 p-6 text-center">
                <p className="font-display text-xl text-ink">No corrections yet.</p>
                <p className="mt-1 text-sm text-gray">
                  Ask your buddy for one kind correction in the conversation.
                </p>
                <Link href="/chat" className="btn btn-primary mt-4 px-4 py-2">
                  Open conversation
                </Link>
              </div>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-white/70 p-5">
          <div className="flex items-center justify-between">
            <p className="eyebrow">Due today</p>
            <Link href="/practice" className="text-[0.7rem] font-semibold text-sejong">
              Practice →
            </Link>
          </div>
          <p className="mt-2 font-display text-3xl text-ink">
            {dueCount} <span className="text-base text-muted">cards</span>
          </p>
          <div className="mt-4 space-y-2">
            {dueCards.length > 0 ? (
              dueCards.map((card) => (
                <div key={card.id} className="rounded-xl border border-line bg-paper px-3 py-2.5">
                  <p className="font-korean text-sm text-ink">{card.front}</p>
                  <p className="text-[0.7rem] text-muted">{card.back}</p>
                </div>
              ))
            ) : (
              <p className="text-[0.78rem] leading-relaxed text-gray">
                Nothing due. The scheduler will bring something back when it is useful.
              </p>
            )}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Stat value={savedCorrections.length} label="Saved corrections" tone="gold" />
            <Stat value={data.sessions.filter((session) => session.attendees.includes(me.id)).length} label="Sessions joined" tone="jade" />
          </div>
        </section>
      </div>
    </div>
  );
}
