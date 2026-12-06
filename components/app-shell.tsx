"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Avatar } from "@/components/avatar";
import { Icon, type IconName } from "@/components/icons";
import { Logo, LogoMark } from "@/components/logo";
import { useStore } from "@/lib/store";

const nav: { href: string; label: string; icon: IconName }[] = [
  { href: "/home", label: "Home", icon: "home" },
  { href: "/chat", label: "Conversation", icon: "chat" },
  { href: "/practice", label: "Practice", icon: "cards" },
  { href: "/sessions", label: "Sessions", icon: "calendar" },
  { href: "/community", label: "Community", icon: "users" },
  { href: "/notebook", label: "Notebook", icon: "book" },
  { href: "/passport", label: "Passport", icon: "id" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { hydrated, me, partner, dueCount } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (hydrated && !me) router.replace("/onboarding");
  }, [hydrated, me, router]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  if (!hydrated || !me) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper px-6">
        <div className="text-center">
          <LogoMark className="mx-auto h-14 w-14 animate-pulse" />
          <p className="mt-5 font-display text-xl text-ink">Opening your passport…</p>
          <p className="mt-2 text-sm text-gray">A local demo account, no sign-up required.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-line bg-white/55 px-5 py-6 lg:flex">
        <Logo compact stacked />
        <div className="dancheong-rule-thin mt-5" />

        <nav className="mt-5 space-y-1">
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.83rem] font-medium transition ${
                  active
                    ? "bg-indigo text-white shadow-[0_8px_20px_-12px_rgba(14,42,79,0.9)]"
                    : "text-gray hover:bg-white hover:text-ink"
                }`}
              >
                <Icon name={item.icon} size={17} />
                <span className="flex-1">{item.label}</span>
                {item.href === "/practice" && dueCount > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[0.6rem] font-semibold ${
                      active ? "bg-ochre text-indigo-deep" : "bg-red/10 text-red"
                    }`}
                  >
                    {dueCount}
                  </span>
                )}
                {active && <span className="h-1.5 w-1.5 rounded-full bg-ochre" />}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3">
          <div className="rounded-2xl border border-line bg-paper-2/70 p-4">
            <p className="text-[0.62rem] font-semibold tracking-[0.14em] text-muted uppercase">
              This week&apos;s match
            </p>
            <div className="mt-3 flex items-center gap-3">
              {partner ? (
                <Avatar profile={partner} size="sm" />
              ) : (
                <span className="h-9 w-9 rounded-full bg-line" />
              )}
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{partner?.name ?? "Matching…"}</p>
                <p className="text-[0.68rem] text-muted">
                  {partner?.city ?? "A buddy in Seoul"} · Level {partner?.level ?? "—"}
                </p>
              </div>
            </div>
            <Link
              href="/chat"
              className="mt-3 flex items-center justify-between rounded-xl bg-white px-3 py-2 text-[0.72rem] font-semibold text-sejong transition hover:bg-sejong-tint"
            >
              Open conversation
              <Icon name="arrowRight" size={13} />
            </Link>
          </div>

          <Link
            href="/passport"
            className="flex items-center gap-3 rounded-2xl border border-line bg-white/60 p-3 transition hover:border-sejong/30"
          >
            <Avatar profile={me} size="sm" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-ink">{me.name}</span>
              <span className="block text-[0.65rem] text-muted capitalize">
                {me.accountRole} · Level {me.level}
              </span>
            </span>
            <Icon name="chevronRight" size={14} className="text-muted" />
          </Link>

          <Link
            href="/safety"
            className="flex items-center gap-2 px-2 text-[0.7rem] font-medium text-muted transition hover:text-ink"
          >
            <Icon name="shield" size={13} /> Safety & rules
          </Link>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-line bg-paper/90 px-4 py-3 backdrop-blur-md lg:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink"
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? "x" : "menu"} size={17} />
          </button>
          <Logo compact className="origin-left scale-95" />
          <Link href="/passport" className="ml-auto">
            <Avatar profile={me} size="sm" />
          </Link>
        </header>

        {menuOpen && (
          <div className="fixed inset-x-0 top-[57px] z-40 border-b border-line bg-paper px-4 py-4 shadow-xl lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-[0.8rem] font-medium ${
                    isActive(pathname, item.href)
                      ? "border-indigo bg-indigo text-white"
                      : "border-line bg-white text-gray"
                  }`}
                >
                  <Icon name={item.icon} size={15} />
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between rounded-xl bg-paper-2 px-3 py-2.5">
              <span className="text-xs text-gray">
                {me.name} · {partner?.name ?? "Matching"}
              </span>
              <Link href="/passport" className="text-xs font-semibold text-sejong">
                Switch demo
              </Link>
            </div>
          </div>
        )}

        <main className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6 sm:pt-8 lg:px-8 lg:pb-14">
          {children}
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-md items-center justify-around px-2 py-2">
          {nav.slice(0, 5).map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-w-0 flex-1 flex-col items-center gap-1 rounded-xl px-1 py-1.5 text-[0.58rem] font-medium ${
                  active ? "text-indigo" : "text-muted"
                }`}
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full ${
                    active ? "bg-indigo-tint" : ""
                  }`}
                >
                  <Icon name={item.icon} size={17} />
                </span>
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
