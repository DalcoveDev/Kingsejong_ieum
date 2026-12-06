"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Seal } from "@/components/seal";
import { useCase } from "@/lib/case-state";
import { chapters } from "@/lib/story";

const links = [
  { href: "/story", label: "Story" },
  { href: "/case", label: "Exhibits" },
  { href: "/suspects", label: "Suspects" },
  { href: "/timeline", label: "Timeline" },
  { href: "/accuse", label: "Accuse" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { read, hydrated } = useCase();
  const done = hydrated
    ? read.filter((slug) => chapters.some((chapter) => chapter.slug === slug)).length
    : 0;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-night/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3.5 sm:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label="The Quiet Floor, home">
          <Seal className="h-9 w-9 shrink-0 text-brass transition-colors group-hover:text-bone" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.3rem] font-semibold tracking-tight text-bone">
              The Quiet Floor
            </span>
            <span className="mono-label mt-1 text-[0.5rem]">
              Ministry of Records · File 41-K
            </span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-6 md:flex">
          {links.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`mono-label transition-colors hover:text-bone ${
                  active ? "text-brass" : ""
                }`}
              >
                {link.label}
                <span
                  className={`ml-1 inline-block h-px w-0 bg-brass align-middle transition-all duration-300 ${
                    active ? "w-4" : ""
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-4 md:ml-0">
          <span className="mono-label hidden sm:inline">
            {String(done).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
          </span>
          <Link href="/story" className="btn btn-ghost px-4 py-2.5">
            {done > 0 ? "Continue" : "Begin"}
          </Link>
        </div>
      </div>

      <nav className="scrollbar-thin flex items-center gap-5 overflow-x-auto border-t border-line-soft px-5 py-2.5 md:hidden">
        {links.map((link) => {
          const active = isActive(pathname, link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`mono-label shrink-0 transition-colors ${
                active ? "text-brass" : "hover:text-bone"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
        <span className="mono-label ml-auto shrink-0 text-brass/70">
          {String(done).padStart(2, "0")}/{String(chapters.length).padStart(2, "0")}
        </span>
      </nav>
    </header>
  );
}
