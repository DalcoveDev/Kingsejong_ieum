"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LogoMark } from "@/components/logo";
import { useStore } from "@/lib/store";

export default function DemoPage() {
  const router = useRouter();
  const { loadDemo } = useStore();

  useEffect(() => {
    loadDemo();
    const timer = window.setTimeout(() => router.replace("/home"), 550);
    return () => window.clearTimeout(timer);
    // Intentionally runs once: loadDemo resets the local demo snapshot.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-6 py-16">
      <div className="w-full max-w-md text-center">
        <LogoMark className="mx-auto h-16 w-16 animate-soft-pulse" />
        <p className="eyebrow mt-7">Demo · One-tap sign in</p>
        <h1 className="mt-4 font-display text-3xl leading-tight text-ink">
          Opening Aline’s passport…
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-gray">
          A level-2 learner in Kigali, matched with Jiwon in Seoul. The weekly match, the seeded
          correction and the practice deck are loading from local storage.
        </p>
        <div className="mx-auto mt-7 h-1 w-44 overflow-hidden rounded-full bg-line">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-sejong" />
        </div>
        <p className="mt-6 text-xs text-muted">
          If the redirect does not happen,{" "}
          <Link href="/home" className="font-semibold text-sejong underline">
            open the app
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
