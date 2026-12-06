"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Avatar } from "@/components/avatar";
import { CorrectionCard } from "@/components/correction-card";
import { Icon } from "@/components/icons";
import { SpeakButton } from "@/components/speech";
import { Badge } from "@/components/ui";
import { formatDuration, formatTime } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { CorrectionTag, Message } from "@/lib/types";

const tags: CorrectionTag[] = ["grammar", "vocabulary", "spacing", "pronunciation", "register"];

export default function ChatPage() {
  const {
    me,
    partner,
    data,
    hydrated,
    sendMessage,
    sendVoiceNote,
    addCorrection,
    blockUser,
    unblockUser,
    reportUser,
  } = useStore();

  const [translate, setTranslate] = useState(true);
  const [draft, setDraft] = useState("");
  const [panel, setPanel] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState("Uncomfortable contact");
  const [reportNote, setReportNote] = useState("");
  const [reported, setReported] = useState(false);
  const [correcting, setCorrecting] = useState<Message | null>(null);
  const [corrected, setCorrected] = useState("");
  const [reason, setReason] = useState("");
  const [tag, setTag] = useState<CorrectionTag>("grammar");
  const [makeCard, setMakeCard] = useState(true);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const blocked = Boolean(partner && me?.blockedIds.includes(partner.id));

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [data.messages.length, correcting]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      recorderRef.current?.state === "recording" && recorderRef.current.stop();
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  if (!me || !partner) return null;

  const conversation = data.messages.filter(
    (message) => message.senderId === me.id || message.senderId === partner.id,
  );
  const correctionFor = (message: Message) =>
    data.corrections.find((correction) => correction.id === message.correctionId);
  const isBuddy = me.accountRole === "buddy" || me.accountRole === "admin";

  function submitMessage() {
    const value = draft.trim();
    if (!value || blocked) return;
    sendMessage(value);
    setDraft("");
  }

  function openCorrection(message: Message) {
    setCorrecting(message);
    setCorrected(message.text);
    setReason("");
    setTag("grammar");
    setMakeCard(true);
  }

  function saveCorrection() {
    if (!correcting || !corrected.trim() || !reason.trim()) return;
    addCorrection({
      messageId: correcting.id,
      corrected: corrected.trim(),
      reason: reason.trim(),
      tag,
      makeCard,
    });
    setCorrecting(null);
  }

  async function startRecording() {
    setVoiceError(null);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setVoiceError("This browser does not support in-browser voice notes.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const reader = new FileReader();
        reader.onloadend = () => {
          if (typeof reader.result === "string") {
            sendVoiceNote(reader.result, seconds);
          }
        };
        reader.readAsDataURL(blob);
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        setRecording(false);
        setSeconds(0);
        if (timerRef.current) window.clearInterval(timerRef.current);
      };
      recorder.start();
      setRecording(true);
      setSeconds(0);
      timerRef.current = window.setInterval(() => {
        setSeconds((current) => {
          if (current + 1 >= 45) {
            recorder.stop();
            return 45;
          }
          return current + 1;
        });
      }, 1000);
    } catch {
      setVoiceError("Microphone permission was refused. You can still type the message.");
    }
  }

  function stopRecording() {
    recorderRef.current?.stop();
  }

  return (
    <div className="mx-auto max-w-4xl">
      <header className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-white/70 p-4 sm:p-5">
        <Avatar profile={partner} size="lg" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl leading-tight text-ink">{partner.name}</h1>
            <Badge tone={partner.side === "native" ? "red" : "blue"}>
              {partner.side === "native" ? "Korean buddy" : "Learner"}
            </Badge>
          </div>
          <p className="mt-0.5 text-[0.75rem] text-gray">
            {partner.city} · {partner.timezone.replace("_", " ")} · Level {partner.level}
          </p>
          <p className="mt-0.5 text-[0.68rem] text-muted">
            Matched by the team · Week 14 · one conversation a week
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/call" className="btn btn-primary px-3.5 py-2.5" aria-label="Video room">
            <Icon name="video" size={15} />
            <span className="hidden sm:inline">Video</span>
          </Link>
          <Link href="/call?voice=1" className="btn btn-secondary px-3.5 py-2.5" aria-label="Voice room">
            <Icon name="phone" size={15} />
            <span className="hidden sm:inline">Voice</span>
          </Link>
          <button
            type="button"
            onClick={() => setPanel((value) => !value)}
            className="btn btn-secondary px-3 py-2.5"
            aria-label="Safety actions"
          >
            <Icon name="shield" size={15} />
          </button>
        </div>
      </header>

      {panel && (
        <section className="mt-3 rounded-2xl border border-line bg-white/70 p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="eyebrow">Safety actions</p>
              <p className="mt-1 max-w-xl text-[0.78rem] leading-relaxed text-gray">
                Block stops the conversation locally. Report records the reason in this browser.
                Neither action contacts the other person in the demo.
              </p>
            </div>
            <button type="button" onClick={() => setPanel(false)} className="text-muted hover:text-ink">
              <Icon name="x" size={16} />
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {blocked ? (
              <button type="button" onClick={() => unblockUser(partner.id)} className="btn btn-secondary px-4 py-2">
                Unblock {partner.name.split(" ")[0]}
              </button>
            ) : (
              <button type="button" onClick={() => blockUser(partner.id)} className="btn btn-secondary px-4 py-2">
                <Icon name="lock" size={13} /> Block
              </button>
            )}
            <button type="button" onClick={() => setReportOpen((value) => !value)} className="btn btn-ghost px-3 py-2">
              <Icon name="flag" size={13} /> Report
            </button>
          </div>
          {reportOpen && (
            <div className="mt-4 rounded-xl border border-line bg-paper p-4">
              {reported ? (
                <p className="flex items-center gap-2 text-sm text-[#2F6B4F]">
                  <Icon name="check" size={14} /> Report filed locally. A moderator queue is not
                  included in this demo.
                </p>
              ) : (
                <div className="grid gap-3 sm:grid-cols-[1fr_1.4fr_auto] sm:items-end">
                  <label className="block">
                    <span className="text-[0.62rem] font-semibold tracking-[0.1em] text-muted uppercase">Reason</span>
                    <select
                      value={reportReason}
                      onChange={(event) => setReportReason(event.target.value)}
                      className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-sejong/50"
                    >
                      <option>Uncomfortable contact</option>
                      <option>Harassment</option>
                      <option>Money request</option>
                      <option>Under 18 concern</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-[0.62rem] font-semibold tracking-[0.1em] text-muted uppercase">Note (optional)</span>
                    <input
                      value={reportNote}
                      onChange={(event) => setReportNote(event.target.value)}
                      placeholder="What happened?"
                      className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-sejong/50"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      reportUser(partner.id, reportReason, reportNote);
                      setReported(true);
                    }}
                    className="btn btn-red px-4 py-2"
                  >
                    File report
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {blocked && (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#E8C9D1] bg-red-tint px-4 py-3 text-sm text-red">
          <Icon name="lock" size={14} /> You blocked {partner.name}. The composer is disabled until you unblock.
        </div>
      )}

      <div className="mt-4 rounded-[1.5rem] border border-line bg-white/50">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
          <div className="flex items-center gap-2 text-[0.72rem] text-gray">
            <span className="h-2 w-2 rounded-full bg-[#2F6B4F]" />
            Your private conversation
            <span className="text-muted">·</span>
            <span className="inline-flex items-center gap-1 text-muted">
              <Icon name="lock" size={11} /> private by link
            </span>
          </div>
          <button
            type="button"
            onClick={() => setTranslate((value) => !value)}
            aria-pressed={translate}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.68rem] font-semibold transition ${
              translate
                ? "border-sejong/30 bg-sejong-tint text-sejong"
                : "border-line bg-white text-gray"
            }`}
          >
            <Icon name="translate" size={12} /> Assistive translation {translate ? "on" : "off"}
          </button>
        </div>

        <div className="scrollbar-thin max-h-[55vh] min-h-[22rem] overflow-y-auto px-4 py-5 sm:px-5">
          {conversation.length === 0 ? (
            <div className="flex h-full min-h-[18rem] flex-col items-center justify-center text-center">
              <Avatar profile={partner} size="xl" />
              <p className="mt-4 font-display text-2xl text-ink">Start with hello.</p>
              <p className="mt-1 max-w-sm text-sm text-gray">
                One sentence is enough. {partner.name.split(" ")[0]} will reply when the week allows.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {conversation.map((message) => {
                const mine = message.senderId === me.id;
                const correction = correctionFor(message);
                const canCorrect = isBuddy && !mine && !correction && message.kind === "text";
                return (
                  <div key={message.id} className={`flex gap-3 ${mine ? "flex-row-reverse" : ""}`}>
                    <Avatar profile={mine ? me : partner} size="xs" className="mt-1" />
                    <div className={`max-w-[86%] sm:max-w-[76%] ${mine ? "items-end" : ""}`}>
                      <div
                        className={`rounded-2xl px-4 py-3 text-[0.88rem] leading-relaxed ${
                          mine
                            ? "rounded-br-md bg-sejong text-white"
                            : "rounded-bl-md border border-line bg-white text-ink"
                        }`}
                      >
                        {message.kind === "voice" && message.audio ? (
                          <div className="space-y-2">
                            <p className={`text-[0.68rem] font-semibold ${mine ? "text-white/70" : "text-muted"}`}>
                              Voice note · {formatDuration(message.duration ?? 0)}
                            </p>
                            <audio controls src={message.audio} className="w-full max-w-[16rem]" preload="metadata" />
                          </div>
                        ) : (
                          <>
                            <p className={message.senderId === "jiwon" || message.text.match(/[\u3131-\uD79D]/) ? "hangul" : ""}>
                              {message.text}
                            </p>
                            {translate && message.translation && (
                              <p
                                className={`mt-2 border-t pt-2 text-[0.72rem] leading-relaxed ${
                                  mine ? "border-white/20 text-white/70" : "border-line text-gray"
                                }`}
                              >
                                {message.translation}
                              </p>
                            )}
                          </>
                        )}
                      </div>
                      <div className={`mt-1 flex items-center gap-2 px-1 ${mine ? "justify-end" : ""}`}>
                        <span className="text-[0.62rem] text-muted">{formatTime(message.createdAt)}</span>
                        {message.kind === "text" && message.text.match(/[\u3131-\uD79D]/) && (
                          <SpeakButton text={message.text} compact label="Hear this message" />
                        )}
                        {canCorrect && (
                          <button
                            type="button"
                            onClick={() => openCorrection(message)}
                            className="inline-flex items-center gap-1 text-[0.62rem] font-semibold text-sejong hover:text-sejong-deep"
                          >
                            <Icon name="edit" size={11} /> Correct kindly
                          </button>
                        )}
                      </div>
                      {correction && (
                        <div className="mt-2">
                          <CorrectionCard
                            correction={correction}
                            authorName={
                              correction.authorId === partner.id ? partner.name.split(" ")[0] : me.name.split(" ")[0]
                            }
                            compact
                          />
                        </div>
                      )}
                      {correcting?.id === message.id && (
                        <div className="mt-3 rounded-2xl border border-sejong/25 bg-sejong-tint/50 p-4">
                          <div className="flex items-center justify-between">
                            <p className="text-[0.65rem] font-semibold tracking-[0.12em] text-sejong uppercase">
                              Correction tools · buddy only
                            </p>
                            <button
                              type="button"
                              onClick={() => setCorrecting(null)}
                              className="text-muted hover:text-ink"
                              aria-label="Close correction form"
                            >
                              <Icon name="x" size={15} />
                            </button>
                          </div>
                          <div className="mt-3 rounded-xl border border-line bg-white px-3 py-2">
                            <p className="text-[0.62rem] font-semibold tracking-[0.08em] text-muted uppercase">Original</p>
                            <p className="mt-1 font-korean text-sm text-ink">{message.text}</p>
                          </div>
                          <label className="mt-3 block">
                            <span className="text-[0.62rem] font-semibold tracking-[0.08em] text-muted uppercase">Corrected sentence</span>
                            <textarea
                              value={corrected}
                              onChange={(event) => setCorrected(event.target.value)}
                              rows={2}
                              className="hangul mt-1 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-sejong/50"
                            />
                          </label>
                          <label className="mt-2 block">
                            <span className="text-[0.62rem] font-semibold tracking-[0.08em] text-muted uppercase">Why (one kind sentence)</span>
                            <textarea
                              value={reason}
                              onChange={(event) => setReason(event.target.value)}
                              rows={2}
                              placeholder="Explain the change without rewriting the whole message."
                              className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-sejong/50"
                            />
                          </label>
                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            {tags.map((item) => (
                              <button
                                key={item}
                                type="button"
                                onClick={() => setTag(item)}
                                className={`rounded-full border px-2.5 py-1 text-[0.65rem] font-medium capitalize ${
                                  tag === item
                                    ? "border-sejong bg-sejong text-white"
                                    : "border-line bg-white text-gray"
                                }`}
                              >
                                {item}
                              </button>
                            ))}
                          </div>
                          <label className="mt-3 flex items-center gap-2 text-[0.75rem] text-gray">
                            <input
                              type="checkbox"
                              checked={makeCard}
                              onChange={(event) => setMakeCard(event.target.checked)}
                              className="h-4 w-4 accent-sejong"
                            />
                            Add a flashcard to the practice deck
                          </label>
                          <div className="mt-3 flex justify-end gap-2">
                            <button type="button" onClick={() => setCorrecting(null)} className="btn btn-ghost px-3 py-2">
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={saveCorrection}
                              disabled={!corrected.trim() || !reason.trim()}
                              className="btn btn-primary px-4 py-2"
                            >
                              Save correction
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        <div className="border-t border-line px-4 py-4 sm:px-5">
          <div className="mb-3 flex flex-wrap gap-2">
            {[
              "이번 주에 뭐 했어요?",
              "다시 말해 주세요",
              "오늘 기분이 어때요?",
            ].map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => setDraft(prompt)}
                className="rounded-full border border-line bg-paper px-3 py-1.5 font-korean text-[0.7rem] text-gray transition hover:border-sejong/30 hover:text-sejong"
              >
                {prompt}
              </button>
            ))}
          </div>
          {voiceError && (
            <p className="mb-2 rounded-lg bg-red-tint px-3 py-2 text-[0.72rem] text-red">{voiceError}</p>
          )}
          <div className="flex items-end gap-2">
            <label className="min-w-0 flex-1">
              <span className="sr-only">Message</span>
              <textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    submitMessage();
                  }
                }}
                rows={2}
                disabled={blocked}
                placeholder={blocked ? "Unblock to continue" : "Write in Korean, English, or both…"}
                className="w-full resize-none rounded-2xl border border-line bg-paper px-4 py-3 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-sejong/50 disabled:opacity-60"
              />
            </label>
            <div className="flex shrink-0 items-center gap-2">
              {recording ? (
                <button
                  type="button"
                  onClick={stopRecording}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-red px-3 text-xs font-semibold text-white"
                >
                  <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                  {formatDuration(seconds)}
                  <Icon name="stop" size={13} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={startRecording}
                  disabled={blocked}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-sejong transition hover:border-sejong/40 disabled:opacity-50"
                  aria-label="Record a voice note"
                >
                  <Icon name="mic" size={17} />
                </button>
              )}
              <button
                type="button"
                onClick={submitMessage}
                disabled={!draft.trim() || blocked}
                className="btn btn-primary h-11 px-4"
              >
                <Icon name="send" size={15} />
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>
          </div>
          <p className="mt-2 text-[0.65rem] leading-relaxed text-muted">
            Voice notes are capped at 45 seconds in the demo. Translation is an offline phrasebook
            and is labelled as assistive — not a substitute for the conversation.
          </p>
        </div>
      </div>
    </div>
  );
}
