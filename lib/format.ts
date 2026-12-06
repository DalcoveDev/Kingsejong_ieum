const DAY = 86_400_000;

export function addDays(date: Date, days: number) {
  return new Date(date.getTime() + days * DAY);
}

export function addMinutes(date: Date, minutes: number) {
  return new Date(date.getTime() + minutes * 60_000);
}

export function isoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function isoAt(days: number, hour: number, minute = 0) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

export function formatDate(
  iso: string,
  options: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short" },
  timeZone?: string,
) {
  return new Intl.DateTimeFormat("en-GB", { ...options, timeZone }).format(new Date(iso));
}

export function formatTime(iso: string, timeZone?: string) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone,
  }).format(new Date(iso));
}

export function formatDateTime(iso: string, timeZone?: string) {
  return `${formatDate(iso, { weekday: "short", day: "numeric", month: "short" }, timeZone)} · ${formatTime(iso, timeZone)}`;
}

export function timeInZone(iso: string, timeZone: string) {
  return formatTime(iso, timeZone);
}

export function relativeDay(iso: string) {
  const target = new Date(iso);
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const targetStart = new Date(target.getFullYear(), target.getMonth(), target.getDate());
  const diff = Math.round((targetStart.getTime() - start.getTime()) / DAY);
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  if (diff === -1) return "Yesterday";
  if (diff > 1 && diff < 7) return `In ${diff} days`;
  if (diff < -1 && diff > -7) return `${Math.abs(diff)} days ago`;
  return formatDate(iso, { day: "numeric", month: "short" });
}

export function daysUntil(iso: string) {
  const target = new Date(iso);
  const now = new Date();
  return Math.ceil((target.getTime() - now.getTime()) / DAY);
}

export function isPast(iso: string) {
  return new Date(iso).getTime() < Date.now();
}

export function isToday(iso: string) {
  const d = new Date(iso);
  const n = new Date();
  return (
    d.getFullYear() === n.getFullYear() &&
    d.getMonth() === n.getMonth() &&
    d.getDate() === n.getDate()
  );
}

export function timeAgo(iso: string) {
  const diff = Math.max(0, Date.now() - new Date(iso).getTime());
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(iso, { day: "numeric", month: "short" });
}

export function formatDuration(seconds: number) {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function currentTerm(): { start: string; end: string } {
  const now = new Date();
  const start = new Date(now);
  start.setMonth(start.getMonth() - 2, 1);
  const end = new Date(now);
  end.setMonth(end.getMonth() + 1, 18);
  return { start: isoDate(start), end: isoDate(end) };
}

export function dateIsWithin(isoStart: string, isoEnd: string, date = new Date()) {
  const today = isoDate(date);
  return today >= isoStart && today <= isoEnd;
}

export const availabilitySlots = [
  "Weekday mornings",
  "Weekday afternoons",
  "Weekday evenings",
  "Saturday morning",
  "Saturday evening",
  "Sunday morning",
  "Sunday evening",
] as const;

export const interestOptions = [
  "K-pop",
  "K-drama",
  "Cooking",
  "History",
  "Travel",
  "Books",
  "Football",
  "Photography",
  "Music",
  "Language exchange",
  "Business Korean",
  "TOPIK",
] as const;

export function kstAndCat(iso: string) {
  return {
    kst: timeInZone(iso, "Asia/Seoul"),
    cat: timeInZone(iso, "Africa/Kigali"),
  };
}
