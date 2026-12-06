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
import { demoData, demoProfiles } from "@/lib/data";
import { dateIsWithin, isoDate } from "@/lib/format";
import { isDue, reviewCard as scheduleCard } from "@/lib/srs";
import { translateKoToEn, translateText } from "@/lib/translate";
import type {
  AppData,
  Correction,
  CorrectionTag,
  Flashcard,
  Post,
  PreviewMode,
  Profile,
  Rating,
  Report,
  Session,
  StoreSnapshot,
} from "@/lib/types";

const STORAGE_KEY = "sejong-ieum.v1";

function cloneData(data: AppData): AppData {
  return {
    messages: data.messages.map((message) => ({ ...message })),
    corrections: data.corrections.map((correction) => ({ ...correction })),
    sessions: data.sessions.map((session) => ({
      ...session,
      attendees: [...session.attendees],
    })),
    posts: data.posts.map((post) => ({
      ...post,
      likes: [...post.likes],
      comments: post.comments.map((comment) => ({ ...comment })),
      correction: post.correction ? { ...post.correction } : undefined,
    })),
    cards: data.cards.map((card) => ({ ...card })),
    reports: data.reports.map((report) => ({ ...report })),
  };
}

function seedSnapshot(active: string | null = null): StoreSnapshot {
  return {
    profiles: demoProfiles.map((profile) => ({
      ...profile,
      interests: [...profile.interests],
      availability: [...profile.availability],
      blockedIds: [...profile.blockedIds],
      reportedIds: [...profile.reportedIds],
    })),
    activeProfileId: active,
    preview: "role",
    data: cloneData(demoData),
    streak: 6,
    lastActiveDate: isoDate(new Date()),
  };
}

function isProfile(value: unknown): value is Profile {
  if (!value || typeof value !== "object") return false;
  const profile = value as Partial<Profile>;
  return (
    typeof profile.id === "string" &&
    typeof profile.name === "string" &&
    typeof profile.accountRole === "string" &&
    Array.isArray(profile.interests) &&
    Array.isArray(profile.availability)
  );
}

function parseSnapshot(raw: string | null): StoreSnapshot | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<StoreSnapshot>;
    if (!Array.isArray(parsed.profiles) || !parsed.profiles.every(isProfile)) return null;
    if (!parsed.data || !Array.isArray(parsed.data.messages)) return null;
    if (!Array.isArray(parsed.data.corrections)) return null;
    if (!Array.isArray(parsed.data.sessions)) return null;
    if (!Array.isArray(parsed.data.posts)) return null;
    if (!Array.isArray(parsed.data.cards)) return null;
    if (!Array.isArray(parsed.data.reports)) return null;
    const active =
      typeof parsed.activeProfileId === "string" &&
      parsed.profiles.some((profile) => profile.id === parsed.activeProfileId)
        ? parsed.activeProfileId
        : null;
    return {
      profiles: parsed.profiles,
      activeProfileId: active,
      preview: parsed.preview === "open" ? "open" : "role",
      data: parsed.data as AppData,
      streak: typeof parsed.streak === "number" ? parsed.streak : 6,
      lastActiveDate: typeof parsed.lastActiveDate === "string" ? parsed.lastActiveDate : isoDate(new Date()),
    };
  } catch {
    return null;
  }
}

type AddCorrectionInput = {
  messageId: string;
  corrected: string;
  reason: string;
  tag: CorrectionTag;
  makeCard: boolean;
};

type AddCardInput = {
  front: string;
  back: string;
  romanization?: string;
  tag?: string;
  source?: string;
};

