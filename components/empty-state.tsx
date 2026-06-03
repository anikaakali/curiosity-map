"use client";

import type { SuggestionData } from "@/hooks/useRabbitHole";

interface EmptyStateProps {
  suggestions: SuggestionData[];
}

export function EmptyState({ suggestions }: EmptyStateProps) {
  return (
    <div className="space-y-6 flex flex-col items-center">
      <p className="text-[10px] uppercase tracking-widest opacity-20">Starting Threads</p>
      <div className="space-y-4 w-full flex flex-col items-center">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion.id}
            type="button"
            className="serif text-lg opacity-30 hover:opacity-100 transition-opacity cursor-pointer text-center italic"
          >
            &quot;{suggestion.text}&quot;
          </button>
        ))}
      </div>
    </div>
  );
}
