"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Avatar } from "@/components/avatar";
import { Icon } from "@/components/icons";
import { Badge, ProgressBar } from "@/components/ui";
import { formatDate, isPast, kstAndCat, relativeDay } from "@/lib/format";
import { useStore } from "@/lib/store";

type Filter = "all" | "open" | "ksi" | "past";

export default function SessionsPage() {
  const { data, me, profiles, rsvp, canAccessSession } = useStore();
  const [filter, setFilter] = useState<Filter>("all");

  const sessions = useMemo(() => {
    const sorted = [...data.sessions].sort(
      (a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime(),
    );
    if (filter === "past") return sorted.filter((session) => isPast(session.startsAt));
    const upcoming = sorted.filter((session) => !isPast(session.startsAt));
    if (filter === "open") return upcoming.filter((session) => !session.ksiOnly);
    if (filter === "ksi") return upcoming.filter((session) => session.ksiOnly);
    return upcoming;
  }, [data.sessions, filter]);

  if (!me) return null;

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Culture sessions · CAT / KST</p>
          <h1 className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
            A room with a time on it.
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray">
            Seeded sessions with real Jitsi links, capacity and RSVP. KSI-only rooms lock unless the
            student has a verified, currently active course.
          </p>
        </div>
        <Badge tone="gray">{data.sessions.length} in the calendar</Badge>
      </header>

      <div className="flex flex-wrap gap-2">
        {[
          { value: "all" as const, label: "Upcoming" },
          { value: "open" as const, label: "Open" },
          { value: "ksi" as const, label: "KSI-only" },
          { value: "past" as const, label: "Past" },
        ].map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setFilter(item.value)}
            className={`rounded-full border px-4 py-2 text-[0.78rem] font-semibold transition ${
              filter === item.value
                ? "border-sejong bg-sejong text-white"
                : "border-line bg-white text-gray hover:border-sejong/30"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {sessions.length === 0 && (
          <div className="rounded-2xl border border-dashed border-line bg-white/50 px-6 py-12 text-center">
            <p className="font-display text-2xl text-ink">Nothing in this view.</p>
            <p className="mt-1 text-sm text-gray">Try another filter or check the past sessions.</p>
          </div>
        )}
        {sessions.map((session) => {
          const host = profiles.find((profile) => profile.id === session.hostId);
          const access = canAccessSession(session);
          const going = session.attendees.includes(me.id);
          const past = isPast(session.startsAt);
          const full = !going && session.attendees.length >= session.capacity;
          const times = kstAndCat(session.startsAt);
          const percent = Math.round((session.attendees.length / session.capacity) * 100);

          return (
            <article
              key={session.id}
              className={`rounded-[1.4rem] border bg-white/70 p-5 sm:p-6 ${
                session.ksiOnly && !access ? "border-line/80 bg-paper-2/30" : "border-line"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border border-line bg-paper">
                    <span className="text-[0.55rem] font-semibold tracking-[0.1em] text-muted uppercase">
                      {formatDate(session.startsAt, { month: "short" })}
                    </span>
                    <span className="font-display text-lg leading-none text-ink">
                      {formatDate(session.startsAt, { day: "numeric" })}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-xl leading-tight text-ink sm:text-2xl">
                        {session.title}
                      </h2>
                      <Badge tone={session.ksiOnly ? "blue" : "gray"}>
                        {session.ksiOnly ? "KSI-only" : "Open"}
                      </Badge>
                      {past && <Badge tone="outline">Past</Badge>}
                      {going && !past && <Badge tone="green">Going</Badge>}
                    </div>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.72rem] text-gray">
                      <span className="inline-flex items-center gap-1">
                        <Icon name="clock" size={12} /> {relativeDay(session.startsAt)} · {times.kst} KST
                      </span>
                      <span className="text-muted">/</span>
                      <span>{times.cat} CAT</span>
                      <span className="text-muted">·</span>
                      <span>{session.durationMin} min</span>
                      <span className="text-muted">·</span>
                      <span>{session.level}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {host && (
                    <span className="flex items-center gap-2 rounded-full border border-line bg-paper px-2.5 py-1.5">
                      <Avatar profile={host} size="xs" />
                      <span className="text-[0.68rem] font-medium text-gray">{host.name}</span>
                    </span>
                  )}
                </div>
              </div>

              <p className="mt-3 max-w-3xl text-[0.82rem] leading-relaxed text-gray">
                {session.description}
              </p>

              {session.summary && (
                <div className="mt-3 rounded-xl border border-[#CFE0D5] bg-[#F4F9F5] px-4 py-3">
                  <p className="text-[0.62rem] font-semibold tracking-[0.12em] text-[#2F6B4F] uppercase">
                    What we talked about
                  </p>
                  <p className="mt-1 text-[0.8rem] leading-relaxed text-[#4C6B58]">{session.summary}</p>
                </div>
              )}

              {session.ksiOnly && !access && (
                <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-sejong/20 bg-sejong-tint/50 px-4 py-3">
                  <Icon name="lock" size={15} className="text-sejong" />
                  <p className="flex-1 text-[0.76rem] leading-relaxed text-gray">
                    <span className="font-semibold text-ink">KSI-only room.</span> Unlocks with an
                    active ksi_status, a verified enrolment, and a current term.{" "}
                    {me.enrollmentStatus === "pending"
                      ? "Your enrolment is still pending."
                      : "This demo profile has no verified enrolment."}
                  </p>
                  <Link href="/passport" className="text-[0.7rem] font-semibold text-sejong">
                    Passport →
                  </Link>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="min-w-[10rem] flex-1">
                  <div className="flex items-center justify-between text-[0.66rem] text-muted">
                    <span>
                      {session.attendees.length}/{session.capacity} going
                    </span>
                    <span>{percent}% full</span>
                  </div>
                  <ProgressBar
                    value={percent}
                    tone={percent >= 100 ? "red" : session.ksiOnly ? "blue" : "green"}
                    className="mt-1.5"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {!past && access && (
                    <button
                      type="button"
                      onClick={() => rsvp(session.id)}
                      disabled={full}
                      className={`btn px-4 py-2 ${
                        going ? "btn-secondary" : full ? "btn-secondary" : "btn-primary"
                      }`}
                    >
                      {going ? "Leave session" : full ? "Full" : "RSVP"}
                    </button>
                  )}
                  {!past && access && (
                    <Link href={`/call?room=${session.room}`} className="btn btn-ghost px-3 py-2">
                      <Icon name="video" size={13} /> Room
                    </Link>
                  )}
                  {past && access && (
                    <Link href={`/call?room=${session.room}`} className="btn btn-secondary px-4 py-2">
                      Room replay
                    </Link>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="rounded-2xl border border-line bg-paper-2/50 px-5 py-4 text-[0.72rem] leading-relaxed text-gray">
        <span className="font-semibold text-ink">Rooms are private-by-link</span>, not
        end-to-end-encrypted group calls. For a real cohort, point{" "}
        <code className="rounded bg-white px-1 py-0.5 text-[0.68rem] text-sejong">NEXT_PUBLIC_JITSI_DOMAIN</code>{" "}
        at a Jitsi deployment you control and keep the same UI. Times convert from KST (UTC+9) to
        CAT (UTC+2) in the browser.
      </div>
    </div>
  );
}
