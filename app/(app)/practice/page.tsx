"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/icons";
import { SpeakButton } from "@/components/speech";
import { Badge, ProgressBar, Stat } from "@/components/ui";
import { hangulLab } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { isDue, nextIntervalLabel } from "@/lib/srs";
import { useStore } from "@/lib/store";
import type { Rating } from "@/lib/types";

const ratings: { value: Rating; label: string; className: string }[] = [
  { value: "again", label: "Again", className: "border-vermilion/30 bg-vermilion-tint text-vermilion" },
  { value: "hard", label: "Hard", className: "border-[#E9D7AE] bg-ochre-tint text-ochre-deep" },
  { value: "good", label: "Good", className: "border-[#CFE0D5] bg-jade-tint text-jade" },
  { value: "easy", label: "Easy", className: "border-sejong/30 bg-sejong-tint text-sejong" },
];

export default function PracticePage() {
  const { data, dueCount, streak, review, addCard, me } = useStore();
  const [tab, setTab] = useState<"review" | "hangul" | "deck">("review");
  const [revealed, setRevealed] = useState(false);
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const [romanization, setRomanization] = useState("");

  const due = useMemo(() => data.cards.filter((card) => isDue(card)), [data.cards]);
  const current = due[0];
  const savedCorrections = data.corrections.filter((correction) => correction.saved).length;
  const nextDue = useMemo(() => {
    const future = data.cards
      .map((card) => card.due)
      .filter((dueAt) => new Date(dueAt).getTime() > Date.now())
      .sort();
    return future[0];
  }, [data.cards]);

  function rate(rating: Rating) {
    if (!current) return;
    review(current.id, rating);
    setRevealed(false);
  }

  function submitCard() {
    if (!front.trim() || !back.trim()) return;
    addCard({ front, back, romanization, source: "Added by you" });
    setFront("");
    setBack("");
    setRomanization("");
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Daily practice · {me?.level ? `Level ${me.level}` : "SRS"}</p>
          <h1 className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
            Small reviews, kept honest.
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray">
            Corrections become cards. Again, Hard, Good or Easy moves the due date. The deck is
            local, so it survives a refresh and nothing leaves the browser.
          </p>
        </div>
        <div className="flex gap-2">
          <Badge tone={due.length > 0 ? "red" : "green"}>
            {due.length > 0 ? `${due.length} due` : "Clear today"}
          </Badge>
          <Badge tone="gray">{data.cards.length} cards</Badge>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat value={dueCount} label="Due now" hint="Across the whole deck" />
        <Stat value={data.cards.length} label="In the deck" hint="Starter + corrections" />
        <Stat value={savedCorrections} label="Corrections" hint="Saved from conversation" />
        <Stat value={`${streak}w`} label="Streak" hint="One real conversation a week" />
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { value: "review" as const, label: "Review", icon: "cards" as const },
          { value: "hangul" as const, label: "Hangul lab", icon: "book" as const },
          { value: "deck" as const, label: "Deck", icon: "search" as const },
        ].map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setTab(item.value)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[0.78rem] font-semibold transition ${
              tab === item.value
                ? "border-sejong bg-sejong text-white"
                : "border-line bg-white text-gray hover:border-sejong/30"
            }`}
          >
            <Icon name={item.icon} size={13} /> {item.label}
          </button>
        ))}
      </div>

      {tab === "review" && (
        <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[1.5rem] border border-line bg-white/70 p-5 sm:p-7">
            {current ? (
              <>
                <div className="flex items-center justify-between gap-3">
                  <Badge tone="blue">{current.tag}</Badge>
                  <p className="text-[0.68rem] text-muted">
                    {current.source} · {current.reps} {current.reps === 1 ? "review" : "reviews"}
                  </p>
                </div>

                <div className="mt-8 text-center">
                  <p className="font-korean text-4xl leading-tight text-ink sm:text-5xl">
                    {current.front}
                  </p>
                  {current.romanization && (
                    <p className="mt-3 text-sm tracking-wide text-muted">{current.romanization}</p>
                  )}
                  <div className="mt-4 flex justify-center">
                    <SpeakButton text={current.front} label="Hear the card" />
                  </div>

                  {revealed ? (
                    <div className="mx-auto mt-7 max-w-md rounded-2xl border border-line bg-paper px-5 py-4">
                      <p className="text-[0.6rem] font-semibold tracking-[0.14em] text-muted uppercase">
                        Answer
                      </p>
                      <p className="mt-2 text-lg leading-relaxed text-ink">{current.back}</p>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRevealed(true)}
                      className="btn btn-primary mt-7 px-6 py-3"
                    >
                      Show answer <Icon name="chevronRight" size={13} />
                    </button>
                  )}
                </div>

                {revealed && (
                  <div className="mt-7">
                    <p className="text-center text-[0.68rem] font-semibold tracking-[0.12em] text-muted uppercase">
                      How did that feel?
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {ratings.map((rating) => (
                        <button
                          key={rating.value}
                          type="button"
                          onClick={() => rate(rating.value)}
                          className={`rounded-xl border px-3 py-3 text-center transition hover:-translate-y-0.5 ${rating.className}`}
                        >
                          <span className="block text-sm font-semibold">{rating.label}</span>
                          <span className="mt-0.5 block text-[0.6rem] opacity-70">
                            {nextIntervalLabel(current, rating.value)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-8">
                  <div className="flex items-center justify-between text-[0.68rem] text-muted">
                    <span>{due.length} due</span>
                    <span>{data.cards.length - due.length} scheduled</span>
                  </div>
                  <ProgressBar
                    value={data.cards.length ? ((data.cards.length - due.length) / data.cards.length) * 100 : 0}
                    tone="green"
                    className="mt-2"
                  />
                </div>
              </>
            ) : (
              <div className="flex min-h-[20rem] flex-col items-center justify-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F4F9F5] text-[#2F6B4F]">
                  <Icon name="check" size={24} />
                </span>
                <h2 className="mt-4 font-display text-3xl text-ink">Clear for today.</h2>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray">
                  The scheduler will bring the next card back when it is useful. If you want more,
                  add a card from the deck tab or save a correction.
                </p>
                {nextDue && (
                  <p className="mt-3 text-[0.72rem] text-muted">
                    Next card · {formatDate(nextDue, { weekday: "short", day: "numeric", month: "short" })}
                  </p>
                )}
                <button type="button" onClick={() => setTab("hangul")} className="btn btn-secondary mt-5 px-4 py-2.5">
                  Open the Hangul lab
                </button>
              </div>
            )}
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-line bg-paper-2/60 p-5">
              <p className="eyebrow">How the scheduler behaves</p>
              <ul className="mt-3 space-y-2.5 text-[0.78rem] leading-relaxed text-gray">
                <li>
                  <span className="font-semibold text-ink">Again</span> — ten minutes, one lapse.
                </li>
                <li>
                  <span className="font-semibold text-ink">Hard</span> — a smaller step; ease drops.
                </li>
                <li>
                  <span className="font-semibold text-ink">Good</span> — the normal interval.
                </li>
                <li>
                  <span className="font-semibold text-ink">Easy</span> — a longer jump; ease rises.
                </li>
              </ul>
              <p className="mt-3 border-t border-line pt-3 text-[0.7rem] leading-relaxed text-muted">
                A simple SM-2-style scheduler, not a claim of scientific optimality.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-white/70 p-5">
              <p className="eyebrow">Corrections in the deck</p>
              <p className="mt-2 font-display text-3xl text-ink">
                {data.cards.filter((card) => card.tag === "correction").length}
              </p>
              <p className="mt-1 text-[0.72rem] leading-relaxed text-gray">
                Cards with the correction tag came from a buddy’s note. The front is the sentence
                you wrote; the back is the corrected sentence.
              </p>
              <button
                type="button"
                onClick={() => setTab("deck")}
                className="btn btn-ghost mt-3 px-3 py-2"
              >
                See the deck <Icon name="arrowRight" size={12} />
              </button>
            </div>
          </aside>
        </section>
      )}

      {tab === "hangul" && (
        <section className="rounded-[1.5rem] border border-line bg-white/70 p-5 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Hangul lab</p>
              <h2 className="mt-1.5 font-display text-2xl text-ink">Letters, with a voice.</h2>
              <p className="mt-1 max-w-xl text-[0.8rem] leading-relaxed text-gray">
                Tap a letter to hear the browser’s Korean voice. The romanisation is a rough
                handle, not a promise — listen first.
              </p>
            </div>
            <Badge tone="gray">ko-KR · SpeechSynthesis</Badge>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
            {hangulLab.map((item) => (
              <button
                key={item.letter}
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined" && "speechSynthesis" in window) {
                    window.speechSynthesis.cancel();
                    const utterance = new SpeechSynthesisUtterance(item.letter);
                    utterance.lang = "ko-KR";
                    utterance.rate = 0.8;
                    window.speechSynthesis.speak(utterance);
                  }
                }}
                className="group rounded-xl border border-line bg-paper px-2 py-4 text-center transition hover:border-sejong/40 hover:bg-sejong-tint"
              >
                <span className="block font-korean text-3xl leading-none text-ink group-hover:text-sejong">
                  {item.letter}
                </span>
                <span className="mt-2 block text-[0.62rem] font-semibold text-gray uppercase">
                  {item.roman}
                </span>
                <span className="mt-1 block text-[0.58rem] leading-tight text-muted">{item.hint}</span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-[0.7rem] text-muted">
            Speech playback depends on the voices installed in your browser. If you hear nothing,
            the demo still works; use the text and romanisation.
          </p>
        </section>
      )}

      {tab === "deck" && (
        <section className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-[1.5rem] border border-line bg-white/70 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="eyebrow">The deck</p>
                <h2 className="mt-1.5 font-display text-2xl text-ink">Everything in rotation</h2>
              </div>
              <Badge tone="gray">{data.cards.length} cards</Badge>
            </div>
            <div className="mt-4 divide-y divide-line">
              {data.cards.map((card) => {
                const dueNow = isDue(card);
                return (
                  <div key={card.id} className="flex items-start gap-3 py-3">
                    <span
                      className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                        dueNow ? "bg-red" : "bg-[#2F6B4F]"
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-korean text-sm text-ink">{card.front}</p>
                      <p className="text-[0.72rem] text-gray">{card.back}</p>
                      <p className="mt-1 text-[0.62rem] text-muted">
                        {card.tag} · {card.source} · {dueNow ? "due now" : `due ${formatDate(card.due, { day: "numeric", month: "short" })}`}
                      </p>
                    </div>
                    <SpeakButton text={card.front} compact label="Hear the card" />
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="rounded-[1.5rem] border border-line bg-paper-2/50 p-5">
            <p className="eyebrow">Add a card</p>
            <h2 className="mt-1.5 font-display text-2xl text-ink">Something you met today.</h2>
            <div className="mt-4 space-y-3">
              <label className="block">
                <span className="text-[0.62rem] font-semibold tracking-[0.1em] text-muted uppercase">Front (Korean)</span>
                <input
                  value={front}
                  onChange={(event) => setFront(event.target.value)}
                  placeholder="천천히 말해 주세요"
                  className="hangul mt-1 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-sejong/50"
                />
              </label>
              <label className="block">
                <span className="text-[0.62rem] font-semibold tracking-[0.1em] text-muted uppercase">Back (meaning)</span>
                <input
                  value={back}
                  onChange={(event) => setBack(event.target.value)}
                  placeholder="Please speak slowly"
                  className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-sejong/50"
                />
              </label>
              <label className="block">
                <span className="text-[0.62rem] font-semibold tracking-[0.1em] text-muted uppercase">Romanisation (optional)</span>
                <input
                  value={romanization}
                  onChange={(event) => setRomanization(event.target.value)}
                  placeholder="cheoncheonhi malhae juseyo"
                  className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-sejong/50"
                />
              </label>
              <button
                type="button"
                onClick={submitCard}
                disabled={!front.trim() || !back.trim()}
                className="btn btn-primary w-full px-4 py-2.5"
              >
                <Icon name="plus" size={13} /> Add to the deck
              </button>
            </div>
            <p className="mt-3 text-[0.68rem] leading-relaxed text-muted">
              The new card is due immediately, then follows the same scheduler.
            </p>
          </aside>
        </section>
      )}
    </div>
  );
}
