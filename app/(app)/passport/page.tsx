"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Avatar } from "@/components/avatar";
import { Icon } from "@/components/icons";
import { Badge, ProgressBar, RoleBadge, Stat } from "@/components/ui";
import { availabilitySlots, dateIsWithin, formatDate, interestOptions } from "@/lib/format";
import { useStore } from "@/lib/store";

export default function PassportPage() {
  const router = useRouter();
  const {
    me,
    partner,
    profiles,
    preview,
    setPreview,
    switchPersona,
    loadDemo,
    signOut,
    updateProfile,
    hasKsiAccess,
    data,
  } = useStore();
  const [edit, setEdit] = useState<"interests" | "availability" | null>(null);
  const [resetArmed, setResetArmed] = useState(false);

  if (!me) return null;

  const self = me;

  const access = hasKsiAccess(me);
  const termActive = Boolean(
    me.termStart && me.termEnd && dateIsWithin(me.termStart, me.termEnd),
  );
  const conditions = [
    {
      label: "ksi_status is active",
      pass: me.ksiStatus === "active",
      detail: `Current: ${me.ksiStatus}`,
    },
    {
      label: "enrolment is verified",
      pass: me.enrollmentStatus === "verified",
      detail: `Current: ${me.enrollmentStatus}`,
    },
    {
      label: "today is inside the term",
      pass: termActive,
      detail:
        me.termStart && me.termEnd
          ? `${me.termStart} → ${me.termEnd}`
          : "No term recorded",
    },
  ];
  const blocked = profiles.filter((profile) => me.blockedIds.includes(profile.id));
  const reported = profiles.filter((profile) => me.reportedIds.includes(profile.id));
  const savedCorrections = data.corrections.filter((correction) => correction.saved).length;
  const demoActive = me.id === "aline" || me.id === "jiwon";

  function toggleInterest(value: string) {
    updateProfile({
      interests: self.interests.includes(value)
        ? self.interests.filter((item) => item !== value)
        : [...self.interests, value],
    });
  }

  function toggleAvailability(value: string) {
    updateProfile({
      availability: self.availability.includes(value)
        ? self.availability.filter((item) => item !== value)
        : [...self.availability, value],
    });
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Level passport · local demo profile</p>
          <h1 className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
            The person behind the level.
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray">
            Assigned role, placement, KSI status, interests and availability. The demo also exposes
            the access switch and the persona switch so you can see both sides of the product.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/onboarding" className="btn btn-secondary px-4 py-2.5">
            Retake placement
          </Link>
          <button
            type="button"
            onClick={() => {
              signOut();
              router.push("/onboarding");
            }}
            className="btn btn-ghost px-4 py-2.5"
          >
            <Icon name="logout" size={14} /> Sign out
          </button>
        </div>
      </header>

      <section className="rounded-[1.5rem] border border-line bg-white/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-start gap-5">
          <Avatar profile={me} size="xl" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-3xl leading-tight text-ink">{me.name}</h2>
              {me.koreanName && <span className="font-korean text-lg text-muted">{me.koreanName}</span>}
              <RoleBadge role={me.accountRole} />
              <Badge tone={access ? "green" : "gray"}>
                <Icon name={access ? "check" : "lock"} size={11} />
                {access ? "KSI active" : "Open spaces"}
              </Badge>
            </div>
            <p className="mt-1 text-sm text-gray">
              {me.city}, {me.country} · {me.timezone.replace("_", " ")} · joined as a{" "}
              {me.side === "native" ? "Korean buddy" : "learner"}
            </p>
            <p className="mt-2 max-w-2xl text-[0.82rem] leading-relaxed text-gray">{me.bio}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[0.7rem] text-muted">
              <span>Role assigned by {me.roleAssignedBy ?? "the team"}</span>
              {me.roleAssignedAt && <span>Assigned {formatDate(me.roleAssignedAt, { day: "numeric", month: "short" })}</span>}
              <span>{me.verified ? "Verified profile" : "Verification pending"}</span>
            </div>
          </div>
          <div className="grid w-full grid-cols-3 gap-2 sm:w-auto">
            <Stat value={me.level} label="Level" tone="blue" />
            <Stat value={me.ksiBook} label="KSI book" tone="gold" />
            <Stat value={me.age} label="Age" tone="jade" />
          </div>
        </div>

        <div className="mt-5 grid gap-3 border-t border-line pt-4 sm:grid-cols-3">
          <div>
            <p className="text-[0.6rem] font-semibold tracking-[0.12em] text-muted uppercase">TOPIK estimate</p>
            <p className="mt-1 text-[0.82rem] font-medium text-ink">{me.topik}</p>
          </div>
          <div>
            <p className="text-[0.6rem] font-semibold tracking-[0.12em] text-muted uppercase">Guardian consent</p>
            <p className="mt-1 text-[0.82rem] font-medium text-ink">
              {me.age < 18 ? (me.guardianConsent ? "Recorded (demo flag)" : "Required for under 18") : "Not required (18+)"}
            </p>
          </div>
          <div>
            <p className="text-[0.6rem] font-semibold tracking-[0.12em] text-muted uppercase">This week&apos;s buddy</p>
            <p className="mt-1 text-[0.82rem] font-medium text-ink">{partner?.name ?? "Matching"}</p>
          </div>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5">
          <section className="rounded-[1.4rem] border border-line bg-white/70 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="eyebrow">KSI access</p>
                <h2 className="mt-1.5 font-display text-2xl text-ink">
                  {access ? "The KSI door is open." : "The KSI door is closed."}
                </h2>
              </div>
              <Icon name={access ? "check" : "lock"} size={20} className={access ? "text-[#2F6B4F]" : "text-muted"} />
            </div>
            <p className="mt-2 text-[0.8rem] leading-relaxed text-gray">
              KSI-only rooms and the KSI lounge need all three conditions. A finished term loses
              access; being a past student is not enough.
            </p>

            <div className="mt-4 space-y-2.5">
              {conditions.map((condition) => (
                <div
                  key={condition.label}
                  className={`flex items-start gap-3 rounded-xl border px-3.5 py-3 ${
                    condition.pass
                      ? "border-[#CFE0D5] bg-[#F4F9F5]"
                      : "border-[#E8C9D1] bg-red-tint/60"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                      condition.pass ? "bg-[#2F6B4F] text-white" : "bg-red text-white"
                    }`}
                  >
                    <Icon name={condition.pass ? "check" : "x"} size={11} />
                  </span>
                  <div>
                    <p className="text-[0.8rem] font-medium text-ink">{condition.label}</p>
                    <p className="text-[0.68rem] text-muted">{condition.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-3 rounded-xl bg-paper-2/50 p-4 sm:grid-cols-2">
              <div>
                <p className="text-[0.6rem] font-semibold tracking-[0.1em] text-muted uppercase">Institute</p>
                <p className="mt-1 text-[0.8rem] text-ink">{me.ksiInstitute ?? "—"}</p>
              </div>
              <div>
                <p className="text-[0.6rem] font-semibold tracking-[0.1em] text-muted uppercase">Course</p>
                <p className="mt-1 text-[0.8rem] text-ink">{me.ksiCourse ?? "—"}</p>
              </div>
              <div>
                <p className="text-[0.6rem] font-semibold tracking-[0.1em] text-muted uppercase">Term</p>
                <p className="mt-1 text-[0.8rem] text-ink">
                  {me.termStart && me.termEnd ? `${me.termStart} → ${me.termEnd}` : "—"}
                </p>
              </div>
              <div>
                <p className="text-[0.6rem] font-semibold tracking-[0.1em] text-muted uppercase">Enrolment</p>
                <p className="mt-1 text-[0.8rem] capitalize text-ink">{me.enrollmentStatus}</p>
              </div>
            </div>
          </section>

          <section className="rounded-[1.4rem] border border-line bg-white/70 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow">Interests</p>
                <h2 className="mt-1.5 font-display text-2xl text-ink">What the match can use.</h2>
              </div>
              <button
                type="button"
                onClick={() => setEdit(edit === "interests" ? null : "interests")}
                className="btn btn-secondary px-3 py-2"
              >
                <Icon name="edit" size={13} /> {edit === "interests" ? "Done" : "Edit"}
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {interestOptions.map((interest) => {
                const selected = me.interests.includes(interest);
                if (!selected && edit !== "interests") return null;
                if (edit === "interests") {
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      className={`rounded-full border px-3 py-1.5 text-[0.72rem] font-medium ${
                        selected
                          ? "border-sejong bg-sejong text-white"
                          : "border-line bg-paper text-gray"
                      }`}
                    >
                      {interest}
                    </button>
                  );
                }
                return (
                  <Badge key={interest} tone="blue">
                    {interest}
                  </Badge>
                );
              })}
              {me.interests.length === 0 && edit !== "interests" && (
                <p className="text-[0.78rem] text-muted">No interests yet.</p>
              )}
            </div>
            {edit === "interests" && (
              <p className="mt-2 text-[0.68rem] text-muted">
                Changes are saved to this browser immediately.
              </p>
            )}
          </section>

          <section className="rounded-[1.4rem] border border-line bg-white/70 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow">Availability</p>
                <h2 className="mt-1.5 font-display text-2xl text-ink">When you can protect an hour.</h2>
              </div>
              <button
                type="button"
                onClick={() => setEdit(edit === "availability" ? null : "availability")}
                className="btn btn-secondary px-3 py-2"
              >
                <Icon name="edit" size={13} /> {edit === "availability" ? "Done" : "Edit"}
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {(edit === "availability" ? availabilitySlots : me.availability).map((slot) => {
                if (edit === "availability") {
                  const selected = me.availability.includes(slot);
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => toggleAvailability(slot)}
                      className={`rounded-full border px-3 py-1.5 text-[0.72rem] font-medium ${
                        selected
                          ? "border-sejong bg-sejong text-white"
                          : "border-line bg-paper text-gray"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                }
                return (
                  <Badge key={slot} tone="gray">
                    {slot}
                  </Badge>
                );
              })}
              {me.availability.length === 0 && edit !== "availability" && (
                <p className="text-[0.78rem] text-muted">No windows selected.</p>
              )}
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[0.68rem] text-muted">
              <Icon name="globe" size={12} className="text-sejong" /> Kigali UTC+2 · Seoul UTC+9 ·
              overlap is checked before the match is offered.
            </p>
          </section>

          <section className="rounded-[1.4rem] border border-line bg-white/70 p-5 sm:p-6">
            <p className="eyebrow">Safety record</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-paper p-4">
                <p className="text-[0.62rem] font-semibold tracking-[0.1em] text-muted uppercase">Blocked</p>
                {blocked.length === 0 ? (
                  <p className="mt-1 text-[0.8rem] text-gray">Nobody blocked.</p>
                ) : (
                  <div className="mt-2 space-y-1.5">
                    {blocked.map((profile) => (
                      <p key={profile.id} className="flex items-center gap-2 text-[0.8rem] text-ink">
                        <Avatar profile={profile} size="xs" /> {profile.name}
                      </p>
                    ))}
                  </div>
                )}
              </div>
              <div className="rounded-xl border border-line bg-paper p-4">
                <p className="text-[0.62rem] font-semibold tracking-[0.1em] text-muted uppercase">Reports filed</p>
                {reported.length === 0 ? (
                  <p className="mt-1 text-[0.8rem] text-gray">No reports.</p>
                ) : (
                  <div className="mt-2 space-y-1.5">
                    {reported.map((profile) => (
                      <p key={profile.id} className="text-[0.8rem] text-ink">
                        {profile.name} · {data.reports.find((report) => report.targetId === profile.id)?.reason}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link href="/safety" className="btn btn-secondary px-4 py-2">
                Read the rules
              </Link>
              <Link href="/chat" className="btn btn-ghost px-3 py-2">
                Back to conversation
              </Link>
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <section className="rounded-[1.4rem] border border-sejong/20 bg-sejong-tint/60 p-5">
            <div className="flex items-center justify-between">
              <p className="eyebrow text-sejong">Demo controls</p>
              <Badge tone="blue">No backend</Badge>
            </div>
            <p className="mt-2 text-[0.76rem] leading-relaxed text-gray">
              Switch the persona to see the buddy tools, then switch back. The access preview locks
              KSI rooms and the KSI lounge without changing the profile.
            </p>

            <div className="mt-4">
              <p className="text-[0.6rem] font-semibold tracking-[0.12em] text-muted uppercase">Persona</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {["aline", "jiwon"].map((id) => {
                  const profile = profiles.find((candidate) => candidate.id === id);
                  if (!profile) return null;
                  const active = me.id === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => switchPersona(id)}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left ${
                        active
                          ? "border-sejong bg-white"
                          : "border-line bg-white/60 hover:border-sejong/30"
                      }`}
                    >
                      <Avatar profile={profile} size="xs" />
                      <span className="min-w-0">
                        <span className="block truncate text-[0.76rem] font-semibold text-ink">
                          {profile.name.split(" ")[0]}
                        </span>
                        <span className="block text-[0.6rem] text-muted">
                          {id === "aline" ? "KSI learner" : "Buddy"}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4">
              <p className="text-[0.6rem] font-semibold tracking-[0.12em] text-muted uppercase">Access preview</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {[
                  { value: "role" as const, label: "Role-based" },
                  { value: "open" as const, label: "Open only" },
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setPreview(item.value)}
                    className={`rounded-xl border px-3 py-2 text-[0.74rem] font-semibold ${
                      preview === item.value
                        ? "border-sejong bg-white text-sejong"
                        : "border-line bg-white/60 text-gray"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[0.68rem] leading-relaxed text-gray">
                {preview === "open"
                  ? "KSI rooms and the lounge are locked for every profile in this preview."
                  : "Access follows the profile's KSI status, enrolment and term."}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => loadDemo()} className="btn btn-primary px-4 py-2">
                <Icon name="reset" size={13} /> Reset demo data
              </button>
              {demoActive && (
                <span className="inline-flex items-center rounded-full bg-white px-3 py-2 text-[0.65rem] font-medium text-sejong">
                  Demo profile
                </span>
              )}
            </div>
            {resetArmed && (
              <div className="mt-2 rounded-xl border border-red/20 bg-red-tint/60 p-3">
                <p className="text-[0.72rem] text-red">Reset messages, corrections and practice cards?</p>
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      loadDemo();
                      setResetArmed(false);
                    }}
                    className="btn btn-red px-3 py-1.5"
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setResetArmed(false)}
                    className="btn btn-secondary px-3 py-1.5"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </section>

          <section className="rounded-[1.4rem] border border-line bg-white/70 p-5">
            <p className="eyebrow">The access rule</p>
            <ul className="mt-3 space-y-2.5 text-[0.76rem] leading-relaxed text-gray">
              <li>
                <span className="font-semibold text-ink">Approved learner</span> — member
                community, weekly match, practice, open sessions.
              </li>
              <li>
                <span className="font-semibold text-ink">Verified buddy</span> — learner matches,
                corrections, open sessions. Approved before correcting.
              </li>
              <li>
                <span className="font-semibold text-ink">KSI</span> — separate from the account role:
                active status + verified enrolment + current term.
              </li>
            </ul>
            <div className="mt-3 rounded-xl bg-paper px-3 py-2.5 text-[0.7rem] leading-relaxed text-muted">
              Aline is seeded as a verified current student. Eric is pending. Jiwon is a buddy and
              therefore sees the KSI lock. This is the whole point of the demo.
            </div>
          </section>

          <section className="rounded-[1.4rem] border border-line bg-paper-2/50 p-5">
            <p className="eyebrow">Progress</p>
            <div className="mt-3 space-y-3">
              <div>
                <div className="flex items-center justify-between text-[0.7rem] text-gray">
                  <span>Corrections saved</span>
                  <span>{savedCorrections}</span>
                </div>
                <ProgressBar value={Math.min(100, savedCorrections * 12)} tone="green" className="mt-1" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[0.7rem] text-gray">
                  <span>Cards in the deck</span>
                  <span>{data.cards.length}</span>
                </div>
                <ProgressBar value={Math.min(100, data.cards.length * 8)} tone="blue" className="mt-1" />
              </div>
            </div>
            <p className="mt-3 text-[0.68rem] leading-relaxed text-muted">
              A light view, not a score. The practice page has the real scheduler.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
