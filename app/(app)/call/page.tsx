"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { Avatar } from "@/components/avatar";
import { Icon } from "@/components/icons";
import { Badge } from "@/components/ui";
import { isPast, kstAndCat, relativeDay } from "@/lib/format";
import { useStore } from "@/lib/store";

const JITSI_DOMAIN = process.env.NEXT_PUBLIC_JITSI_DOMAIN || "meet.jit.si";

function slug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

function CallRoom() {
  const params = useSearchParams();
  const { me, partner, data, canAccessSession } = useStore();
  const [joined, setJoined] = useState(false);
  const [voiceOnly, setVoiceOnly] = useState(params.get("voice") === "1");
  const [cameraOn, setCameraOn] = useState(params.get("voice") !== "1");
  const [micOn, setMicOn] = useState(true);
  const [copied, setCopied] = useState(false);

  const sessionRoom = params.get("room");
  const session = useMemo(
    () => (sessionRoom ? data.sessions.find((item) => item.room === sessionRoom) : undefined),
    [data.sessions, sessionRoom],
  );

  const room =
    sessionRoom ||
    (me && partner ? `sejong-ieum-${slug(me.id)}-${slug(partner.id)}` : "sejong-ieum-open");

  const locked = Boolean(session?.ksiOnly && !canAccessSession(session));
  const times = session ? kstAndCat(session.startsAt) : null;

  const jitsiSrc = useMemo(() => {
    const config = [
      `#config.startWithVideoMuted=${voiceOnly || !cameraOn ? "true" : "false"}`,
      `#config.startWithAudioMuted=${micOn ? "false" : "true"}`,
      me ? `#userInfo.displayName=${encodeURIComponent(me.name)}` : "",
    ].join("");
    return `https://${JITSI_DOMAIN}/${encodeURIComponent(room)}${config}`;
  }, [cameraOn, me, micOn, room, voiceOnly]);

  async function copyLink() {
    try {
      const url = `${window.location.origin}/call?room=${encodeURIComponent(room)}${voiceOnly ? "&voice=1" : ""}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  if (!me) return null;

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <header className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-white/70 p-4 sm:p-5">
        <div className="flex items-center gap-3">
          {partner ? <Avatar profile={partner} size="lg" /> : <Avatar profile={me} size="lg" />}
          <div>
            <p className="eyebrow">{session ? "Culture session room" : "Private conversation room"}</p>
            <h1 className="mt-1 font-display text-2xl leading-tight text-ink">
              {session?.title ?? (partner ? `You & ${partner.name.split(" ")[0]}` : "Open room")}
            </h1>
            <p className="mt-0.5 text-[0.72rem] text-gray">
              {JITSI_DOMAIN} · {voiceOnly ? "Voice only" : "Video"} · private by link
            </p>
          </div>
        </div>
        <div className="ml-auto flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setVoiceOnly((value) => !value);
              if (!voiceOnly) setCameraOn(false);
            }}
            className="btn btn-secondary px-3.5 py-2.5"
            aria-pressed={voiceOnly}
          >
            <Icon name={voiceOnly ? "phone" : "video"} size={14} />
            {voiceOnly ? "Voice only" : "Video"}
          </button>
          <button type="button" onClick={copyLink} className="btn btn-secondary px-3.5 py-2.5">
            <Icon name={copied ? "check" : "link"} size={14} />
            {copied ? "Link copied" : "Copy link"}
          </button>
          <Link href="/chat" className="btn btn-ghost px-3 py-2.5">
            <Icon name="chat" size={14} /> Chat
          </Link>
        </div>
      </header>

      {session && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-line bg-paper-2/50 px-4 py-3 text-[0.74rem] text-gray">
          <Badge tone={session.ksiOnly ? "blue" : "gray"}>
            {session.ksiOnly ? "KSI-only" : "Open"}
          </Badge>
          {times && (
            <span className="inline-flex items-center gap-1">
              <Icon name="clock" size={12} /> {relativeDay(session.startsAt)} · {times.kst} KST ·{" "}
              {times.cat} CAT
            </span>
          )}
          <span>{session.attendees.length}/{session.capacity} going</span>
          {isPast(session.startsAt) && <Badge tone="outline">Past session</Badge>}
        </div>
      )}

      {locked ? (
        <div className="flex min-h-[24rem] flex-col items-center justify-center rounded-[1.5rem] border border-sejong/20 bg-sejong-tint/40 px-6 py-14 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-sejong">
            <Icon name="lock" size={24} />
          </span>
          <h2 className="mt-4 font-display text-3xl text-ink">This room is KSI-only.</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-gray">
            It unlocks only with an active ksi_status, a verified enrolment, and a current term.
            This demo profile does not meet all three right now.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Link href="/passport" className="btn btn-primary px-4 py-2.5">
              Open the passport <Icon name="arrowRight" size={13} />
            </Link>
            <Link href="/sessions" className="btn btn-secondary px-4 py-2.5">
              Back to sessions
            </Link>
          </div>
        </div>
      ) : joined ? (
        <div className="overflow-hidden rounded-[1.5rem] border border-line bg-black">
          <iframe
            title={`Jitsi room ${room}`}
            src={jitsiSrc}
            allow="camera; microphone; fullscreen; display-capture; autoplay"
            className="h-[60vh] min-h-[26rem] w-full"
          />
        </div>
      ) : (
        <div className="rounded-[1.5rem] border border-line bg-white/70 p-5 sm:p-7">
          <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="relative flex min-h-[16rem] items-center justify-center overflow-hidden rounded-2xl border border-line bg-paper-2/60 paper-grid">
              <div className="text-center">
                <Avatar profile={partner ?? me} size="xl" className="mx-auto" />
                <p className="mt-3 font-display text-xl text-ink">
                  {partner ? `${partner.name} is waiting` : "Ready when you are"}
                </p>
                <p className="mt-1 text-[0.74rem] text-gray">
                  The Jitsi room loads only when you join, so nothing connects until then.
                </p>
              </div>
            </div>

            <div>
              <p className="eyebrow">Before you join</p>
              <h2 className="mt-1.5 font-display text-2xl text-ink">A quiet room and a door.</h2>
              <div className="mt-4 space-y-2.5">
                {[
                  { icon: "camera" as const, label: "Camera", on: cameraOn, set: setCameraOn },
                  { icon: "mic" as const, label: "Microphone", on: micOn, set: setMicOn },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => item.set(!item.on)}
                    className="flex w-full items-center justify-between rounded-xl border border-line bg-paper px-4 py-3 text-left"
                  >
                    <span className="flex items-center gap-2 text-sm font-medium text-ink">
                      <Icon name={item.icon} size={15} className="text-sejong" /> {item.label}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[0.62rem] font-semibold uppercase ${
                        item.on ? "bg-[#F4F9F5] text-[#2F6B4F]" : "bg-red-tint text-red"
                      }`}
                    >
                      {item.on ? "On" : "Off"}
                    </span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setJoined(true);
                  setCameraOn(!voiceOnly);
                }}
                className="btn btn-primary mt-4 w-full px-5 py-3"
              >
                <Icon name="video" size={15} /> Join the room
              </button>
              <p className="mt-2 text-[0.66rem] leading-relaxed text-muted">
                Room: <code className="text-sejong">{room}</code>. Camera and mic can be changed
                again inside Jitsi.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            icon: "lock" as const,
            title: "Private by link",
            body: "No public directory. Share the link only with your match or session.",
          },
          {
            icon: "shield" as const,
            title: "Consent first",
            body: "Ask before recording or screenshotting. Leave any call that feels wrong.",
          },
          {
            icon: "flag" as const,
            title: "Report and block",
            body: "Use the conversation safety panel to report or block. Stored locally in the demo.",
          },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-line bg-white/60 p-4">
            <Icon name={item.icon} size={16} className="text-sejong" />
            <p className="mt-2 text-sm font-semibold text-ink">{item.title}</p>
            <p className="mt-1 text-[0.72rem] leading-relaxed text-gray">{item.body}</p>
          </div>
        ))}
      </div>

      <p className="rounded-2xl border border-line bg-paper-2/40 px-4 py-3 text-[0.7rem] leading-relaxed text-muted">
        <Icon name="alert" size={13} className="mr-1 inline text-sejong" />
        Calls run on the public Jitsi instance in this demo and are not end-to-end encrypted group
        calls. For a real cohort, point <code className="text-sejong">NEXT_PUBLIC_JITSI_DOMAIN</code>{" "}
        at a deployment you control.
      </p>
    </div>
  );
}

export default function CallPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl">
          <div className="flex min-h-[24rem] items-center justify-center rounded-[1.5rem] border border-line bg-white/60 px-6 text-center">
            <p className="font-display text-xl text-ink">Preparing the room…</p>
          </div>
        </div>
      }
    >
      <CallRoom />
    </Suspense>
  );
}