type StoreValue = {
  hydrated: boolean;
  profiles: Profile[];
  me: Profile | null;
  partner: Profile | null;
  activeProfileId: string | null;
  preview: PreviewMode;
  data: AppData;
  streak: number;
  dueCount: number;
  hasKsiAccess: (profile?: Profile | null) => boolean;
  canAccessSession: (session: Session) => boolean;
  visiblePosts: Post[];
  setPreview: (mode: PreviewMode) => void;
  loadDemo: () => void;
  switchPersona: (id: string) => void;
  completeOnboarding: (profile: Profile) => void;
  signOut: () => void;
  updateProfile: (patch: Partial<Profile>) => void;
  sendMessage: (text: string) => void;
  sendVoiceNote: (audio: string, duration: number) => void;
  addCorrection: (input: AddCorrectionInput) => void;
  toggleCorrectionSaved: (id: string) => void;
  addPost: (body: string) => void;
  toggleLike: (postId: string) => void;
  addComment: (postId: string, body: string) => void;
  correctPost: (postId: string, corrected: string, note: string) => void;
  rsvp: (sessionId: string) => void;
  review: (cardId: string, rating: Rating) => void;
  addCard: (input: AddCardInput) => void;
  blockUser: (id: string) => void;
  unblockUser: (id: string) => void;
  reportUser: (id: string, reason: string, note: string) => void;
  resetDemo: () => void;
};

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<StoreSnapshot>(() => seedSnapshot());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const parsed = parseSnapshot(window.localStorage.getItem(STORAGE_KEY));
    setSnapshot((current) => {
      // A child effect (for example /demo) may have already activated a profile
      // during this same mount. Do not let hydration overwrite that choice.
      if (current.activeProfileId !== null) return current;
      return parsed ?? current;
    });
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      /* Storage can be full (voice notes). The demo keeps working in memory. */
    }
  }, [snapshot, hydrated]);

  const me = useMemo(
    () => snapshot.profiles.find((profile) => profile.id === snapshot.activeProfileId) ?? null,
    [snapshot.activeProfileId, snapshot.profiles],
  );

  const partner = useMemo(() => {
    if (!me) return null;
    const preferred =
      me.id === "aline" || me.id === "jiwon"
        ? me.id === "aline"
          ? "jiwon"
          : "aline"
        : me.side === "learner"
          ? "jiwon"
          : "aline";
    return snapshot.profiles.find((profile) => profile.id === preferred) ?? null;
  }, [me, snapshot.profiles]);

  const hasKsiAccess = useCallback(
    (profile: Profile | null = me) => {
      if (!profile) return false;
      if (snapshot.preview === "open") return false;
      if (profile.ksiStatus !== "active") return false;
      if (profile.enrollmentStatus !== "verified") return false;
      if (!profile.termStart || !profile.termEnd) return false;
      return dateIsWithin(profile.termStart, profile.termEnd);
    },
    [me, snapshot.preview],
  );

  const canAccessSession = useCallback(
    (session: Session) => !session.ksiOnly || hasKsiAccess(),
    [hasKsiAccess],
  );

  const visiblePosts = useMemo(
    () => snapshot.data.posts.filter((post) => !post.ksiOnly || hasKsiAccess()),
    [hasKsiAccess, snapshot.data.posts],
  );

  const dueCount = useMemo(
    () => snapshot.data.cards.filter((card) => isDue(card)).length,
    [snapshot.data.cards],
  );

  const value = useMemo<StoreValue>(() => {
    const signOut = () =>
      setSnapshot((current) => ({ ...current, activeProfileId: null }));

    const loadDemo = () => setSnapshot(seedSnapshot("aline"));

    const switchPersona = (id: string) =>
      setSnapshot((current) =>
        current.profiles.some((profile) => profile.id === id)
          ? { ...current, activeProfileId: id }
          : current,
      );

    const completeOnboarding = (profile: Profile) =>
      setSnapshot((current) => {
        const exists = current.profiles.some((candidate) => candidate.id === profile.id);
        const profiles = exists
          ? current.profiles.map((candidate) =>
              candidate.id === profile.id ? profile : candidate,
            )
          : [...current.profiles, profile];

        const welcome = {
          id: `welcome-${Date.now()}`,
          senderId: "jiwon",
          text: "안녕하세요! 저는 지원이에요. 이번 주에 만나서 반가워요. 먼저 간단히 자기소개를 해 주세요.",
          translation:
            "Hello! I'm Jiwon. It's good to meet you this week. Start by introducing yourself briefly.",
          createdAt: new Date().toISOString(),
          kind: "text" as const,
        };

        // A brand-new self-created profile should not inherit the seeded
        // Aline ↔ Jiwon thread. Start with one welcome message instead.
        const isNewCustom = !exists && profile.id === "me";
        if (isNewCustom) {
          return {
            ...current,
            profiles,
            activeProfileId: profile.id,
            data: {
              ...current.data,
              messages: [welcome],
              corrections: [],
              cards: current.data.cards.filter((card) => card.tag !== "correction"),
            },
          };
        }

        const welcomeAlreadyThere = current.data.messages.some(
          (message) => message.senderId === "jiwon" && message.id.startsWith("welcome-"),
        );
        const messages = welcomeAlreadyThere
          ? current.data.messages
          : [...current.data.messages, welcome];

        return {
          ...current,
          profiles,
          activeProfileId: profile.id,
          data: { ...current.data, messages },
        };
      });

    const updateProfile = (patch: Partial<Profile>) =>
      setSnapshot((current) => ({
        ...current,
        profiles: current.profiles.map((profile) =>
          profile.id === current.activeProfileId ? { ...profile, ...patch } : profile,
        ),
      }));

    const sendMessage = (text: string) => {
      const body = text.trim();
      if (!body || !me) return;
      setSnapshot((current) => ({
        ...current,
        data: {
          ...current.data,
          messages: [
            ...current.data.messages,
            {
              id: `m-${Date.now()}`,
              senderId: me.id,
              text: body,
              translation: translateText(body),
              createdAt: new Date().toISOString(),
              kind: "text",
            },
          ],
        },
      }));
    };

    const sendVoiceNote = (audio: string, duration: number) => {
      if (!me) return;
      setSnapshot((current) => ({
        ...current,
        data: {
          ...current.data,
          messages: [
            ...current.data.messages,
            {
              id: `v-${Date.now()}`,
              senderId: me.id,
              text: "Voice note",
              translation: null,
              createdAt: new Date().toISOString(),
              kind: "voice",
              audio,
              duration,
            },
          ],
        },
      }));
    };

    const addCorrection = (input: AddCorrectionInput) => {
      if (!me) return;
      setSnapshot((current) => {
        const message = current.data.messages.find((item) => item.id === input.messageId);
        if (!message) return current;
        const id = `c-${Date.now()}`;
        const correction: Correction = {
          id,
          messageId: message.id,
          authorId: me.id,
          original: message.text,
          corrected: input.corrected,
          reason: input.reason,
          tag: input.tag,
          createdAt: new Date().toISOString(),
          saved: true,
        };
        const cards: Flashcard[] = input.makeCard
          ? [
              ...current.data.cards,
              {
                id: `f-${Date.now()}`,
                front: message.text,
                back: input.corrected,
                tag: "correction",
                source: `Correction · ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`,
                due: new Date().toISOString(),
                interval: 0,
                ease: 2.5,
                reps: 0,
                lapses: 0,
                createdAt: new Date().toISOString(),
              },
            ]
          : current.data.cards;
        return {
          ...current,
          data: {
            ...current.data,
            messages: current.data.messages.map((item) =>
              item.id === message.id ? { ...item, correctionId: id } : item,
            ),
            corrections: [...current.data.corrections, correction],
            cards,
          },
        };
      });
    };

    const toggleCorrectionSaved = (id: string) =>
      setSnapshot((current) => ({
        ...current,
        data: {
          ...current.data,
          corrections: current.data.corrections.map((correction) =>
            correction.id === id ? { ...correction, saved: !correction.saved } : correction,
          ),
        },
      }));

    const addPost = (body: string) => {
      const text = body.trim();
      if (!text || !me) return;
      const post: Post = {
        id: `p-${Date.now()}`,
        authorId: me.id,
        body: text,
        translation: translateKoToEn(text) ?? undefined,
        createdAt: new Date().toISOString(),
        likes: [],
        ksiOnly: false,
        comments: [],
      };
      setSnapshot((current) => ({
        ...current,
        data: { ...current.data, posts: [post, ...current.data.posts] },
      }));
    };

    const toggleLike = (postId: string) => {
      if (!me) return;
      setSnapshot((current) => ({
        ...current,
        data: {
          ...current.data,
          posts: current.data.posts.map((post) =>
            post.id === postId
              ? {
                  ...post,
                  likes: post.likes.includes(me.id)
                    ? post.likes.filter((id) => id !== me.id)
                    : [...post.likes, me.id],
                }
              : post,
          ),
        },
      }));
    };

    const addComment = (postId: string, body: string) => {
      const text = body.trim();
      if (!text || !me) return;
      setSnapshot((current) => ({
        ...current,
        data: {
          ...current.data,
          posts: current.data.posts.map((post) =>
            post.id === postId
              ? {
                  ...post,
                  comments: [
                    ...post.comments,
                    {
                      id: `pc-${Date.now()}`,
                      authorId: me.id,
                      body: text,
                      createdAt: new Date().toISOString(),
                    },
                  ],
                }
              : post,
          ),
        },
      }));
    };

    const correctPost = (postId: string, corrected: string, note: string) => {
      if (!me) return;
      setSnapshot((current) => ({
        ...current,
        data: {
          ...current.data,
          posts: current.data.posts.map((post) =>
            post.id === postId
              ? {
                  ...post,
                  correction: {
                    authorId: me.id,
                    original: post.body,
                    corrected,
                    note,
                  },
                }
              : post,
          ),
        },
      }));
    };

    const rsvp = (sessionId: string) => {
      if (!me) return;
      setSnapshot((current) => ({
        ...current,
        data: {
          ...current.data,
          sessions: current.data.sessions.map((session) => {
            if (session.id !== sessionId) return session;
            if (session.ksiOnly) {
              const profile = current.profiles.find(
                (candidate) => candidate.id === current.activeProfileId,
              );
              if (!profile || !hasKsiAccess(profile)) return session;
            }
            const going = session.attendees.includes(me.id);
            if (!going && session.attendees.length >= session.capacity) return session;
            return {
              ...session,
              attendees: going
                ? session.attendees.filter((id) => id !== me.id)
                : [...session.attendees, me.id],
            };
          }),
        },
      }));
    };

    const review = (cardId: string, rating: Rating) =>
      setSnapshot((current) => ({
        ...current,
        data: {
          ...current.data,
          cards: current.data.cards.map((card) =>
            card.id === cardId ? scheduleCard(card, rating) : card,
          ),
        },
      }));

    const addCard = (input: AddCardInput) => {
      const front = input.front.trim();
      const back = input.back.trim();
      if (!front || !back) return;
      const card: Flashcard = {
        id: `f-${Date.now()}`,
        front,
        back,
        romanization: input.romanization?.trim() || undefined,
        tag: input.tag?.trim() || "custom",
        source: input.source?.trim() || "Custom card",
        due: new Date().toISOString(),
        interval: 0,
        ease: 2.5,
        reps: 0,
        lapses: 0,
        createdAt: new Date().toISOString(),
      };
      setSnapshot((current) => ({
        ...current,
        data: { ...current.data, cards: [card, ...current.data.cards] },
      }));
    };

    const blockUser = (id: string) => {
      if (!me) return;
      setSnapshot((current) => ({
        ...current,
        profiles: current.profiles.map((profile) =>
          profile.id === current.activeProfileId
            ? {
                ...profile,
                blockedIds: profile.blockedIds.includes(id)
                  ? profile.blockedIds
                  : [...profile.blockedIds, id],
              }
            : profile,
        ),
      }));
    };

    const unblockUser = (id: string) => {
      if (!me) return;
      setSnapshot((current) => ({
        ...current,
        profiles: current.profiles.map((profile) =>
          profile.id === current.activeProfileId
            ? { ...profile, blockedIds: profile.blockedIds.filter((value) => value !== id) }
            : profile,
        ),
      }));
    };

    const reportUser = (id: string, reason: string, note: string) => {
      if (!me) return;
      const report: Report = {
        id: `r-${Date.now()}`,
        targetId: id,
        reporterId: me.id,
        reason,
        note,
        createdAt: new Date().toISOString(),
      };
      setSnapshot((current) => ({
        ...current,
        profiles: current.profiles.map((profile) =>
          profile.id === current.activeProfileId
            ? {
                ...profile,
                reportedIds: profile.reportedIds.includes(id)
                  ? profile.reportedIds
                  : [...profile.reportedIds, id],
              }
            : profile,
        ),
        data: { ...current.data, reports: [report, ...current.data.reports] },
      }));
    };

    return {
      hydrated,
      profiles: snapshot.profiles,
      me,
      partner,
      activeProfileId: snapshot.activeProfileId,
      preview: snapshot.preview,
      data: snapshot.data,
      streak: snapshot.streak,
      dueCount,
      hasKsiAccess,
      canAccessSession,
      visiblePosts,
      setPreview: (mode) => setSnapshot((current) => ({ ...current, preview: mode })),
      loadDemo,
      switchPersona,
      completeOnboarding,
      signOut,
      updateProfile,
      sendMessage,
      sendVoiceNote,
      addCorrection,
      toggleCorrectionSaved,
      addPost,
      toggleLike,
      addComment,
      correctPost,
      rsvp,
      review,
      addCard,
      blockUser,
      unblockUser,
      reportUser,
      resetDemo: loadDemo,
    };
  }, [
    canAccessSession,
    dueCount,
    hasKsiAccess,
    hydrated,
    me,
    partner,
    snapshot,
    visiblePosts,
  ]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
