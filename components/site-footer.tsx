import Link from "next/link";
import { Logo } from "@/components/logo";

const columns = [
  {
    title: "The practice",
    links: [
      { href: "/#how", label: "How it works" },
      { href: "/#features", label: "Five core features" },
      { href: "/#access", label: "Roles and KSI spaces" },
      { href: "/onboarding", label: "Build your passport" },
    ],
  },
  {
    title: "The spaces",
    links: [
      { href: "/demo", label: "Open the demo" },
      { href: "/sessions", label: "Culture sessions" },
      { href: "/community", label: "Community board" },
      { href: "/practice", label: "Daily practice" },
    ],
  },
  {
    title: "Trust",
    links: [
      { href: "/safety", label: "Safety and rules" },
      { href: "/safety#minors", label: "Under 18" },
      { href: "/safety#privacy", label: "Privacy" },
      { href: "/safety#report", label: "Report and block" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper-2/60">
      <div className="dancheong-rule" />
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo stacked />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-gray">
              One real conversation a week, kind corrections, and a practice habit that keeps
              going after the call ends.
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted">
              For current King Sejong Institute learners and verified buddies. Free, no ads, no
              paywall, no paid API needed for this demo.
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-ink uppercase">
                {column.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-[0.82rem] leading-relaxed text-gray transition hover:text-sejong"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[0.7rem] leading-relaxed text-muted sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-2xl">
            © 2026 Sejong Ieum (working title). An independent practice layer built on the King
            Sejong Institute curriculum. The King Sejong Institute Foundation name and logo are
            trademarks of KSIF and remain its property; they appear here at the project owner&apos;s
            direction. Unless separately agreed in writing, this is not an official KSIF service.
            Korean language names and cultural references are used respectfully.
          </p>
          <p className="shrink-0 font-medium tracking-[0.1em] text-gray uppercase">
            Made for practice, not for sale
          </p>
        </div>
      </div>
    </footer>
  );
}
