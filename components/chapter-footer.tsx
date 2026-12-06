"use client";

import Link from "next/link";
import { EvidenceCard } from "@/components/evidence-card";
import { Icon } from "@/components/icons";
import { useCase } from "@/lib/case-state";
import type { Chapter, Evidence } from "@/lib/story";

export function ChapterFooter({
  chapter,
  exhibits,
  previous,
  next,
}: {
  chapter: Chapter;
  exhibits: Evidence[];
  previous?: Chapter;
  next?: Chapter;
}) {
  const { read, markRead, hydrated } = useCase();
  const filed = hydrated && read.includes(chapter.slug);

  return (
    <section className="mt-10">
      {!filed ? (
        <div className="border border-line bg-panel px-6 py-8 text-center sm:px-8">
          <p className="mono-label">End of chapter {String(chapter.number).padStart(2, "0")}</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-bone">File this chapter</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
            Filing enters its {exhibits.length === 1 ? "exhibit" : "exhibits"} into the case board.
            The accusation page will only accept evidence you have actually filed.
          </p>
          <button
            type="button"
            onClick={() => markRead(chapter.slug)}
            disabled={!hydrated}
            className="btn btn-brass mt-6"
          >
            <Icon name="check" size={14} />
            File chapter &amp; {exhibits.length === 1 ? "exhibit" : "exhibits"}
          </button>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
            <p className="mono-label flex items-center gap-2 text-brass">
              <Icon name="check" size={12} /> Filed in your case board
            </p>
            <Link href="/case" className="mono-label text-[0.55rem] hover:text-bone">
              Open the board
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {exhibits.map((item) => (
              <EvidenceCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}

      <nav className="mt-10 flex items-stretch justify-between gap-3 border-t border-line pt-6">
        {previous ? (
          <Link
            href={`/story/${previous.slug}`}
            className="group flex max-w-[46%] items-center gap-3 text-left"
          >
            <Icon name="arrowLeft" size={15} className="shrink-0 text-muted group-hover:text-brass" />
            <span className="min-w-0">
              <span className="mono-label block text-[0.5rem]">Previous</span>
              <span className="mt-1 block truncate font-display text-base text-bone/80 group-hover:text-bone">
                {previous.title}
              </span>
            </span>
          </Link>
        ) : (
          <Link href="/story" className="mono-label self-center hover:text-bone">
            All chapters
          </Link>
        )}

        {next ? (
          <Link
            href={`/story/${next.slug}`}
            className="group flex max-w-[46%] items-center gap-3 text-right"
          >
            <span className="min-w-0">
              <span className="mono-label block text-[0.5rem]">Next</span>
              <span className="mt-1 block truncate font-display text-base text-bone/80 group-hover:text-bone">
                {next.title}
              </span>
            </span>
            <Icon name="arrowRight" size={15} className="shrink-0 text-muted group-hover:text-brass" />
          </Link>
        ) : (
          <Link href="/accuse" className="btn btn-oxblood px-5 py-3">
            Name the hand
            <Icon name="arrowRight" size={14} />
          </Link>
        )}
      </nav>
    </section>
  );
}
