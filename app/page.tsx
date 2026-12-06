import Image from "next/image";
import Link from "next/link";
import { ContinueReading } from "@/components/continue-reading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Icon } from "@/components/icons";
import { chapters, site, suspects } from "@/lib/story";

const steps = [
  {
    n: "01",
    title: "Read the chapters",
    text: "Eight chapters, roughly forty minutes, written as the auditor's own file. Rain, ledgers, a stairwell, and a ministry that has already decided what happened.",
  },
  {
    n: "02",
    title: "File the exhibits",
    text: "Each chapter closes with a piece of evidence. File the chapter and the exhibit enters your case board — the watch, the tape, the button, the note in the lining.",
  },
  {
    n: "03",
    title: "Name the hand",
    text: "When you are ready, take one suspect and one exhibit to the accusation page. The Ministry will accept only evidence you have actually filed.",
  },
];

export default function HomePage() {
  return (
    <div>
      <SiteHeader />

      <main>
        <section className="relative isolate overflow-hidden border-b border-line">
          <Image
            src="/images/night.jpg"
            alt="The Ministry of Records at night in heavy rain, a single window lit on the seventh floor"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/85 to-night" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(90% 70% at 15% 5%, rgba(198,164,99,0.14), transparent 60%)",
            }}
          />
          <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 sm:pt-24 lg:pb-24 lg:pt-28">
            <div className="max-w-3xl animate-fade-up">
              <p className="mono-label flex items-center gap-3 text-brass/90">
                <span className="h-px w-8 bg-brass/60" />
                Case 41-K · Opened 9 November
              </p>

              <h1 className="mt-6 font-display text-[3.5rem] font-light leading-[0.86] tracking-[-0.025em] text-bone sm:text-[5.4rem] lg:text-[6.8rem]">
                The <span className="italic text-brass">Quiet</span>
                <br />
                Floor
              </h1>

              <p className="mt-7 max-w-2xl font-serif text-lg leading-relaxed text-bone/80 sm:text-xl">
                {site.tagline}
              </p>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">{site.promise}</p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href="/story/the-seventh-floor" className="btn btn-brass px-6 py-4">
                  Read chapter one
                  <Icon name="arrowRight" size={15} />
                </Link>
                <Link href="/case" className="btn btn-ghost px-5 py-4">
                  See the exhibits
                </Link>
              </div>

              <div className="mt-12 grid max-w-lg grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-7 sm:grid-cols-4">
                {site.facts.map((fact) => (
                  <div key={fact.label}>
                    <p className="font-display text-3xl leading-none text-brass">{fact.value}</p>
                    <p className="mono-label mt-2 text-[0.55rem]">{fact.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="border-b border-line bg-night-soft">
          <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
            <ContinueReading />
          </div>
        </div>

        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="mono-label text-brass/80">The premises</p>
              <h2 className="mt-5 max-w-xl font-display text-4xl font-light leading-[1.02] text-bone sm:text-5xl">
                A ministry files everything except the truth.
              </h2>
              <div className="mt-6 max-w-xl space-y-4 font-serif text-[1.02rem] leading-relaxed text-bone/75">
                <p>
                  The Archive of Closed Cases occupies the seventh floor of the Ministry of
                  Records: ninety-one years of files, each one a life the department has finished
                  with. Nobody goes up there after six, which is why the Undersecretary chose it.
                </p>
                <p>
                  He was found at twenty minutes to midnight, face down at the bottom of the spiral
                  stair, his watch stopped at nineteen minutes past eleven and his spectacles three
                  floors above his body. The certificate was signed by one o&apos;clock. The word in
                  the memos is <em>misadventure</em>.
                </p>
                <p>
                  You have a letter from the Auditor General, a satchel, and until Thursday. Every
                  closed case in this building would prefer to stay closed.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  href="/story/the-seventh-floor"
                  className="mono-label flex items-center gap-2 text-bone hover:text-brass"
                >
                  <span className="h-px w-6 bg-brass/60" />
                  Begin with the scene report
                </Link>
                <span className="stamp">Do not remove from the building</span>
              </div>
            </div>

            <figure className="frame">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/archive.jpg"
                  alt="Rolling shelves of closed case files in a dim archive, one hanging bulb"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 bg-night/70 px-2 py-1 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-bone/70">
                  Seventh floor · 10 Nov · 08:55
                </span>
              </div>
              <figcaption className="flex items-start justify-between gap-4 px-2 pb-1 pt-3">
                <p className="font-mono text-[0.55rem] uppercase leading-relaxed tracking-[0.14em] text-muted/70">
                  Archive of Closed Cases, photographed for the file
                </p>
                <p className="stamp shrink-0">Exhibit 01</p>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="border-y border-line bg-night-soft">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mono-label text-brass/80">How the file works</p>
                <h2 className="mt-4 font-display text-3xl font-light text-bone sm:text-4xl">
                  Three ways to fall down a stair.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted">
                This is a story you carry. What you read is filed, and what you file is what you
                may bring to the accusation.
              </p>
            </div>

            <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-3">
              {steps.map((step) => (
                <div key={step.n} className="bg-night p-6 sm:p-8">
                  <p className="font-mono text-xs text-brass/70">{step.n}</p>
                  <h3 className="mt-4 font-display text-2xl font-medium text-bone">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mono-label text-brass/80">The file</p>
              <h2 className="mt-4 font-display text-4xl font-light text-bone sm:text-5xl">
                Eight chapters
              </h2>
            </div>
            <Link href="/story" className="btn btn-ghost px-5 py-3">
              All chapters
              <Icon name="arrowRight" size={14} />
            </Link>
          </div>

          <div className="mt-8 border-y border-line">
            {chapters.map((chapter) => (
              <Link
                key={chapter.slug}
                href={`/story/${chapter.slug}`}
                className="group flex items-center gap-5 border-b border-line/70 py-5 last:border-0 transition-colors hover:bg-panel/50 sm:gap-8 sm:px-2"
              >
                <span className="w-6 shrink-0 font-mono text-[0.7rem] text-brass/70">
                  {String(chapter.number).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-medium text-bone transition-colors group-hover:text-brass sm:text-2xl">
                    {chapter.title}
                  </span>
                  <span className="mono-label mt-1 block text-[0.55rem]">{chapter.kicker}</span>
                </span>
                <Icon
                  name="arrowRight"
                  size={16}
                  className="shrink-0 text-muted/60 transition group-hover:translate-x-1 group-hover:text-brass"
                />
              </Link>
            ))}
          </div>
        </section>

        <section className="border-y border-line bg-night-soft">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mono-label text-brass/80">Five alibis</p>
                <h2 className="mt-4 font-display text-4xl font-light text-bone sm:text-5xl">
                  The people on the seventh floor
                </h2>
              </div>
              <Link href="/suspects" className="btn btn-ghost px-5 py-3">
                Read the dossiers
                <Icon name="arrowRight" size={14} />
              </Link>
            </div>

            <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
              {suspects.map((person) => (
                <Link
                  key={person.id}
                  href="/suspects"
                  className="group bg-night p-5 transition-colors hover:bg-panel"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-brass/30 font-display text-base text-brass transition-colors group-hover:border-brass">
                    {person.initials}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-medium leading-tight text-bone">
                    {person.name}
                  </h3>
                  <p className="mono-label mt-2 text-[0.5rem] leading-relaxed">{person.role}</p>
                  <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-muted">
                    {person.alibi}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
          <p className="mono-label text-brass/80">Odile Brandt · Minister of Records</p>
          <blockquote className="mt-7 font-display text-3xl font-light italic leading-[1.25] text-bone sm:text-[2.7rem]">
            &ldquo;The truth is a luxury, and it is paid for by the poor.&rdquo;
          </blockquote>
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted/70">
            Interview, 12 November. The Minister resigned on Friday.
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-8 sm:px-8">
          <div className="relative overflow-hidden border border-line bg-panel px-6 py-14 text-center sm:px-12">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                background:
                  "radial-gradient(60% 100% at 50% 0%, rgba(198,164,99,0.14), transparent 70%)",
              }}
            />
            <div className="relative mx-auto max-w-2xl">
              <p className="mono-label">The audit closes Thursday</p>
              <h2 className="mt-5 font-display text-4xl font-light leading-tight text-bone sm:text-5xl">
                Thirteen exhibits. One hand.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted">
                Start at the seventh floor. The Ministry has already written the ending, and it
                would like you to sign it.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link href="/story/the-seventh-floor" className="btn btn-brass px-6 py-4">
                  Open the file
                  <Icon name="arrowRight" size={15} />
                </Link>
                <Link href="/accuse" className="btn btn-ghost px-5 py-4">
                  I know who did it
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
