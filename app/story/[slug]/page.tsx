import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChapterFooter } from "@/components/chapter-footer";
import { Icon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  chapters,
  chapterBySlug,
  chapterIndex,
  evidenceForChapter,
  site,
} from "@/lib/story";

type ChapterPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return chapters.map((chapter) => ({ slug: chapter.slug }));
}

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const { slug } = await params;
  const chapter = chapterBySlug(slug);
  if (!chapter) return { title: "Chapter not found — The Quiet Floor" };
  return {
    title: `${chapter.title} — The Quiet Floor`,
    description: chapter.standfirst,
  };
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { slug } = await params;
  const chapter = chapterBySlug(slug);
  if (!chapter) notFound();

  const index = chapterIndex(slug);
  const previous = index > 0 ? chapters[index - 1] : undefined;
  const next = index < chapters.length - 1 ? chapters[index + 1] : undefined;
  const exhibits = evidenceForChapter(slug);

  return (
    <div>
      <SiteHeader />

      <main className="mx-auto max-w-4xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/story"
            className="mono-label flex items-center gap-2 hover:text-bone"
          >
            <Icon name="arrowLeft" size={12} />
            All chapters
          </Link>
          <p className="mono-label text-brass/80">
            Chapter {String(chapter.number).padStart(2, "0")} of{" "}
            {String(chapters.length).padStart(2, "0")}
          </p>
        </div>

        <header className="mt-8 max-w-3xl">
          <p className="mono-label">{chapter.kicker}</p>
          <h1 className="mt-4 font-display text-5xl font-light leading-[0.94] tracking-[-0.01em] text-bone sm:text-6xl">
            {chapter.title}
          </h1>
          <p className="mt-5 border-l border-brass/50 pl-5 font-serif text-lg leading-relaxed text-bone/70">
            {chapter.standfirst}
          </p>
        </header>

        {chapter.image && (
          <figure className="frame mt-10">
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src={chapter.image.src}
                alt={chapter.image.alt}
                fill
                sizes="(min-width: 1024px) 56rem, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/60 to-transparent" />
            </div>
            <figcaption className="px-2 pb-1 pt-3 font-mono text-[0.55rem] uppercase leading-relaxed tracking-[0.14em] text-muted/70">
              {chapter.image.caption}
            </figcaption>
          </figure>
        )}

        <article className="paper mx-auto mt-10 max-w-[47rem] shadow-[0_40px_90px_-50px_rgba(0,0,0,0.95)]">
          <div className="flex items-center justify-between gap-4 border-b border-[#c3b79b] px-6 py-3 sm:px-12">
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-ink/50">
              {site.ministry} · Closed cases
            </p>
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-ink/50">
              Folio 41-K · p. {String(chapter.number).padStart(2, "0")}
            </p>
          </div>

          <div className="px-6 py-9 sm:px-12 sm:py-12">
            <div className="space-y-5 font-serif text-[1.04rem] leading-[1.85] text-ink/90">
              {chapter.paragraphs.map((paragraph, paragraphIndex) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className={paragraphIndex === 0 ? "drop-cap" : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {chapter.exhibit && (
              <figure className="mt-9 border border-[#c3b79b] bg-[#ded2b8]/70 p-4 sm:p-5">
                <figcaption className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-ink/55">
                  {chapter.exhibit.label}
                </figcaption>
                <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-ink/40">
                  {chapter.exhibit.meta}
                </p>
                <div className="mt-3 space-y-1.5 border-t border-ink/10 pt-3 font-mono text-[0.68rem] leading-relaxed text-ink/80 sm:text-[0.72rem]">
                  {chapter.exhibit.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </figure>
            )}

            {chapter.closing && (
              <p className="mt-9 border-t border-ink/15 pt-6 font-serif text-[0.95rem] italic leading-relaxed text-ink/60">
                {chapter.closing}
              </p>
            )}

            <div className="mt-8 flex items-center justify-between border-t border-ink/10 pt-4">
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-ink/35">
                {site.ministry} · do not remove from the building
              </p>
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-ink/35">
                {String(chapter.number).padStart(2, "0")} / 08
              </p>
            </div>
          </div>
        </article>

        <ChapterFooter
          chapter={chapter}
          exhibits={exhibits}
          previous={previous}
          next={next}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
