"use client";

import type { KeyboardEvent } from "react";

interface HeaderSearchProps {
  query: string;
  onQueryChange: (query: string) => void;
  onBeginExploration: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
}

export function HeaderSearch({
  query,
  onQueryChange,
  onBeginExploration,
  onKeyDown,
}: HeaderSearchProps) {
  return (
    <header className="w-full pt-16 pb-12 flex flex-col items-center px-6 sticky top-0 bg-[var(--bg)] z-50 border-b border-white/[0.03]">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-2">
          <h1 className="text-xs tracking-[0.3em] uppercase opacity-40 font-medium">
            Rabbit Hole Mapper
          </h1>
        </div>

        <div className="relative group">
          <input
            type="text"
            placeholder="What are you curious about?"
            className="w-full bg-transparent border-none text-center serif text-2xl md:text-3xl focus:outline-none focus:ring-0 placeholder-white/20 pb-4 appearance-none"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            onKeyDown={onKeyDown}
          />
          <div className="h-px w-0 group-focus-within:w-full bg-white/30 mx-auto transition-all duration-700 ease-out" />

          <button
            type="button"
            onClick={onBeginExploration}
            className="mt-6 px-8 py-2 text-[10px] uppercase tracking-widest border border-white/10 rounded-full hover:bg-white/5 transition-colors text-white/60 hover:text-white"
          >
            Begin Exploration
          </button>
        </div>
      </div>
    </header>
  );
}
