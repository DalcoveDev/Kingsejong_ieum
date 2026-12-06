"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { useStore } from "@/lib/store";

const links = [
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "The practice" },
  { href: "/#access", label: "Access" },
  { href: "/safety", label: "Safety" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { me, hydrated } = useStore();

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="dancheong-rule-thin" />
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3 sm:px-8">
        <Logo compact />
        <nav className="ml-auto hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[0.8rem] font-medium text-gray transition hover:text-sejong"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <Link
            href="/demo"
            className="hidden rounded-full border border-line bg-white/70 px-4 py-2 text-[0.78rem] font-semibold text-ink transition hover:border-sejong/40 hover:text-sejong sm:inline-flex"
          >
            Try the demo
          </Link>
          <Link
            href={hydrated && me ? "/home" : "/onboarding"}
            className="inline-flex items-center gap-1.5 rounded-full bg-sejong px-4 py-2 text-[0.78rem] font-semibold text-white transition hover:bg-indigo"
          >
            {hydrated && me ? "Open app" : "Start free"}
            <Icon name="arrowRight" size={13} />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <Icon name={open ? "x" : "menu"} size={17} />
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-paper px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-gray hover:bg-white hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/demo"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-xl bg-sejong-tint px-3 py-2.5 text-sm font-semibold text-sejong"
            >
              Try the demo as Aline
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
