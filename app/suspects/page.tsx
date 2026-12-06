import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Icon } from "@/components/icons";
import { suspects } from "@/lib/story";

export const metadata: Metadata = {
  title: "The suspects — The Quiet Floor",
  description: "Five alibis, five dossiers, one hand.",
};

function Suspicion({ value }: { value: number }) {
  return (
    <span className="flex items-center gap-1.5" aria-label={`Suspicion ${value} of 5`}>
      {[1, 2, 3, 4, 5].map((dot) => (
        <span
          key={dot}
          className={`h-1 w-4 ${dot <= value ? "bg-brass/80" : "bg-line"}`}
        />
      ))}
    </span>
  );
}

export default function SuspectsPage() {
  return (
    <div>
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="mono-label flex items-center gap-3 text-brass/90">
          <span className="h-px w-8 bg-brass/60" />
          Personae · File 41-K
        </p>
        <h1 className="mt-5 font-display text-5xl font-light leading-[0.95] text-bone sm:text-6xl">
          Five alibis
        </h1>
        <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-bone/75">
          These are the statements as given to the Auditor&apos;s office, unedited except for the
          paragraphs the Ministry&apos;s lawyer asked us to remove, which have been removed. The
          suspicion marks are the auditor&apos;s own and are not evidence.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {suspects.map((person) => (
            <article
              key={person.id}
              className="flex flex-col border border-line bg-panel p-6 transition-colors hover:border-brass-deep/60"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-brass/30 font-display text-lg text-brass">
                  {person.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-2xl font-medium leading-tight text-bone">
                    {person.name}
                  </h2>
                  <p className="mono-label mt-1.5 text-[0.5rem]">
                    Aged {person.age} · {person.role}
                  </p>
                </div>
                <span className="stamp shrink-0">Suspect</span>
              </div>

              <dl className="mt-6 space-y-4">
                <div>
                  <dt className="mono-label text-[0.5rem] text-brass/80">Alibi</dt>
                  <dd className="mt-1.5 font-serif text-sm leading-relaxed text-bone/80">
                    {person.alibi}
                  </dd>
                </div>
                <div>
                  <dt className="mono-label text-[0.5rem] text-brass/80">Motive, as filed</dt>
                  <dd className="mt-1.5 font-serif text-sm leading-relaxed text-bone/80">
                    {person.motive}
                  </dd>
                </div>
              </dl>

              <blockquote className="mt-5 border-l border-brass/40 pl-4 font-serif text-sm italic leading-relaxed text-bone/60">
                &ldquo;{person.quote}&rdquo;
              </blockquote>

              <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-4">
                <span className="mono-label text-[0.5rem]">Suspicion</span>
                <Suspicion value={person.suspicion} />
              </div>
            </article>
          ))}

          <article className="flex flex-col justify-between border border-dashed border-line bg-night-soft p-6">
            <div>
              <p className="mono-label text-brass/70">The sixth person</p>
              <h2 className="mt-4 font-display text-2xl font-light leading-snug text-bone">
                You are the sixth person in this building with a key.
              </h2>
              <p className="mt-3 font-serif text-sm leading-relaxed text-muted">
                The Auditor General&apos;s letter gives you the right to read anything and the
                authority to arrest no one. The file closes on Thursday whether or not you have
                named a hand.
              </p>
            </div>
            <Link href="/accuse" className="btn btn-brass mt-6 self-start px-5 py-3">
              Name the hand
              <Icon name="arrowRight" size={14} />
            </Link>
          </article>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
