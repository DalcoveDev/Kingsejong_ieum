"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CorrectionCard } from "@/components/correction-card";
import { Icon } from "@/components/icons";
import { Badge, ProgressBar, Stat } from "@/components/ui";
import { timeAgo } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { CorrectionTag } from "@/lib/types";

const tagFilters: { value: CorrectionTag | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "grammar", label: "Grammar" },
  { value: "vocabulary", label: "Vocabulary" },
  { value: "spacing", label: "Spacing" },
  { value: "pronunciation", label: "Pronunciation" },
  { value: "register", label: "Register" },
];

export default function NotebookPage() {
  const { data, profiles, me, toggleCorrectionSaved } = useStore();
  const [filter, setFilter] = useState<CorrectionTag | "all">("all");

  const saved = useMemo(
    () =>
      data.corrections
        .filter((correction) => correction.saved)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [data.corrections],
  );

  const visible = filter === "all" ? saved : saved.filter((correction) => correction.tag === filter);
  const weekAgo = Date.now() - 7 * 86_400_000;
  const thisWeek = saved.filter((correction) => new Date(correction.createdAt).getTime() >= weekAgo);

  const byTag = useMemo(() => {
    const counts = new Map<string, number>();
    saved.forEach((correction) => counts.set(correction.tag, (counts.get(correction.tag) ?? 0) + 1));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [saved]);

  const maxTag = byTag[0]?.[1] ?? 1;

  if (!me) return null;

  function authorName(id: string) {
    return profiles.find((profile) => profile.id === id)?.name.split(" ")[0] ?? "Buddy";
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Correction notebook · weekly summary</p>
          <h1 className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
            The mistakes worth keeping.
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray">
            Every saved correction keeps the original, the fix and the reason. The weekly summary is
            for noticing a pattern, not for grading you.
          </p>
        </div>
        <Link href="/practice" className="btn btn-primary px-4 py-2.5">
          Practice these <Icon name="arrowRight" size={13} />
        </Link>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat value={saved.length} label="Saved corrections" hint="All time, in this browser" />
        <Stat value={thisWeek.length} label="This week" hint="Since last Sunday" />
        <Stat value={byTag[0]?.[0] ?? "—"} label="Most common tag" hint="Where the pattern is" />
        <Stat
          value={data.cards.filter((card) => card.tag === "correction").length}
          label="In practice"
          hint="Cards created from a correction"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {tagFilters.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setFilter(item.value)}
                className={`rounded-full border px-3.5 py-1.5 text-[0.7rem] font-semibold transition ${
                  filter === item.value
                    ? "border-sejong bg-sejong text-white"
                    : "border-line bg-white text-gray hover:border-sejong/30"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line bg-white/50 px-6 py-12 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sejong-tint text-sejong">
                <Icon name="book" size={20} />
              </span>
              <h2 className="mt-4 font-display text-2xl text-ink">Nothing saved in this filter.</h2>
              <p className="mx-auto mt-1 max-w-sm text-sm leading-relaxed text-gray">
                Ask your buddy for one kind correction, then save it from the conversation. A saved
                correction can become a flashcard.
              </p>
              <Link href="/chat" className="btn btn-primary mt-5 px-4 py-2.5">
                Open conversation
              </Link>
            </div>
          ) : (
            visible.map((correction) => (
              <div key={correction.id}>
                <div className="mb-2 flex items-center justify-between gap-2 px-1">
                  <p className="text-[0.66rem] text-muted">
                    {timeAgo(correction.createdAt)} · from {authorName(correction.authorId)}
                  </p>
                  <button
                    type="button"
                    onClick={() => toggleCorrectionSaved(correction.id)}
                    className="text-[0.62rem] font-semibold tracking-[0.08em] text-muted uppercase hover:text-red"
                  >
                    Remove
                  </button>
                </div>
                <CorrectionCard correction={correction} authorName={authorName(correction.authorId)} />
              </div>
            ))
          )}
        </div>

        <aside className="space-y-4">
          <section className="rounded-2xl border border-line bg-white/70 p-5">
            <p className="eyebrow">This week’s shape</p>
            <p className="mt-2 font-display text-3xl text-ink">{thisWeek.length}</p>
            <p className="mt-1 text-[0.72rem] leading-relaxed text-gray">
              new corrections since last Sunday. The goal is one pattern at a time.
            </p>
            <div className="mt-4 space-y-3">
              {byTag.length === 0 ? (
                <p className="text-[0.76rem] text-muted">No tags yet.</p>
              ) : (
                byTag.map(([tag, count]) => (
                  <div key={tag}>
                    <div className="flex items-center justify-between text-[0.68rem] text-gray">
                      <span className="capitalize">{tag}</span>
                      <span>{count}</span>
                    </div>
                    <ProgressBar value={(count / maxTag) * 100} tone="blue" className="mt-1" />
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-paper-2/50 p-5">
            <p className="eyebrow">How to read a correction</p>
            <ol className="mt-3 space-y-2.5 text-[0.76rem] leading-relaxed text-gray">
              <li>
                <span className="font-semibold text-ink">1. Read the diff.</span> Red is what left;
                green is what arrived.
              </li>
              <li>
                <span className="font-semibold text-ink">2. Say the corrected sentence.</span> Use
                the speaker button next to it.
              </li>
              <li>
                <span className="font-semibold text-ink">3. Review the card tomorrow.</span> The
                scheduler will bring it back; do not cram.
              </li>
            </ol>
          </section>

          <div className="rounded-2xl border border-line bg-white/60 px-4 py-3 text-[0.7rem] leading-relaxed text-muted">
            <Icon name="alert" size={13} className="mr-1 inline text-sejong" />
            Corrections are not a score. One clear pattern is worth more than ten red marks.
          </div>
        </aside>
      </div>
    </div>
  );
}
