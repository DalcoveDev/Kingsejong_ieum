export type AccountRole = "learner" | "buddy" | "moderator" | "admin";
export type ExchangeSide = "learner" | "native";
export type KSIStatus = "none" | "pending" | "active" | "expired";
export type EnrollmentStatus = "none" | "pending" | "verified" | "rejected" | "expired";
export type CorrectionTag =
  | "grammar"
  | "vocabulary"
  | "spacing"
  | "pronunciation"
  | "register";
export type Rating = "again" | "hard" | "good" | "easy";
export type PreviewMode = "role" | "open";

export type Profile = {
  id: string;
  name: string;
  koreanName?: string;
  initials: string;
  country: string;
  city: string;
  timezone: string;
  side: ExchangeSide;
  accountRole: AccountRole;
  roleAssignedBy?: string;
  roleAssignedAt?: string;
  level: number;
  ksiBook: number;
  topik: string;
  bio: string;
  interests: string[];
  availability: string[];
  age: number;
  guardianConsent: boolean;
  verified: boolean;
  ksiStatus: KSIStatus;
  ksiInstitute?: string;
  ksiCourse?: string;
  termStart?: string;
  termEnd?: string;
  enrollmentStatus: EnrollmentStatus;
  avatarTone: string;
  blockedIds: string[];
  reportedIds: string[];
};

export type Message = {
  id: string;
  senderId: string;
  text: string;
  translation?: string | null;
  createdAt: string;
  kind: "text" | "voice" | "system";
  audio?: string;
  duration?: number;
  correctionId?: string;
};

export type Correction = {
  id: string;
  messageId: string;
  authorId: string;
  original: string;
  corrected: string;
  reason: string;
  tag: CorrectionTag;
  createdAt: string;
  saved: boolean;
};

export type Session = {
  id: string;
  title: string;
  description: string;
  hostId: string;
  startsAt: string;
  durationMin: number;
  capacity: number;
  attendees: string[];
  level: string;
  ksiOnly: boolean;
  room: string;
  summary?: string;
};

export type PostComment = {
  id: string;
  authorId: string;
  body: string;
  createdAt: string;
};

export type PostCorrection = {
  authorId: string;
  original: string;
  corrected: string;
  note: string;
};

export type Post = {
  id: string;
  authorId: string;
  body: string;
  translation?: string;
  createdAt: string;
  likes: string[];
  correction?: PostCorrection;
  ksiOnly: boolean;
  comments: PostComment[];
};

export type Flashcard = {
  id: string;
  front: string;
  back: string;
  romanization?: string;
  tag: string;
  source: string;
  due: string;
  interval: number;
  ease: number;
  reps: number;
  lapses: number;
  createdAt: string;
};

export type Report = {
  id: string;
  targetId: string;
  reporterId: string;
  reason: string;
  note: string;
  createdAt: string;
};

export type AppData = {
  messages: Message[];
  corrections: Correction[];
  sessions: Session[];
  posts: Post[];
  cards: Flashcard[];
  reports: Report[];
};

export type StoreSnapshot = {
  profiles: Profile[];
  activeProfileId: string | null;
  preview: PreviewMode;
  data: AppData;
  streak: number;
  lastActiveDate: string;
};
