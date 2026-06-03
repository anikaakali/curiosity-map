"use client";

import type { Ref } from "react";
import type { SkeletonState } from "@/hooks/useRabbitHole";

interface SkeletonGridProps {
  skeletonState: SkeletonState;
  forwardedRef: Ref<HTMLDivElement>;
}

export function SkeletonGrid({ skeletonState, forwardedRef }: SkeletonGridProps) {
  if (skeletonState === "hidden") {
    return <div ref={forwardedRef} className="hidden grid grid-cols-1 md:grid-cols-2 gap-6 pt-12 border-t border-white/[0.03]" />;
  }

  if (skeletonState === "loading") {
    return (
      <div ref={forwardedRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12 border-t border-white/[0.03]">
        <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] h-32 skeleton-card" />
        <div
          className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] h-32 skeleton-card"
          style={{ animationDelay: "0.1s" }}
        />
        <div
          className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] h-32 skeleton-card"
          style={{ animationDelay: "0.2s" }}
        />
        <div
          className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] h-32 skeleton-card"
          style={{ animationDelay: "0.3s" }}
        />
      </div>
    );
  }

  return (
    <div ref={forwardedRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12 border-t border-white/[0.03]">
      <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.01] border-white/20">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[9px] uppercase tracking-tighter px-2 py-0.5 rounded border border-cyan-500/20 text-cyan-200 bg-cyan-500/5">
            Scale
          </span>
        </div>
        <p className="serif text-lg text-white/90 leading-relaxed">
          At what threshold does an individual life become statistical noise in a time-standardized economy?
        </p>
      </div>
      <div className="opacity-40 p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[9px] uppercase tracking-tighter px-2 py-0.5 rounded border border-violet-500/20 text-violet-200 bg-violet-500/5">
            Counterfactual
          </span>
        </div>
        <p className="serif text-lg text-white/80 leading-relaxed">
          Is the idea of &apos;future planning&apos; an artifact of synchronized clocks?
        </p>
      </div>
    </div>
  );
}
