"use client";

import { useCallback, useEffect, useState } from "react";
import { Icon } from "@/components/icons";

export function useSpeech() {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speak = useCallback(
    (text: string, lang = "ko-KR") => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = 0.88;
      utterance.pitch = 1;
      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      const korean = window.speechSynthesis
        .getVoices()
        .find((voice) => voice.lang.toLowerCase().startsWith("ko"));
      if (korean) utterance.voice = korean;
      window.speechSynthesis.speak(utterance);
    },
    [],
  );

  return { speak, speaking, supported };
}

export function SpeakButton({
  text,
  label = "Play pronunciation",
  className = "",
  compact = false,
}: {
  text: string;
  label?: string;
  className?: string;
  compact?: boolean;
}) {
  const { speak, supported, speaking } = useSpeech();
  if (!supported) return null;
  return (
    <button
      type="button"
      onClick={() => speak(text)}
      aria-label={label}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full border border-line bg-white/70 text-gray transition hover:border-sejong/40 hover:text-sejong ${
        compact ? "h-7 w-7" : "h-9 w-9"
      } ${speaking ? "border-sejong/50 text-sejong" : ""} ${className}`}
    >
      <Icon name="volume" size={compact ? 12 : 15} />
    </button>
  );
}
