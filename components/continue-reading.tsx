"use client";

import Link from "next/link";
import { Icon } from "@/components/icons";
import { useCase } from "@/lib/case-state";
import { chapters, evidence } from "@/lib/story";

export function ContinueReading() {
  const { read, hydrated } = useCase();
  const readSet = new Set(hydrated ? read : []);
  const next = chapters.find((chapter) => !readSet.has(chapter.slug));
  const filed = evidence.filter((item) => readSet.has(item.chapter)).length;
  const progress = Math.round((readSet.size / chapters.length) * 100);

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <span className="mono-label hidden shrink-0 sm:inline">Your file</span>
        <div>
          <p className="font-display text-lg leading-tight text-bone">
            {!hydrated
              ? "Opening the file…"
              : next
                ? `Chapter ${String(next.number).padStart(2, "0")} — ${next.title}`
                : "The file is complete. Name the hand."}
          </p>
          <div className="mt-2 flex items-center gap-3">
            <div className="h-px w-28 bg-line sm:w-40">
              <div
                className="h-px bg-brass transition-all duration-500"
                style={{ width: `${hydrated ? progress : 0}%` }}
              />
            </div>
            <span className="mono-label text-[0.55rem]">
              {readSet.size} of {chapters.length} chapters · {filed} of {evidence.length} exhibits
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <Link
          href={next ? `/story/${next.slug}` : "/accuse"}
          className={`btn px-5 py-3 ${next ? "btn-brass" : "btn-oxblood"}`}
        >
          {next ? (readSet.size > 0 ? "Continue reading" : "Read chapter one") : "Name the hand"}
          <Icon name="arrowRight" size={14} />
        </Link>
        <Link href="/case" className="btn btn-ghost px-5 py-3">
          Case board
        </Link>
      </div>
    </div>
  );
}
