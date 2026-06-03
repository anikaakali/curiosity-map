"use client";

import type { Ref } from "react";
import { BranchCard } from "@/components/branch-card";
import { SkeletonGrid } from "@/components/skeleton-grid";
import type { BranchCardData, SkeletonState } from "@/hooks/useRabbitHole";

interface ExplorationTreeProps {
  rootQuestion: string;
  branchCards: BranchCardData[];
  activeBranchId: string | null;
  onBranchSelect: (branchId: string) => void;
  skeletonState: SkeletonState;
  skeletonGroupRef: Ref<HTMLDivElement>;
}

export function ExplorationTree({
  rootQuestion,
  branchCards,
  activeBranchId,
  onBranchSelect,
  skeletonState,
  skeletonGroupRef,
}: ExplorationTreeProps) {
  return (
    <div id="tree-container" className="space-y-8">
      <div className="relative">
        <div className="p-8 rounded-3xl border border-white/20 bg-white/[0.02]">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border border-cyan-500/20 text-cyan-200 bg-cyan-500/10">
              Origin
            </span>
          </div>
          <p className="serif text-2xl leading-relaxed">{rootQuestion}</p>
        </div>

        <div className="ml-8 mt-12 space-y-12 relative">
          <div className="absolute -left-8 top-0 bottom-0 w-[1px] bg-gradient-to-b from-white/10 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {branchCards.map((card) => (
              <BranchCard
                key={card.id}
                card={card}
                isActive={activeBranchId === card.id}
                isDimmed={
                  activeBranchId !== null
                    ? activeBranchId !== card.id
                    : card.initiallyDimmed
                }
                onSelect={onBranchSelect}
              />
            ))}
          </div>

          <SkeletonGrid skeletonState={skeletonState} forwardedRef={skeletonGroupRef} />
        </div>
      </div>
    </div>
  );
}
