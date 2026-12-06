import Link from "next/link";
import { LogoMark } from "@/components/logo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <div>
      <SiteHeader />
      <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-5 py-20 text-center">
        <LogoMark className="h-14 w-14" />
        <p className="eyebrow mt-6">404 · Page not found</p>
        <h1 className="mt-4 font-display text-4xl text-ink sm:text-5xl">
          This page is not in the passport.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-gray">
          It may have moved, or the link was typed by hand. Return to the practice, or start with
          the demo.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <Link href="/" className="btn btn-primary">
            Back home
          </Link>
          <Link href="/demo" className="btn btn-secondary">
            Try the demo
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
