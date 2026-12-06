"use client";

import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Icon } from "@/components/icons";
import { useCase } from "@/lib/case-state";
import { chapters, evidence, evidenceForChapter } from "@/lib/story";

export default function StoryIndexPage() {
  const { read, hydrated, chaptersRead } = useCase();
  const readSet = new Set(hydrated ? read : []);
  const progress = Math.round((chaptersRead / chapters.length) * 100);
  const nextChapter = chapters.find((chapter) => !readSet.has(chapter.slug));
  const filedCount = evidence.filter((item) => readSet.has(item.chapter)).length;

  return (
    <div>
      <SiteHeader />

      <main className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="mono-label flex items-center gap-3 text-brass/90">
          <span className="h-px w-8 bg-brass/60" />
          File 41-K · The narrative
        </p>
        <h1 className="mt-5 font-display text-5xl font-light leading-[0.95] text-bone sm:text-6xl">
          Eight chapters
        </h1>
        <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-bone/75">
          Read in order if you can. Each chapter is written as a page of the auditor&apos;s own
          file, and closes with an exhibit. File the chapter to enter the exhibit into your case
          board.
        </p>

        <div className="mt-9 flex flex-col gap-4 border border-line bg-panel p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="font-display text-3xl leading-none text-brass">
              {String(chaptersRead).padStart(2, "0")}
            </span>
            <div>
              <p className="mono-label">Chapters filed</p>
              <div className="mt-2 h-px w-32 bg-line sm:w-48">
                <div
                  className="h-px bg-brass transition-all duration-500"
                  style={{ width: `${hydrated ? progress : 0}%` }}
                />
              </div>
            </div>
          </div>
          {nextChapter ? (
            <Link href={`/story/${nextChapter.slug}`} className="btn btn-brass px-5 py-3">
              {chaptersRead > 0 ? "Continue" : "Begin"} · {nextChapter.title}
              <Icon name="arrowRight" size={14} />
            </Link>
          ) : (
            <Link href="/accuse" className="btn btn-oxblood px-5 py-3">
              Name the hand
              <Icon name="arrowRight" size={14} />
            </Link>
          )}
        </div>

        <ol className="mt-10 border-t border-line">
          {chapters.map((chapter) => {
            const filed = readSet.has(chapter.slug);
            const exhibitCount = evidenceForChapter(chapter.slug).length;
            return (
              <li key={chapter.slug} className="border-b border-line">
                <Link
                  href={`/story/${chapter.slug}`}
                  className="group flex items-start gap-5 py-6 transition-colors sm:gap-7"
                >
                  <span
                    className={`mt-1 w-7 shrink-0 font-mono text-xs ${
                      filed ? "text-brass" : "text-muted/60"
                    }`}
                  >
                    {String(chapter.number).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-display text-2xl font-medium text-bone transition-colors group-hover:text-brass">
                        {chapter.title}
                      </span>
                      {filed && (
                        <span className="mono-label flex items-center gap-1 text-[0.5rem] text-brass/80">
                          <Icon name="check" size={10} /> filed
                        </span>
                      )}
                    </span>
                    <span className="mono-label mt-1.5 block text-[0.55rem]">{chapter.kicker}</span>
                    <span className="mt-2 block max-w-xl font-serif text-sm leading-relaxed text-muted">
                      {chapter.standfirst}
                    </span>
                    <span className="mono-label mt-3 block text-[0.5rem] text-muted/50">
                      {exhibitCount} {exhibitCount === 1 ? "exhibit" : "exhibits"}
                    </span>
                  </span>
                  <Icon
                    name="arrowRight"
                    size={16}
                    className="mt-2 shrink-0 text-muted/50 transition group-hover:translate-x-1 group-hover:text-brass"
                  />
                </Link>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 flex flex-col gap-4 border border-line bg-night-soft p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-muted">
            {chaptersRead === chapters.length
              ? `All thirteen exhibits are in your file. The Ministry is waiting for a name.`
              : `${evidence.length} exhibits exist. You have filed ${filedCount} of them. Everything you file stays on the case board until Thursday.`}
          </p>
          <Link href="/case" className="btn btn-ghost shrink-0 px-5 py-3">
            Case board
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
