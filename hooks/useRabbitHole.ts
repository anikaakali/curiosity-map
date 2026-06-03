"use client";

import type { KeyboardEvent } from "react";
import { useEffect, useRef, useState } from "react";

export type BranchTone = "amber" | "rose" | "violet" | "cyan";
export type SkeletonState = "hidden" | "loading" | "loaded";

export interface BranchCardData {
  id: string;
  label: string;
  tone: BranchTone;
  question: string;
  initiallyDimmed: boolean;
  interactive: boolean;
}

export interface SuggestionData {
  id: string;
  text: string;
}

const startingThreads: SuggestionData[] = [
  {
    id: "thread-1",
    text: "How did the invention of standardized time change the human psyche?",
  },
  {
    id: "thread-2",
    text: "What if we used bioluminescence instead of electricity for street lighting?",
  },
  {
    id: "thread-3",
    text: "Does architecture influence the rate of crime in high-density cities?",
  },
];

const branchCards: BranchCardData[] = [
  {
    id: "historical",
    label: "Historical",
    tone: "amber",
    question: "Did railway schedules in the 1840s actually invent our modern anxiety?",
    initiallyDimmed: false,
    interactive: true,
  },
  {
    id: "assumption",
    label: "Assumption",
    tone: "rose",
    question: "Is the concept of 'productive time' inherently tied to linear measurement?",
    initiallyDimmed: false,
    interactive: true,
  },
  {
    id: "counterfactual",
    label: "Counterfactual",
    tone: "violet",
    question: "What if we still lived by solar events instead of mechanical seconds?",
    initiallyDimmed: true,
    interactive: false,
  },
  {
    id: "scale",
    label: "Scale",
    tone: "cyan",
    question: "How does atomic clock precision influence global financial logistics?",
    initiallyDimmed: true,
    interactive: false,
  },
];

export function useRabbitHole() {
  const [query, setQuery] = useState("");
  const [hasStarted, setHasStarted] = useState(false);
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null);
  const [skeletonState, setSkeletonState] = useState<SkeletonState>("hidden");
  const [isMinimapOpen, setIsMinimapOpen] = useState(false);
  const skeletonGroupRef = useRef<HTMLDivElement | null>(null);
  const hasLoadedSkeletonsRef = useRef(false);

  useEffect(() => {
    if (!selectedBranchId) {
      setSkeletonState("hidden");
      return;
    }

    if (!hasLoadedSkeletonsRef.current) {
      setSkeletonState("loading");
    }

    const scrollFrameId = window.requestAnimationFrame(() => {
      skeletonGroupRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    const timeoutId = window.setTimeout(() => {
      setSkeletonState("loaded");
      hasLoadedSkeletonsRef.current = true;
    }, 2000);

    return () => {
      window.cancelAnimationFrame(scrollFrameId);
      window.clearTimeout(timeoutId);
    };
  }, [selectedBranchId]);

  const beginExploration = () => {
    if (query.trim() === "") {
      return;
    }

    setHasStarted(true);
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  const handleQueryKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      beginExploration();
    }
  };

  const handleBranchCardSelect = (branchId: string) => {
    setSelectedBranchId(branchId);
  };

  const toggleMinimap = () => {
    setIsMinimapOpen((currentValue) => !currentValue);
  };

  const activeBranchId = selectedBranchId;

  return {
    query,
    setQuery,
    hasStarted,
    beginExploration,
    handleQueryKeyDown,
    branchCards,
    activeBranchId,
    handleBranchCardSelect,
    skeletonState,
    skeletonGroupRef,
    isMinimapOpen,
    toggleMinimap,
    startingThreads,
    rootQuestion: "How did the invention of standardized time change the human psyche?",
  };
}
