import type { Flashcard, Rating } from "@/lib/types";

const DAY = 86_400_000;
const MINUTE = 60_000;

export function isDue(card: Flashcard, now = new Date()) {
  return new Date(card.due).getTime() <= now.getTime();
}

export function dueCards(cards: Flashcard[], now = new Date()) {
  return cards.filter((card) => isDue(card, now));
}

export function reviewCard(card: Flashcard, rating: Rating, now = new Date()): Flashcard {
  let interval = card.interval;
  let ease = card.ease;
  let lapses = card.lapses;

  if (rating === "again") {
    interval = 0;
    ease = Math.max(1.3, ease - 0.2);
    lapses += 1;
  } else if (rating === "hard") {
    interval = Math.max(1, interval * 1.2);
    ease = Math.max(1.3, ease - 0.15);
  } else if (rating === "good") {
    interval = interval < 1 ? 1 : interval * ease;
  } else {
    interval = Math.max(4, interval * ease * 1.3);
    ease = Math.min(3, ease + 0.15);
  }

  const due =
    rating === "again"
      ? new Date(now.getTime() + 10 * MINUTE)
      : new Date(now.getTime() + Math.max(1, Math.round(interval)) * DAY);

  return {
    ...card,
    interval: rating === "again" ? 0 : Math.round(interval),
    ease: Number(ease.toFixed(2)),
    lapses,
    reps: card.reps + 1,
    due: due.toISOString(),
  };
}

export function nextIntervalLabel(card: Flashcard, rating: Rating) {
  if (rating === "again") return "10 min";
  if (rating === "hard") return `${Math.max(1, Math.round(card.interval * 1.2))} d`;
  if (rating === "good") return `${Math.max(1, Math.round(card.interval < 1 ? 1 : card.interval * card.ease))} d`;
  return `${Math.max(4, Math.round(card.interval * card.ease * 1.3))} d`;
}
