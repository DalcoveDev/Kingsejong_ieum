"use client";

import Link from "next/link";
import { useState } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Icon } from "@/components/icons";
import { useCase } from "@/lib/case-state";
import { evidence, solution, suspectById, suspects } from "@/lib/story";

type Result = "wrong-suspect" | "wrong-proof" | "right" | null;

export default function AccusePage() {
  const { read, hydrated, accusation, setAccusation, clearAccusation } = useCase();
  const [suspect, setSuspect] = useState<string | null>(null);
  const [proof, setProof] = useState<string | null>(null);
  const [result, setResult] = useState<Result>(null);
  const [revealed, setRevealed] = useState(false);

  const filed = evidence.filter((item) => hydrated && read.includes(item.chapter));
  const solved = accusation?.correct === true;
  const showSolution = solved || revealed || result === "right";

  const namedSuspect = suspect ? suspectById(suspect) : undefined;
  const namedProof = proof ? evidence.find((item) => item.id === proof) : undefined;

  function submit() {
    if (!suspect || !proof) return;
    if (suspect !== solution.killer) {
      setResult("wrong-suspect");
      return;
    }
    if (proof !== solution.proof) {
      setResult("wrong-proof");
      return;
    }
    setResult("right");
    setAccusation({ suspect, proof, correct: true });
  }

  function reopen() {
    clearAccusation();
    setResult(null);
    setRevealed(false);
    setSuspect(null);
    setProof(null);
  }

  return (
    <div>
      <SiteHeader />

      <main className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="mono-label flex items-center gap-3 text-brass/90">
          <span className="h-px w-8 bg-brass/60" />
          The closing session · Thursday
        </p>
        <h1 className="mt-5 font-display text-5xl font-light leading-[0.95] text-bone sm:text-6xl">
          Name the hand
        </h1>
        <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-bone/75">
          The Auditor General will ask you for one name and one exhibit. The name starts the
          prosecution. The exhibit is the thing that survives cross-examination.
        </p>

        {solved ? (
          <div className="mt-10 border border-brass/40 bg-panel p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="mono-label text-brass">Verdict filed · Case 41-K</p>
              <span className="stamp">Closed</span>
            </div>
            <h2 className="mt-5 font-display text-4xl font-light text-bone">{solution.title}</h2>
            <p className="mt-4 max-w-2xl font-serif text-lg italic leading-relaxed text-brass/90">
              {solution.lead}
            </p>
            <div className="mt-6 space-y-4 font-serif text-[1rem] leading-relaxed text-bone/80">
              {solution.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-6 border-t border-line pt-5 font-display text-2xl text-brass">
              {solution.verdict}
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <Link href="/case" className="btn btn-ghost px-5 py-3">
                Review the exhibits
              </Link>
              <button type="button" onClick={reopen} className="btn btn-ghost px-5 py-3">
                Reopen the file
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              <section>
                <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                  <h2 className="mono-label text-bone">1. The person</h2>
                  <span className="mono-label text-[0.5rem]">Choose one</span>
                </div>
                <div className="mt-4 space-y-2.5">
                  {suspects.map((person) => {
                    const selected = suspect === person.id;
                    return (
                      <button
                        key={person.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setSuspect(person.id);
                          setResult(null);
                        }}
                        className={`flex w-full items-center gap-4 border p-4 text-left transition-colors ${
                          selected
                            ? "border-brass bg-brass/[0.07]"
                            : "border-line bg-panel hover:border-brass-deep/60"
                        }`}
                      >
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-display text-sm ${
                            selected ? "border-brass text-brass" : "border-line text-muted"
                          }`}
                        >
                          {person.initials}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-display text-lg leading-tight text-bone">
                            {person.name}
                          </span>
                          <span className="mono-label mt-1 block text-[0.5rem]">
                            {person.role}
                          </span>
                        </span>
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full border ${
                            selected ? "border-brass bg-brass" : "border-line"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </section>

              <section>
                <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                  <h2 className="mono-label text-bone">2. The proof</h2>
                  <span className="mono-label text-[0.5rem]">
                    {hydrated ? `${filed.length} filed` : "…"}
                  </span>
                </div>

                {hydrated && filed.length === 0 ? (
                  <div className="mt-4 border border-dashed border-line bg-night-soft p-6">
                    <p className="font-display text-xl text-bone">Your file is empty.</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Exhibits are filed at the end of each chapter. Read one — the seventh floor
                      is a good place to start — and come back with something the Ministry cannot
                      explain away.
                    </p>
                    <Link href="/story/the-seventh-floor" className="btn btn-brass mt-5 px-5 py-3">
                      Read chapter one
                    </Link>
                  </div>
                ) : (
                  <div className="scrollbar-thin mt-4 max-h-[26rem] space-y-2 overflow-y-auto pr-1">
                    {filed.map((item) => {
                      const selected = proof === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setProof(item.id);
                            setResult(null);
                          }}
                          className={`flex w-full items-start gap-3 border p-3.5 text-left transition-colors ${
                            selected
                              ? "border-brass bg-brass/[0.07]"
                              : "border-line bg-panel hover:border-brass-deep/60"
                          }`}
                        >
                          <span className="mono-label mt-0.5 shrink-0 text-[0.5rem] text-brass/80">
                            {item.code}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-display text-base leading-tight text-bone">
                              {item.title}
                            </span>
                            <span className="mt-1 block text-[0.7rem] leading-relaxed text-muted">
                              {item.means}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>

            <div className="mt-8 flex flex-col gap-4 border border-line bg-panel p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-muted">
                {namedSuspect && namedProof
                  ? `You are naming ${namedSuspect.name} on the strength of ${namedProof.code}, ${namedProof.title}.`
                  : "Choose a name and an exhibit to file the accusation."}
              </p>
              <button
                type="button"
                onClick={submit}
                disabled={!suspect || !proof}
                className="btn btn-oxblood shrink-0 px-6 py-3.5"
              >
                File the accusation
                <Icon name="arrowRight" size={14} />
              </button>
            </div>

            {result === "wrong-suspect" && namedSuspect && (
              <div className="mt-6 border border-oxblood/40 bg-oxblood/[0.06] p-6">
                <p className="mono-label text-oxblood">The office is not persuaded</p>
                <h3 className="mt-2 font-display text-2xl text-bone">
                  Not this hand. {namedSuspect.name} is a problem, not the murderer.
                </h3>
                <p className="mt-3 font-serif text-sm leading-relaxed text-bone/75">
                  {namedSuspect.verdict}
                </p>
                <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted/70">
                  The file stays open.
                </p>
              </div>
            )}

            {result === "wrong-proof" && namedProof && (
              <div className="mt-6 border border-oxblood/40 bg-oxblood/[0.06] p-6">
                <p className="mono-label text-oxblood">Right man, wrong exhibit</p>
                <h3 className="mt-2 font-display text-2xl text-bone">
                  {namedProof.code} explains the night. It does not put him on the landing.
                </h3>
                <p className="mt-3 font-serif text-sm leading-relaxed text-bone/75">
                  The Ministry will ask one question about your exhibit: does it survive a lawyer
                  who says the accused was downstairs? Motive and opportunity are not enough. Find
                  the object that could only be there if he was.
                </p>
                <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted/70">
                  The file stays open.
                </p>
              </div>
            )}

            {!showSolution && (
              <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-5">
                <p className="text-[0.7rem] text-muted/70">
                  Reading is not cheating. The solution is in chapter eight.
                </p>
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="mono-label shrink-0 hover:text-bone"
                >
                  Read the solution anyway
                </button>
              </div>
            )}
          </>
        )}

        {!solved && showSolution && (
          <div className="mt-8 border border-brass/30 bg-night-soft p-6 sm:p-10">
            <p className="mono-label text-brass">The solution · Case 41-K</p>
            <h2 className="mt-4 font-display text-4xl font-light text-bone">{solution.title}</h2>
            <p className="mt-4 max-w-2xl font-serif text-lg italic leading-relaxed text-brass/90">
              {solution.lead}
            </p>
            <div className="mt-6 space-y-4 font-serif text-[1rem] leading-relaxed text-bone/80">
              {solution.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-6 border-t border-line pt-5 font-display text-2xl text-brass">
              {solution.verdict}
            </p>
            <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted/60">
              Revealed without a verdict. The file records it as a confession of impatience.
            </p>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
