"use client";

import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { EvidenceCard } from "@/components/evidence-card";
import { Icon } from "@/components/icons";
import { useCase } from "@/lib/case-state";
import { evidence } from "@/lib/story";

export default function CaseBoardPage() {
  const { read, hydrated } = useCase();
  const readSet = new Set(hydrated ? read : []);
  const filedCount = evidence.filter((item) => readSet.has(item.chapter)).length;

  return (
    <div>
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mono-label flex items-center gap-3 text-brass/90">
              <span className="h-px w-8 bg-brass/60" />
              Case board · 41-K
            </p>
            <h1 className="mt-5 font-display text-5xl font-light leading-[0.95] text-bone sm:text-6xl">
              The exhibits
            </h1>
            <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-bone/75">
              Thirteen pieces of paper, cloth and metal. They enter your board as you close the
              chapters that produce them. Exhibit 12 is the one the Ministry would prefer you never
              open.
            </p>
          </div>
          <div className="shrink-0">
            <p className="font-display text-4xl leading-none text-brass">
              {String(hydrated ? filedCount : 0).padStart(2, "0")}
              <span className="text-lg text-muted"> / {String(evidence.length).padStart(2, "0")}</span>
            </p>
            <p className="mono-label mt-2">Filed</p>
          </div>
        </div>

        <div className="mt-9 h-px w-full bg-line">
          <div
            className="h-px bg-brass transition-all duration-500"
            style={{ width: `${hydrated ? (filedCount / evidence.length) * 100 : 0}%` }}
          />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {evidence.map((item) => (
            <EvidenceCard key={item.id} item={item} sealed={!readSet.has(item.chapter)} />
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-5 border border-line bg-panel p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mono-label text-brass/80">The rest of the file</p>
            <p className="mt-2 max-w-xl font-serif text-sm leading-relaxed text-muted">
              Sealed exhibits keep the chapter they came from. You do not need all thirteen to
              accuse — but the Ministry will not accept an argument you cannot produce a document
              for.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Link href="/story" className="btn btn-ghost px-5 py-3">
              Chapters
            </Link>
            <Link href="/accuse" className="btn btn-brass px-5 py-3">
              Accuse
              <Icon name="arrowRight" size={14} />
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
