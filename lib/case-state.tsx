"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { chapters, evidence } from "@/lib/story";

export type Accusation = {
  suspect: string;
  proof: string;
  correct: boolean;
} | null;

type Snapshot = {
  read: string[];
  accusation: Accusation;
};

type CaseContextValue = {
  hydrated: boolean;
  read: string[];
  accusation: Accusation;
  filed: string[];
  chaptersRead: number;
  markRead: (slug: string) => void;
  setAccusation: (accusation: Accusation) => void;
  clearAccusation: () => void;
  resetCase: () => void;
};

const STORAGE_KEY = "quiet-floor.case.v1";
const EMPTY: Snapshot = { read: [], accusation: null };

const CaseContext = createContext<CaseContextValue | null>(null);

function parseSnapshot(raw: string | null): Snapshot {
  if (!raw) return EMPTY;
  try {
    const parsed = JSON.parse(raw) as Partial<Snapshot>;
    const read = Array.isArray(parsed.read)
      ? parsed.read.filter(
          (slug): slug is string =>
            typeof slug === "string" && chapters.some((chapter) => chapter.slug === slug),
        )
      : [];
    const accusation =
      parsed.accusation &&
      typeof parsed.accusation.suspect === "string" &&
      typeof parsed.accusation.proof === "string"
        ? {
            suspect: parsed.accusation.suspect,
            proof: parsed.accusation.proof,
            correct: Boolean(parsed.accusation.correct),
          }
        : null;
    return { read, accusation };
  } catch {
    return EMPTY;
  }
}

export function CaseProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<Snapshot>(EMPTY);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setSnapshot(parseSnapshot(window.localStorage.getItem(STORAGE_KEY)));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      /* storage disabled — the case simply will not persist */
    }
  }, [snapshot, hydrated]);

  const markRead = useCallback((slug: string) => {
    setSnapshot((current) =>
      current.read.includes(slug) ? current : { ...current, read: [...current.read, slug] },
    );
  }, []);

  const setAccusation = useCallback((accusation: Accusation) => {
    setSnapshot((current) => ({ ...current, accusation }));
  }, []);

  const clearAccusation = useCallback(() => {
    setSnapshot((current) => ({ ...current, accusation: null }));
  }, []);

  const resetCase = useCallback(() => {
    setSnapshot(EMPTY);
  }, []);

  const value = useMemo<CaseContextValue>(() => {
    const read = snapshot.read;
    return {
      hydrated,
      read,
      accusation: snapshot.accusation,
      filed: evidence.filter((item) => read.includes(item.chapter)).map((item) => item.id),
      chaptersRead: read.length,
      markRead,
      setAccusation,
      clearAccusation,
      resetCase,
    };
  }, [snapshot, hydrated, markRead, setAccusation, clearAccusation, resetCase]);

  return <CaseContext.Provider value={value}>{children}</CaseContext.Provider>;
}

export function useCase() {
  const context = useContext(CaseContext);
  if (!context) throw new Error("useCase must be used inside CaseProvider");
  return context;
}
