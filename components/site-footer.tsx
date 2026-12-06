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
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-gray">
              One real conversation a week, kind corrections, and a practice habit that keeps
              going after the call ends.
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted">
              Free for learners and buddies. No ads, no paywall, no paid API needed for this demo.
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
            © 2026 Sejong Ieum (working title). An independent project inspired by the King Sejong
            Institute identity. Not affiliated with or endorsed by KSIF. Korean language names and
            cultural references are used respectfully.
          </p>
          <p className="shrink-0 font-medium tracking-[0.1em] text-gray uppercase">
            Made for practice, not for sale
          </p>
        </div>
      </div>
    </footer>
  );
}
