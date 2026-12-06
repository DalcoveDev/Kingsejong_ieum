"use client";

import { SpeakButton } from "@/components/speech";
import { Badge } from "@/components/ui";
import { diffWords } from "@/lib/diff";
import type { Correction } from "@/lib/types";

const tagLabel: Record<Correction["tag"], string> = {
  grammar: "Grammar",
  vocabulary: "Vocabulary",
  spacing: "Spacing",
  pronunciation: "Pronunciation",
  register: "Register",
};

export function CorrectionCard({
  correction,
  authorName,
  onToggleSaved,
  compact = false,
}: {
  correction: Correction;
  authorName?: string;
  onToggleSaved?: () => void;
  compact?: boolean;
}) {
  const tokens = diffWords(correction.original, correction.corrected);

  return (
    <div
      className={`rounded-2xl border border-[#CFE0D5] bg-[#F4F9F5] ${
        compact ? "p-4" : "p-5"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[0.68rem] font-semibold tracking-[0.12em] text-[#2F6B4F] uppercase">
          Kind correction{authorName ? ` · ${authorName}` : ""}
        </p>
        <div className="flex items-center gap-2">
          <Badge tone="green">{tagLabel[correction.tag]}</Badge>
          {onToggleSaved && (
            <button
              type="button"
              onClick={onToggleSaved}
              className={`text-[0.65rem] font-medium tracking-[0.08em] uppercase transition ${
                correction.saved ? "text-[#2F6B4F]" : "text-muted hover:text-ink"
              }`}
            >
              {correction.saved ? "Saved" : "Save"}
            </button>
          )}
        </div>
      </div>

      <p className="mt-3 font-korean text-[1.02rem] leading-[1.9] text-ink">
        {tokens.map((token, index) => {
          if (token.type === "remove") {
            return (
              <del
                key={`${token.value}-${index}`}
                className="rounded bg-[#F7E8EC] px-0.5 text-red/75 decoration-red/40"
              >
                {token.value}
              </del>
            );
          }
          if (token.type === "add") {
            return (
              <ins
                key={`${token.value}-${index}`}
                className="rounded bg-[#DDEFE2] px-0.5 font-medium text-[#2F6B4F] no-underline"
              >
                {token.value}
              </ins>
            );
          }
          return <span key={`${token.value}-${index}`}>{token.value}</span>;
        })}
      </p>

      <div className="mt-3 flex items-start gap-2 border-t border-[#CFE0D5] pt-3">
        <p className="flex-1 text-[0.82rem] leading-relaxed text-[#4C6B58]">{correction.reason}</p>
        <SpeakButton text={correction.corrected} compact label="Hear the correction" />
      </div>
    </div>
  );
}
