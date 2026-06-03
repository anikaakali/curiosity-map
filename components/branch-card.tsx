"use client";

import type { BranchCardData } from "@/hooks/useRabbitHole";

interface BranchCardProps {
  card: BranchCardData;
  isActive: boolean;
  isDimmed: boolean;
  onSelect?: (branchId: string) => void;
}

const toneStyles: Record<
  BranchCardData["tone"],
  {
    labelClasses: string;
    hoverClasses: string;
  }
> = {
  amber: {
    labelClasses: "border-amber-500/20 text-amber-200 bg-amber-500/5",
    hoverClasses:
      "hover:shadow-[0_0_25px_-5px_rgba(245,158,11,0.15)] hover:border-[rgba(245,158,11,0.3)]",
  },
  rose: {
    labelClasses: "border-rose-500/20 text-rose-200 bg-rose-500/5",
    hoverClasses:
      "hover:shadow-[0_0_25px_-5px_rgba(244,63,94,0.15)] hover:border-[rgba(244,63,94,0.3)]",
  },
  violet: {
    labelClasses: "border-violet-500/20 text-violet-200 bg-violet-500/5",
    hoverClasses:
      "hover:shadow-[0_0_25px_-5px_rgba(139,92,246,0.15)] hover:border-[rgba(139,92,246,0.3)]",
  },
  cyan: {
    labelClasses: "border-cyan-500/20 text-cyan-200 bg-cyan-500/5",
    hoverClasses:
      "hover:shadow-[0_0_25px_-5px_rgba(6,182,212,0.15)] hover:border-[rgba(6,182,212,0.3)]",
  },
};

export function BranchCard({ card, isActive, isDimmed, onSelect }: BranchCardProps) {
  const toneStyle = toneStyles[card.tone];
  const isInteractive = Boolean(onSelect && card.interactive);

  return (
    <div
      className={[
        "group relative p-6 rounded-2xl border bg-white/[0.01] transition-all duration-500 hover:-translate-y-1 cursor-pointer",
        toneStyle.hoverClasses,
        isActive ? "border-white/20 bg-white/[0.02]" : "border-white/5",
        isDimmed ? "opacity-40 grayscale-[0.2]" : "",
      ].join(" ")}
      onClick={isInteractive ? () => onSelect?.(card.id) : undefined}
    >
      <div className="flex items-center justify-between mb-3">
        <span className={`text-[9px] uppercase tracking-tighter px-2 py-0.5 rounded border ${toneStyle.labelClasses}`}>
          {card.label}
        </span>
        <iconify-icon
          icon="lucide:arrow-right"
          className="text-xs opacity-0 group-hover:opacity-40 transition-opacity"
        />
      </div>
      <p className="serif text-lg text-white/80 leading-relaxed">{card.question}</p>
    </div>
  );
}
