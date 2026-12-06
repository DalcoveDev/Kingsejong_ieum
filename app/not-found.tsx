import Link from "next/link";
import { Seal } from "@/components/seal";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-5 py-20 text-center">
      <Seal className="h-12 w-12 text-brass" />
      <p className="mono-label mt-6 text-brass/80">Case 41-K · No such folio</p>
      <h1 className="mt-4 font-display text-5xl font-light text-bone">
        The page is not in this file.
      </h1>
      <p className="mt-4 max-w-md font-serif text-[0.95rem] leading-relaxed text-muted">
        The archive keeps ninety-one years of paper and still loses things. Return to the seventh
        floor, or open the case board and see what has been filed.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/story/the-seventh-floor" className="btn btn-brass px-5 py-3">
          Chapter one
        </Link>
        <Link href="/case" className="btn btn-ghost px-5 py-3">
          The exhibits
        </Link>
      </div>
    </main>
  );
}
