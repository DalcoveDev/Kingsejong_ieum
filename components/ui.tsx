import type { ReactNode } from "react";

const badgeTones: Record<string, string> = {
  blue: "bg-sejong-tint text-sejong border-[#C9D9EC]",
  red: "bg-red-tint text-red border-[#E8C9D1]",
  green: "bg-jade-tint text-jade border-[#C9E0D3]",
  gold: "bg-ochre-tint text-ochre-deep border-[#E9D7AE]",
  celadon: "bg-celadon-tint text-jade-deep border-[#C9DCD0]",
  plum: "bg-plum-tint text-plum border-[#DEC9D6]",
  gray: "bg-paper-2 text-gray border-line",
  outline: "bg-transparent text-gray border-line",
};

export function Badge({
  children,
  tone = "gray",
  className = "",
}: {
  children: ReactNode;
  tone?: keyof typeof badgeTones;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.62rem] font-medium tracking-[0.08em] uppercase ${badgeTones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function ProgressBar({
  value,
  tone = "blue",
  className = "",
}: {
  value: number;
  tone?: "blue" | "red" | "green";
  className?: string;
}) {
  const fill = tone === "red" ? "bg-red" : tone === "green" ? "bg-jade" : "bg-sejong";
  return (
    <div className={`h-1.5 w-full overflow-hidden rounded-full bg-line/70 ${className}`}>
      <div
        className={`h-full rounded-full transition-all duration-500 ${fill}`}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-6 ${
        align === "center" ? "flex-col items-center text-center" : ""
      }`}
    >
      <div className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-3 font-display text-3xl leading-[1.08] tracking-[-0.015em] text-ink sm:text-[2.6rem]">
          {title}
        </h2>
        {lead && <p className="mt-4 text-[0.98rem] leading-relaxed text-gray">{lead}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Stat({
  value,
  label,
  hint,
  tone = "blue",
}: {
  value: ReactNode;
  label: string;
  hint?: string;
  tone?: "blue" | "red" | "gold" | "jade";
}) {
  const top = {
    blue: "border-t-sejong",
    red: "border-t-red",
    gold: "border-t-ochre",
    jade: "border-t-jade",
  }[tone];
  return (
    <div className={`rounded-2xl border border-t-2 border-line bg-white/60 p-4 ${top}`}>
      <p className="font-display text-3xl leading-none text-ink">{value}</p>
      <p className="mt-2 text-[0.7rem] font-medium tracking-[0.12em] text-gray uppercase">{label}</p>
      {hint && <p className="mt-2 text-xs leading-relaxed text-muted">{hint}</p>}
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  body,
  action,
}: {
  icon?: ReactNode;
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-white/50 px-6 py-10 text-center">
      {icon && <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-paper-2 text-sejong">{icon}</div>}
      <h3 className="mt-4 font-display text-xl text-ink">{title}</h3>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-gray">{body}</p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

export function RoleBadge({ role }: { role: string }) {
  const map: Record<string, { tone: keyof typeof badgeTones; label: string }> = {
    learner: { tone: "blue", label: "Learner" },
    buddy: { tone: "red", label: "Buddy" },
    moderator: { tone: "gold", label: "Moderator" },
    admin: { tone: "gray", label: "Admin" },
  };
  const item = map[role] ?? { tone: "gray" as const, label: role };
  return <Badge tone={item.tone}>{item.label}</Badge>;
}

export function Divider({ className = "" }: { className?: string }) {
  return <div className={`h-px w-full bg-line ${className}`} />;
}
