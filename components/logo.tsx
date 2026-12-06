import Link from "next/link";

/**
 * The official King Sejong Institute Foundation mark.
 * The asset lives in public/brand and is reproduced without alteration.
 */
export function OfficialLogo({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/ksif-logo.svg"
      alt="King Sejong Institute Foundation"
      className={`${className} object-contain`}
    />
  );
}

export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-xl border border-line bg-white/80 ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/ksif-symbol.svg"
        alt=""
        aria-hidden="true"
        className="h-[74%] w-[74%] object-contain"
      />
    </span>
  );
}

export function Logo({
  href = "/",
  compact = false,
  stacked = false,
  className = "",
}: {
  href?: string;
  compact?: boolean;
  stacked?: boolean;
  className?: string;
}) {
  const official = (
    <OfficialLogo className={compact ? "h-8 w-auto" : "h-9 w-auto sm:h-10"} />
  );

  if (stacked) {
    return (
      <Link
        href={href}
        className={`group flex flex-col gap-2.5 ${className}`}
        aria-label="Sejong Ieum home"
      >
        {official}
        <span className="flex items-baseline gap-2">
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            Sejong Ieum
          </span>
          <span className="font-korean text-[0.6rem] tracking-[0.16em] text-muted">세종 이음</span>
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={`group flex items-center gap-2.5 ${className}`}
      aria-label="Sejong Ieum home"
    >
      {official}
      <span className="hidden h-7 w-px bg-line sm:block" />
      <span className="hidden flex-col leading-none sm:flex">
        <span
          className={`font-display font-semibold tracking-tight text-ink ${
            compact ? "text-lg" : "text-xl"
          }`}
        >
          Sejong Ieum
        </span>
        <span className="mt-1 font-korean text-[0.62rem] tracking-[0.18em] text-muted">
          세종 이음
        </span>
      </span>
    </Link>
  );
}
