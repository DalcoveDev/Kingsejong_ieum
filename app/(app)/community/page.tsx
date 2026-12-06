"use client";

import Link from "next/link";
import { useState } from "react";
import { Avatar } from "@/components/avatar";
import { Icon } from "@/components/icons";
import { Badge } from "@/components/ui";
import { diffWords } from "@/lib/diff";
import { timeAgo } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { Post } from "@/lib/types";

export default function CommunityPage() {
  const {
    me,
    partner,
    data,
    profiles,
    visiblePosts,
    hasKsiAccess,
    addPost,
    toggleLike,
    addComment,
    correctPost,
  } = useStore();
  const [draft, setDraft] = useState("");
  const [comments, setComments] = useState<Record<string, string>>({});
  const [correcting, setCorrecting] = useState<Post | null>(null);
  const [corrected, setCorrected] = useState("");
  const [note, setNote] = useState("");

  if (!me) return null;

  const prompt = visiblePosts.find((post) => post.id === "p3");
  const ksiUnlocked = hasKsiAccess(me);
  const canCorrect = me.accountRole === "buddy" || me.accountRole === "admin";

  function authorOf(id: string) {
    return profiles.find((profile) => profile.id === id);
  }

  function submitPost() {
    const body = draft.trim();
    if (!body) return;
    addPost(body);
    setDraft("");
  }

  function submitComment(postId: string) {
    const body = comments[postId]?.trim();
    if (!body) return;
    addComment(postId, body);
    setComments((current) => ({ ...current, [postId]: "" }));
  }

  function openCorrection(post: Post) {
    setCorrecting(post);
    setCorrected(post.body);
    setNote("");
  }

  function saveCorrection() {
    if (!correcting || !corrected.trim() || !note.trim()) return;
    correctPost(correcting.id, corrected.trim(), note.trim());
    setCorrecting(null);
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Community board · approved members 15+</p>
          <h1 className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
            Two sentences are enough.
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray">
            A short post, a native correction, a prompt of the day. The KSI lounge is a separate,
            verified space — it does not appear in the member board.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone={ksiUnlocked ? "blue" : "gray"}>
            <Icon name={ksiUnlocked ? "check" : "lock"} size={11} />
            {ksiUnlocked ? "KSI lounge open" : "KSI lounge locked"}
          </Badge>
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-4">
          <section className="rounded-2xl border border-line bg-white/70 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <Avatar profile={me} size="sm" />
              <div className="min-w-0 flex-1">
                <textarea
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  rows={3}
                  placeholder="한국어로 두 문장만 써 보세요. English is fine too."
                  className="w-full resize-none rounded-xl border border-line bg-paper px-3.5 py-2.5 font-korean text-sm text-ink outline-none placeholder:text-muted/70 focus:border-sejong/50"
                />
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[0.66rem] text-muted">
                    Posts are local in this demo. No public profile beyond your name and city.
                  </p>
                  <button
                    type="button"
                    onClick={submitPost}
                    disabled={!draft.trim()}
                    className="btn btn-primary px-4 py-2"
                  >
                    <Icon name="send" size={13} /> Post
                  </button>
                </div>
              </div>
            </div>
          </section>

          {visiblePosts.map((post) => {
            const author = authorOf(post.authorId);
            if (!author) return null;
            const liked = post.likes.includes(me.id);
            const isCorrecting = correcting?.id === post.id;
            return (
              <article key={post.id} className="rounded-[1.4rem] border border-line bg-white/70 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <Avatar profile={author} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-ink">{author.name}</p>
                      <span className="text-[0.68rem] text-muted">
                        {author.city} · {author.accountRole}
                      </span>
                      {post.ksiOnly && <Badge tone="blue">KSI lounge</Badge>}
                      <span className="ml-auto text-[0.66rem] text-muted">{timeAgo(post.createdAt)}</span>
                    </div>
                    <p className="mt-2 font-korean text-[0.98rem] leading-[1.85] text-ink">{post.body}</p>
                    {post.translation && (
                      <p className="mt-1.5 border-l-2 border-line pl-3 text-[0.76rem] leading-relaxed text-gray">
                        {post.translation}
                      </p>
                    )}
                  </div>
                </div>

                {post.correction && (() => {
                  const tokens = diffWords(post.correction.original, post.correction.corrected);
                  return (
                    <div className="mt-4 rounded-2xl border border-[#CFE0D5] bg-[#F4F9F5] p-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[0.62rem] font-semibold tracking-[0.12em] text-[#2F6B4F] uppercase">
                          Native correction · {authorOf(post.correction.authorId)?.name ?? "Buddy"}
                        </p>
                        <Badge tone="green">Community</Badge>
                      </div>
                      <p className="mt-2 font-korean text-[0.92rem] leading-[1.9] text-ink">
                        {tokens.map((token, index) => {
                          if (token.type === "remove") {
                            return (
                              <del key={index} className="rounded bg-[#F7E8EC] px-0.5 text-red/75 decoration-red/40">
                                {token.value}
                              </del>
                            );
                          }
                          if (token.type === "add") {
                            return (
                              <ins key={index} className="rounded bg-[#DDEFE2] px-0.5 font-medium text-[#2F6B4F] no-underline">
                                {token.value}
                              </ins>
                            );
                          }
                          return <span key={index}>{token.value}</span>;
                        })}
                      </p>
                      <p className="mt-2 text-[0.76rem] leading-relaxed text-[#4C6B58]">
                        {post.correction.note}
                      </p>
                    </div>
                  );
                })()}

                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-3">
                  <button
                    type="button"
                    onClick={() => toggleLike(post.id)}
                    className={`inline-flex items-center gap-1.5 text-[0.72rem] font-medium ${
                      liked ? "text-red" : "text-muted hover:text-ink"
                    }`}
                  >
                    <Icon name="heart" size={14} /> {post.likes.length}
                  </button>
                  <span className="inline-flex items-center gap-1.5 text-[0.72rem] text-muted">
                    <Icon name="chat" size={14} /> {post.comments.length}
                  </span>
                  {canCorrect && !post.correction && !isCorrecting && (
                    <button
                      type="button"
                      onClick={() => openCorrection(post)}
                      className="ml-auto inline-flex items-center gap-1 text-[0.7rem] font-semibold text-sejong"
                    >
                      <Icon name="edit" size={12} /> Correct kindly
                    </button>
                  )}
                </div>

                {isCorrecting && (
                  <div className="mt-3 rounded-2xl border border-sejong/25 bg-sejong-tint/40 p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-[0.62rem] font-semibold tracking-[0.12em] text-sejong uppercase">
                        Community correction · buddy only
                      </p>
                      <button type="button" onClick={() => setCorrecting(null)} className="text-muted hover:text-ink">
                        <Icon name="x" size={15} />
                      </button>
                    </div>
                    <label className="mt-3 block">
                      <span className="text-[0.62rem] font-semibold tracking-[0.1em] text-muted uppercase">Corrected post</span>
                      <textarea
                        value={corrected}
                        onChange={(event) => setCorrected(event.target.value)}
                        rows={3}
                        className="hangul mt-1 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-sejong/50"
                      />
                    </label>
                    <label className="mt-2 block">
                      <span className="text-[0.62rem] font-semibold tracking-[0.1em] text-muted uppercase">One kind note</span>
                      <textarea
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                        rows={2}
                        placeholder="Name the pattern, not the person."
                        className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-sejong/50"
                      />
                    </label>
                    <div className="mt-3 flex justify-end gap-2">
                      <button type="button" onClick={() => setCorrecting(null)} className="btn btn-ghost px-3 py-2">
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={saveCorrection}
                        disabled={!corrected.trim() || !note.trim()}
                        className="btn btn-primary px-4 py-2"
                      >
                        Save correction
                      </button>
                    </div>
                  </div>
                )}

                {post.comments.length > 0 && (
                  <div className="mt-3 space-y-2 border-t border-line pt-3">
                    {post.comments.map((comment) => {
                      const commenter = authorOf(comment.authorId);
                      return (
                        <div key={comment.id} className="flex items-start gap-2.5">
                          {commenter && <Avatar profile={commenter} size="xs" />}
                          <div className="min-w-0 flex-1 rounded-xl bg-paper px-3 py-2">
                            <p className="text-[0.68rem] font-semibold text-ink">
                              {commenter?.name ?? "Someone"}{" "}
                              <span className="font-normal text-muted">· {timeAgo(comment.createdAt)}</span>
                            </p>
                            <p className="font-korean text-[0.8rem] leading-relaxed text-gray">{comment.body}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="mt-3 flex items-center gap-2">
                  <Avatar profile={me} size="xs" />
                  <input
                    value={comments[post.id] ?? ""}
                    onChange={(event) =>
                      setComments((current) => ({ ...current, [post.id]: event.target.value }))
                    }
                    onKeyDown={(event) => {
                      if (event.key === "Enter") submitComment(post.id);
                    }}
                    placeholder="Add a short reply…"
                    className="min-w-0 flex-1 rounded-full border border-line bg-paper px-3.5 py-2 text-[0.78rem] text-ink outline-none placeholder:text-muted/70 focus:border-sejong/50"
                  />
                  <button
                    type="button"
                    onClick={() => submitComment(post.id)}
                    disabled={!comments[post.id]?.trim()}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sejong text-white disabled:opacity-40"
                    aria-label="Send comment"
                  >
                    <Icon name="send" size={13} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <aside className="space-y-4">
          {prompt && (
            <section className="rounded-2xl border border-sejong/20 bg-sejong-tint/60 p-5">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-sejong">Prompt of the day</p>
                <Icon name="spark" size={16} className="text-sejong" />
              </div>
              <p className="mt-3 font-korean text-lg leading-relaxed text-ink">{prompt.body}</p>
              <p className="mt-2 text-[0.76rem] leading-relaxed text-gray">{prompt.translation}</p>
              <button
                type="button"
                onClick={() => setDraft(prompt.body)}
                className="btn btn-secondary mt-4 w-full px-4 py-2"
              >
                Use this prompt
              </button>
            </section>
          )}

          <section className="rounded-2xl border border-line bg-paper-2/50 p-5">
            <p className="eyebrow">KSI lounge</p>
            {ksiUnlocked ? (
              <>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-[#2F6B4F]">
                  <Icon name="check" size={13} /> Visible to current students
                </p>
                <p className="mt-1.5 text-[0.76rem] leading-relaxed text-gray">
                  The lounge post above is filtered by the same access rule as the KSI rooms:
                  active status, verified enrolment, current term.
                </p>
              </>
            ) : (
              <>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-ink">
                  <Icon name="lock" size={13} className="text-sejong" /> Verified students only
                </p>
                <p className="mt-1.5 text-[0.76rem] leading-relaxed text-gray">
                  {me.enrollmentStatus === "pending"
                    ? "Your KSI enrolment is pending. The member board is still fully available."
                    : "This profile has no verified KSI enrolment, so the lounge is hidden."}
                </p>
                <Link href="/passport" className="mt-3 inline-flex items-center gap-1 text-[0.72rem] font-semibold text-sejong">
                  Check the passport <Icon name="arrowRight" size={12} />
                </Link>
              </>
            )}
          </section>

          {partner && (
            <section className="rounded-2xl border border-line bg-white/70 p-5">
              <p className="eyebrow">Your buddy</p>
              <div className="mt-3 flex items-center gap-3">
                <Avatar profile={partner} size="sm" />
                <div>
                  <p className="text-sm font-semibold text-ink">{partner.name}</p>
                  <p className="text-[0.68rem] text-muted">{partner.city} · level {partner.level}</p>
                </div>
              </div>
              <p className="mt-3 text-[0.74rem] leading-relaxed text-gray">
                {canCorrect
                  ? "You have the buddy tools in this demo. Correct a post, then open the conversation."
                  : "Only a verified buddy sees the correction tools. Switch to Jiwon in the Passport to try them."}
              </p>
              <Link href="/chat" className="btn btn-secondary mt-3 w-full px-4 py-2">
                Open conversation
              </Link>
            </section>
          )}

          <div className="rounded-2xl border border-line bg-paper px-4 py-3 text-[0.7rem] leading-relaxed text-muted">
            <Icon name="shield" size={13} className="mr-1 inline text-sejong" />
            Report or block from a conversation. Community moderation is local in this demo.
          </div>
        </aside>
      </div>
    </div>
  );
}
