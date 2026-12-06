import Link from "next/link";
import { Seal } from "@/components/seal";

const columns = [
  {
    title: "The case",
    links: [
      { href: "/story", label: "Eight chapters" },
      { href: "/case", label: "The exhibits" },
      { href: "/suspects", label: "The suspects" },
      { href: "/timeline", label: "The ninth of November" },
    ],
  },
  {
    title: "The file",
    links: [
      { href: "/story/the-seventh-floor", label: "Start at chapter one" },
      { href: "/accuse", label: "Name the hand" },
      { href: "/case", label: "Case board 41-K" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-night-soft">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Seal className="h-8 w-8 text-brass" />
              <div className="leading-none">
                <p className="font-display text-xl font-semibold text-bone">The Quiet Floor</p>
                <p className="mono-label mt-1.5 text-[0.5rem]">Ministry of Records · File 41-K</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              An interactive murder mystery, told in eight chapters and thirteen exhibits. Read,
              collect, and accuse — the file remembers what you have seen.
            </p>
            <p className="mt-5 max-w-sm text-xs leading-relaxed text-muted/60">
              A work of fiction. The Ministry of Records, the Kestrel Quarter, and every person in
              this file are invented. Any resemblance to a real ministry is the point.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <p className="mono-label text-brass/80">{column.title}</p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="link-underline text-sm text-bone/75 transition-colors hover:text-bone"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[0.7rem] text-muted/60 sm:flex-row sm:items-center sm:justify-between">
          <span>© 1996 Ministry of Records. Extracts reproduced for the Auditor General.</span>
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em]">
            Cases closed: 1,204,881 · Reopened: 1
          </span>
        </div>
      </div>
    </footer>
  );
}
