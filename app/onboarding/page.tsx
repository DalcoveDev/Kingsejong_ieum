"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge, ProgressBar } from "@/components/ui";
import { placementQuestions } from "@/lib/data";
import { availabilitySlots, interestOptions, initialsOf } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { Profile } from "@/lib/types";

const steps = ["You", "Placement", "Interests", "Availability", "Review"];

function estimate(level: number) {
  if (level <= 2) return "TOPIK I · Level 1–2 (est.)";
  if (level <= 4) return "TOPIK II · Level 3–4 (est.)";
  return "TOPIK II · Level 5–6 (est.)";
}

export default function OnboardingPage() {
  const router = useRouter();
  const { me, hydrated, completeOnboarding } = useStore();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [koreanName, setKoreanName] = useState("");
  const [country, setCountry] = useState("Rwanda");
  const [city, setCity] = useState("Kigali");
  const [age, setAge] = useState("");
  const [role, setRole] = useState<"learner" | "buddy">("learner");
  const [guardian, setGuardian] = useState(false);
  const [answers, setAnswers] = useState<number[]>(() => Array(placementQuestions.length).fill(-1));
  const [interests, setInterests] = useState<string[]>(["Cooking", "History"]);
  const [availability, setAvailability] = useState<string[]>(["Weekday evenings"]);
  const [bio, setBio] = useState("");

  // If a passport already exists, prefill so “Retake placement” edits that
  // profile instead of silently creating a separate one.
  const prefilled = useRef(false);
  useEffect(() => {
    if (!hydrated || !me || prefilled.current) return;
    prefilled.current = true;
    setName(me.name);
    setKoreanName(me.koreanName ?? "");
    setCountry(me.country);
    setCity(me.city);
    setAge(String(me.age));
    setRole(me.side === "native" ? "buddy" : "learner");
    setGuardian(me.guardianConsent);
    setInterests(me.interests);
    setAvailability(me.availability);
    setBio(me.bio);
  }, [hydrated, me]);

  const ageNumber = Number(age);
  const tooYoung = age !== "" && ageNumber < 15;
  const needsGuardian = age !== "" && ageNumber >= 15 && ageNumber < 18;
  const correct = answers.filter((answer, index) => answer === placementQuestions[index].answer).length;
  const placementDone = answers.every((answer) => answer >= 0);
  const level = Math.min(6, Math.max(1, correct + 1));
  const ksiBook = Math.min(8, Math.max(1, level));
  const canContinue =
    step === 0
      ? name.trim().length > 1 && age !== "" && !tooYoung && (!needsGuardian || guardian)
      : step === 1
        ? placementDone
        : step === 2
          ? interests.length > 0
          : step === 3
            ? availability.length > 0
            : true;

  const summary = useMemo(
    () => [
      ["Name", name || "—"],
      ["Where", `${city || "—"}, ${country || "—"}`],
      ["Role", role === "learner" ? "KSI learner" : "Korean buddy"],
      ["Age", age ? `${age}${needsGuardian ? " · guardian consent" : ""}` : "—"],
      ["Placement", `Level ${level} · Sejong Korean ${ksiBook}`],
      ["Interests", interests.join(", ") || "—"],
      ["Availability", availability.join(", ") || "—"],
    ],
    [age, availability, city, country, interests, ksiBook, level, name, needsGuardian, role],
  );

  function toggle(list: string[], setList: (value: string[]) => void, value: string) {
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  function finish() {
    const displayName = name.trim();
    const existing = me;
    const keepKsi = Boolean(existing && role === "learner" && existing.side === "learner");
    const profile: Profile = {
      id: existing?.id ?? "me",
      name: displayName,
      koreanName: koreanName.trim() || undefined,
      initials: initialsOf(displayName) || "ME",
      country: country.trim() || "Rwanda",
      city: city.trim() || "Kigali",
      timezone:
        country.trim().toLowerCase() === "south korea" ? "Asia/Seoul" : "Africa/Kigali",
      side: role === "learner" ? "learner" : "native",
      accountRole: role === "learner" ? "learner" : "buddy",
      roleAssignedBy: existing?.roleAssignedBy ?? "Self-created demo profile",
      roleAssignedAt: existing?.roleAssignedAt ?? new Date().toISOString(),
      level,
      ksiBook,
      topik: estimate(level),
      bio:
        bio.trim() ||
        (role === "learner"
          ? "Learning Korean at a King Sejong Institute. Looking for one honest conversation a week."
          : "Native Korean speaker volunteering for weekly conversation practice."),
      interests,
      availability,
      age: ageNumber,
      guardianConsent: needsGuardian ? guardian : false,
      verified: existing?.verified ?? true,
      ksiStatus: keepKsi && existing ? existing.ksiStatus : "none",
      ksiInstitute: keepKsi && existing ? existing.ksiInstitute : undefined,
      ksiCourse: keepKsi && existing ? existing.ksiCourse : undefined,
      termStart: keepKsi && existing ? existing.termStart : undefined,
      termEnd: keepKsi && existing ? existing.termEnd : undefined,
      enrollmentStatus: keepKsi && existing ? existing.enrollmentStatus : "none",
      avatarTone: role === "learner" ? "blue" : "red",
      blockedIds: existing?.blockedIds ?? [],
      reportedIds: existing?.reportedIds ?? [],
    };
    completeOnboarding(profile);
    router.push("/home");
  }

  return (
    <div>
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        {hydrated && me && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white/60 px-4 py-3">
            <p className="text-sm text-gray">
              You already have a passport as <span className="font-semibold text-ink">{me.name}</span>.
            </p>
            <div className="flex gap-2">
              <Link href="/home" className="btn btn-primary px-4 py-2">
                Continue
              </Link>
              <Link href="/passport" className="btn btn-secondary px-4 py-2">
                Open passport
              </Link>
            </div>
          </div>
        )}

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <aside className="lg:sticky lg:top-24">
            <p className="eyebrow">The two ways in · 01</p>
            <h1 className="mt-4 font-display text-4xl leading-[1.02] text-ink sm:text-5xl">
              Build your
              <br />
              <span className="text-sejong">level passport.</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-gray">
              Five minutes, five placement questions, and one honest picture of where you are.
              For current King Sejong Institute learners and approved buddies. The demo stores this
              passport in your browser — no account and no email.
            </p>

            <div className="mt-8 space-y-2.5">
              {steps.map((label, index) => {
                const active = index === step;
                const done = index < step;
                return (
                  <div
                    key={label}
                    className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 ${
                      active
                        ? "border-sejong/30 bg-sejong-tint"
                        : done
                          ? "border-[#CFE0D5] bg-[#F4F9F5]"
                          : "border-line bg-white/50"
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.6rem] font-semibold ${
                        done
                          ? "bg-[#2F6B4F] text-white"
                          : active
                            ? "bg-sejong text-white"
                            : "bg-paper-2 text-muted"
                      }`}
                    >
                      {done ? <Icon name="check" size={11} /> : index + 1}
                    </span>
                    <span
                      className={`text-[0.8rem] font-medium ${
                        active ? "text-sejong" : done ? "text-[#2F6B4F]" : "text-gray"
                      }`}
                    >
                      {label}
                    </span>
                    {active && <span className="ml-auto text-[0.6rem] text-sejong/60">Now</span>}
                  </div>
                );
              })}
            </div>

            <div className="mt-7 rounded-2xl border border-line bg-paper-2/50 p-4">
              <p className="flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.1em] text-muted uppercase">
                <Icon name="shield" size={13} className="text-sejong" /> Age and consent
              </p>
              <p className="mt-2 text-[0.76rem] leading-relaxed text-gray">
                15+ only. Under 18 requires guardian confirmation. In this demo it is a local
                consent flag, not a live verification.
              </p>
            </div>

            <p className="mt-5 text-[0.72rem] leading-relaxed text-muted">
              Prefer to skip the form?{" "}
              <Link href="/demo" className="font-semibold text-sejong underline">
                Open the demo as Aline
              </Link>
              .
            </p>
          </aside>

          <section className="rounded-[1.6rem] border border-line bg-white/70 p-5 shadow-[0_25px_60px_-50px_rgba(27,31,36,0.5)] sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-muted uppercase">
                Step {step + 1} of {steps.length} · {steps[step]}
              </p>
              <span className="text-[0.65rem] font-medium text-muted">
                {Math.round(((step + 1) / steps.length) * 100)}%
              </span>
            </div>
            <ProgressBar value={((step + 1) / steps.length) * 100} className="mt-3" />

            <div className="mt-7">
              {step === 0 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl text-ink">First, the person.</h2>
                    <p className="mt-1.5 text-sm text-gray">
                      This is what your buddy sees before the first conversation.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-[0.7rem] font-semibold tracking-[0.08em] text-gray uppercase">
                        Name
                      </span>
                      <input
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Aline Uwase"
                        className="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-sejong/50"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[0.7rem] font-semibold tracking-[0.08em] text-gray uppercase">
                        Korean name <span className="font-normal normal-case">(optional)</span>
                      </span>
                      <input
                        value={koreanName}
                        onChange={(event) => setKoreanName(event.target.value)}
                        placeholder="알린"
                        className="hangul mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-sejong/50"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[0.7rem] font-semibold tracking-[0.08em] text-gray uppercase">
                        Country
                      </span>
                      <input
                        value={country}
                        onChange={(event) => setCountry(event.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink outline-none focus:border-sejong/50"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[0.7rem] font-semibold tracking-[0.08em] text-gray uppercase">
                        City
                      </span>
                      <input
                        value={city}
                        onChange={(event) => setCity(event.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink outline-none focus:border-sejong/50"
                      />
                    </label>
                  </div>

                  <div>
                    <span className="text-[0.7rem] font-semibold tracking-[0.08em] text-gray uppercase">
                      I am here as
                    </span>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      {[
                        {
                          value: "learner" as const,
                          title: "A King Sejong learner",
                          body: "I already study Korean at a King Sejong Institute.",
                        },
                        {
                          value: "buddy" as const,
                          title: "A Korean buddy",
                          body: "I am a native speaker approved to volunteer.",
                        },
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setRole(option.value)}
                          aria-pressed={role === option.value}
                          className={`rounded-xl border p-4 text-left transition ${
                            role === option.value
                              ? "border-sejong bg-sejong-tint/70"
                              : "border-line bg-paper hover:border-sejong/30"
                          }`}
                        >
                          <span className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-ink">{option.title}</span>
                            <span
                              className={`h-3.5 w-3.5 rounded-full border ${
                                role === option.value
                                  ? "border-sejong bg-sejong"
                                  : "border-line bg-white"
                              }`}
                            />
                          </span>
                          <span className="mt-1 block text-[0.74rem] leading-relaxed text-gray">
                            {option.body}
                          </span>
                        </button>
                      ))}
                    </div>
                    {role === "buddy" && (
                      <p className="mt-2 flex items-start gap-1.5 text-[0.72rem] leading-relaxed text-[#7A5A12]">
                        <Icon name="alert" size={13} className="mt-0.5 shrink-0" />
                        Buddy accounts are approved and verified by the team before they can
                        correct learners. This demo lets you preview the buddy side.
                      </p>
                    )}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-[0.7rem] font-semibold tracking-[0.08em] text-gray uppercase">
                        Age
                      </span>
                      <input
                        value={age}
                        onChange={(event) => setAge(event.target.value.replace(/[^0-9]/g, ""))}
                        inputMode="numeric"
                        placeholder="24"
                        className="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink outline-none focus:border-sejong/50"
                      />
                      {tooYoung && (
                        <span className="mt-1.5 block text-[0.72rem] font-medium text-red">
                          Sejong Ieum is for approved members aged 15 and over.
                        </span>
                      )}
                    </label>
                    <label className="block">
                      <span className="text-[0.7rem] font-semibold tracking-[0.08em] text-gray uppercase">
                        A sentence about you
                      </span>
                      <input
                        value={bio}
                        onChange={(event) => setBio(event.target.value)}
                        placeholder="Why are you learning Korean?"
                        className="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-sejong/50"
                      />
                    </label>
                  </div>

                  {needsGuardian && (
                    <label className="flex items-start gap-3 rounded-xl border border-[#E9D7AE] bg-[#FBF1DC]/60 p-4">
                      <input
                        type="checkbox"
                        checked={guardian}
                        onChange={(event) => setGuardian(event.target.checked)}
                        className="mt-0.5 h-4 w-4 accent-sejong"
                      />
                      <span className="text-[0.78rem] leading-relaxed text-gray">
                        <span className="font-semibold text-ink">Guardian confirmation.</span> I
                        confirm that a parent or guardian knows I am using a language-exchange
                        practice space and agrees to the safety rules. This is a demo consent flag
                        stored locally.
                      </span>
                    </label>
                  )}
                </div>
              )}

              {step === 1 && (
                <div>
                  <h2 className="font-display text-2xl text-ink">Five questions. No timer.</h2>
                  <p className="mt-1.5 text-sm text-gray">
                    One point each. The result sets your starting level and Sejong Korean book —
                    you can adjust it later in the passport.
                  </p>
                  <div className="mt-6 space-y-5">
                    {placementQuestions.map((question, questionIndex) => (
                      <fieldset key={question.prompt} className="rounded-2xl border border-line bg-paper p-4">
                        <legend className="px-1 text-[0.65rem] font-semibold tracking-[0.12em] text-muted uppercase">
                          Question {questionIndex + 1}
                        </legend>
                        <p className="mt-1 text-[0.9rem] font-medium text-ink">{question.prompt}</p>
                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          {question.options.map((option, optionIndex) => {
                            const selected = answers[questionIndex] === optionIndex;
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() =>
                                  setAnswers((current) =>
                                    current.map((value, index) =>
                                      index === questionIndex ? optionIndex : value,
                                    ),
                                  )
                                }
                                aria-pressed={selected}
                                className={`rounded-xl border px-3 py-2.5 text-left text-[0.78rem] transition ${
                                  selected
                                    ? "border-sejong bg-sejong-tint font-medium text-sejong"
                                    : "border-line bg-white text-gray hover:border-sejong/30"
                                }`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>
                    ))}
                  </div>
                  {placementDone && (
                    <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#CFE0D5] bg-[#F4F9F5] px-4 py-3">
                      <Icon name="check" size={16} className="text-[#2F6B4F]" />
                      <p className="text-sm text-[#2F6B4F]">
                        Placement ready: <span className="font-semibold">Level {level}</span> ·
                        Sejong Korean {ksiBook}. You can change this in the passport.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="font-display text-2xl text-ink">What do you actually like?</h2>
                  <p className="mt-1.5 text-sm text-gray">
                    Pick at least one. Shared interests are part of the match score, but they are
                    never the whole reason.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {interestOptions.map((interest) => {
                      const selected = interests.includes(interest);
                      return (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => toggle(interests, setInterests, interest)}
                          aria-pressed={selected}
                          className={`rounded-full border px-3.5 py-2 text-[0.78rem] font-medium transition ${
                            selected
                              ? "border-sejong bg-sejong text-white"
                              : "border-line bg-paper text-gray hover:border-sejong/30"
                          }`}
                        >
                          {interest}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-4 text-[0.72rem] text-muted">
                    {interests.length} selected. Nothing here is scored publicly.
                  </p>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 className="font-display text-2xl text-ink">When can you actually show up?</h2>
                  <p className="mt-1.5 text-sm text-gray">
                    Pick the windows you can protect. The match looks for an overlap before it
                    looks at anything else.
                  </p>
                  <div className="mt-6 grid gap-2 sm:grid-cols-2">
                    {availabilitySlots.map((slot) => {
                      const selected = availability.includes(slot);
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => toggle(availability, setAvailability, slot)}
                          aria-pressed={selected}
                          className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-left text-[0.8rem] transition ${
                            selected
                              ? "border-sejong bg-sejong-tint font-medium text-sejong"
                              : "border-line bg-paper text-gray hover:border-sejong/30"
                          }`}
                        >
                          {slot}
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                              selected ? "border-sejong bg-sejong text-white" : "border-line"
                            }`}
                          >
                            {selected && <Icon name="check" size={10} />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-5 rounded-xl border border-line bg-paper-2/50 p-4">
                    <p className="flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.1em] text-muted uppercase">
                      <Icon name="globe" size={13} className="text-sejong" /> Time zones
                    </p>
                    <p className="mt-2 text-[0.78rem] leading-relaxed text-gray">
                      Times are shown in CAT and KST. Kigali is UTC+2; Seoul is UTC+9. A Saturday
                      morning in Kigali is Saturday afternoon in Seoul.
                    </p>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <h2 className="font-display text-2xl text-ink">One last look.</h2>
                  <p className="mt-1.5 text-sm text-gray">
                    This passport stays in this browser. You can reset it from the passport page.
                  </p>

                  <div className="mt-6 rounded-2xl border border-line bg-paper p-5">
                    <div className="flex items-center gap-4">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-sejong/30 bg-sejong-tint font-semibold text-sejong">
                        {initialsOf(name || "ME") || "ME"}
                      </span>
                      <div>
                        <p className="font-display text-2xl text-ink">{name || "Your name"}</p>
                        <p className="text-[0.75rem] text-muted">
                          {city || "City"}, {country || "Country"} ·{" "}
                          {role === "learner" ? "Learner" : "Korean buddy"}
                        </p>
                      </div>
                      <Badge tone={role === "learner" ? "blue" : "red"} className="ml-auto">
                        Level {level}
                      </Badge>
                    </div>

                    <dl className="mt-5 grid gap-4 border-t border-line pt-4 sm:grid-cols-2">
                      {summary.map(([label, value]) => (
                        <div key={label}>
                          <dt className="text-[0.6rem] font-semibold tracking-[0.12em] text-muted uppercase">
                            {label}
                          </dt>
                          <dd className="mt-1 text-[0.82rem] leading-relaxed text-ink">{value}</dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-4 rounded-xl bg-sejong-tint/60 px-4 py-3">
                      <p className="text-[0.75rem] leading-relaxed text-sejong">
                        <span className="font-semibold">KSI status:</span>{" "}
                        {me && role === "learner" && me.side === "learner" && me.ksiStatus === "active"
                          ? `active · ${me.ksiInstitute ?? "KSI"} · preserved from this passport`
                          : "none in this self-created demo. KSI rooms unlock only after a coordinator verifies a current course. The Aline demo shows the verified state."}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#E9D7AE] bg-[#FBF1DC]/50 px-4 py-3">
                    <Icon name="lock" size={14} className="mt-0.5 shrink-0 text-[#7A5A12]" />
                    <p className="text-[0.74rem] leading-relaxed text-[#7A5A12]">
                      No account is created. The passport, messages and practice cards live in
                      localStorage and disappear when you clear site data.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-7 flex items-center justify-between gap-3 border-t border-line pt-5">
              <button
                type="button"
                onClick={() => setStep((current) => Math.max(0, current - 1))}
                disabled={step === 0}
                className="btn btn-ghost px-3 py-2.5"
              >
                <Icon name="arrowLeft" size={13} /> Back
              </button>
              {step < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((current) => Math.min(steps.length - 1, current + 1))}
                  disabled={!canContinue}
                  className="btn btn-primary px-5 py-2.5"
                >
                  Continue <Icon name="arrowRight" size={13} />
                </button>
              ) : (
                <button type="button" onClick={finish} className="btn btn-primary px-5 py-2.5">
                  Create passport <Icon name="check" size={13} />
                </button>
              )}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
