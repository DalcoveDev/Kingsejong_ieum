import { chapters, type Evidence } from "@/lib/story";

const tagLabel: Record<Evidence["tag"], string> = {
  document: "Document",
  physical: "Physical",
  testimony: "Testimony",
};

const tagColor: Record<Evidence["tag"], string> = {
  document: "text-brass border-brass/40",
  physical: "text-oxblood border-oxblood/50",
  testimony: "text-bone/70 border-bone/25",
};

function chapterNumber(slug: string) {
  const chapter = chapters.find((item) => item.slug === slug);
  return chapter ? String(chapter.number).padStart(2, "0") : "—";
}

export function EvidenceCard({
  item,
  sealed = false,
}: {
  item: Evidence;
  sealed?: boolean;
}) {
  if (sealed) {
    return (
      <article className="relative border border-dashed border-line bg-night-soft/60 p-5">
        <div className="flex items-start justify-between gap-3">
          <span className="mono-label text-muted/50">{item.code}</span>
          <span className="mono-label text-muted/40">Sealed</span>
        </div>
        <div className="mt-5 space-y-2">
          <span className="redact h-3 w-3/4" />
          <span className="redact h-2 w-full opacity-60" />
          <span className="redact h-2 w-5/6 opacity-60" />
        </div>
        <p className="mono-label mt-6 text-[0.5rem] text-muted/50">
          Filed in chapter {chapterNumber(item.chapter)}
        </p>
      </article>
    );
  }

  return (
    <article className="group relative flex h-full flex-col border border-line bg-panel p-5 transition-colors hover:border-brass-deep/70">
      <div className="flex items-start justify-between gap-3">
        <span className="mono-label text-brass/90">{item.code}</span>
        <span
          className={`mono-label border px-1.5 py-0.5 text-[0.5rem] ${tagColor[item.tag]}`}
        >
          {tagLabel[item.tag]}
        </span>
      </div>
      <h3 className="mt-3 font-display text-[1.35rem] font-semibold leading-tight text-bone">
        {item.title}
      </h3>
      <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted/60">
        {item.source}
      </p>
      <p className="mt-4 font-serif text-[0.95rem] leading-relaxed text-bone/80">{item.body}</p>
      <div className="mt-5 border-l border-brass/50 pl-3.5">
        <p className="mono-label text-[0.5rem] text-brass/80">What it means</p>
        <p className="mt-1.5 font-serif text-sm leading-relaxed text-bone/65">{item.means}</p>
      </div>
    </article>
  );
}
