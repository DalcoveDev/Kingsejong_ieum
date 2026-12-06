export function Seal({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
      <circle cx="24" cy="24" r="17.2" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M24 6.8v3.4M24 37.8v3.4M6.8 24h3.4M37.8 24h3.4M11.9 11.9l2.4 2.4M33.7 33.7l2.4 2.4M36.1 11.9l-2.4 2.4M14.3 33.7l-2.4 2.4"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.55"
      />
      <circle cx="24" cy="21.6" r="3.4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M24 25v6.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M24 31.2l1.6-1.9M24 31.2l-1.6-1.9" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}
