import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Icon } from "@/components/icons";
import { timeline } from "@/lib/story";

export const metadata: Metadata = {
  title: "The ninth of November — The Quiet Floor",
  description: "The hours between the Minister's return and the death certificate.",
};

const kindLabel = {
  fact: "Established",
  alibi: "Alibi",
  gap: "Gap in the record",
};

export default function TimelinePage() {
  return (
    <div>
      <SiteHeader />

      <main className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="mono-label flex items-center gap-3 text-brass/90">
          <span className="h-px w-8 bg-brass/60" />
          9 November · 18:40 — 10 November · 01:10
        </p>
        <h1 className="mt-5 font-display text-5xl font-light leading-[0.95] text-bone sm:text-6xl">
          The ninth of November
        </h1>
        <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-bone/75">
          Assembled from the desk log, the lift records, the tape log, the car book and four
          statements. Where the record stops, the Ministry has written nothing; those hours are
          marked.
        </p>

        <ol className="mt-12 border-l border-line">
          {timeline.map((entry) => (
            <li key={`${entry.time}-${entry.title}`} className="relative pb-9 pl-6 sm:pl-8">
              <span
                className={`absolute -left-[4.5px] top-2 h-2 w-2 ${
                  entry.kind === "gap"
                    ? "bg-oxblood ring-4 ring-oxblood/15"
                    : "bg-brass/70"
                }`}
              />
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-mono text-sm text-bone">{entry.time}</span>
                <span
                  className={`mono-label text-[0.5rem] ${
                    entry.kind === "gap" ? "text-oxblood" : ""
                  }`}
                >
                  {kindLabel[entry.kind]}
                </span>
              </div>
              <h2
                className={`mt-1.5 font-display text-xl font-medium ${
                  entry.kind === "gap" ? "text-oxblood/90" : "text-bone"
                }`}
              >
                {entry.title}
              </h2>
              <p className="mt-1.5 max-w-2xl font-serif text-sm leading-relaxed text-muted">
                {entry.body}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-6 border border-line bg-panel p-6">
          <p className="mono-label text-brass/80">Three hours, thirty minutes</p>
          <p className="mt-3 max-w-2xl font-serif text-sm leading-relaxed text-muted">
            The Ministry&apos;s account of the night runs from 23:40 to 01:10: a body found, a
            doctor called, a certificate signed. Everything that matters happened before the
            Ministry started writing.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Link href="/case" className="btn btn-ghost px-5 py-3">
              Check the exhibits
            </Link>
            <Link href="/accuse" className="btn btn-brass px-5 py-3">
              Name the hand
              <Icon name="arrowRight" size={14} />
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
