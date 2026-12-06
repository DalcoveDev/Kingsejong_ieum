import Link from "next/link";

export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      role="img"
    >
      <rect width="48" height="48" rx="12" fill="#004C97" />
      <circle cx="24" cy="20" r="7.5" fill="none" stroke="#FAF7F2" strokeWidth="2.6" />
      <path
        d="M15.5 9.5h17"
        stroke="#FAF7F2"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M24 29.5 16.5 40M24 29.5 31.5 40"
        stroke="#FAF7F2"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="37" cy="37" r="3" fill="#8A1538" />
    </svg>
  );
}

export function Logo({
  href = "/",
  compact = false,
  className = "",
}: {
  href?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={`group flex items-center gap-3 ${className}`} aria-label="Sejong Ieum home">
      <LogoMark className={compact ? "h-8 w-8" : "h-10 w-10"} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-tight text-ink ${
            compact ? "text-lg" : "text-xl"
          }`}
        >
          Sejong Ieum
        </span>
        <span className="mt-1 font-korean text-[0.65rem] tracking-[0.18em] text-muted">
          세종 이음
        </span>
      </span>
    </Link>
  );
}
