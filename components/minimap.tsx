"use client";

interface MinimapDockProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function MinimapDock({ isOpen, onToggle }: MinimapDockProps) {
  return (
    <div className="fixed bottom-8 right-8 flex flex-col items-end gap-4">
      <div
        className={[
          "w-48 h-48 bg-[#0f0f0f] border border-white/10 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl relative",
          isOpen ? "block" : "hidden",
        ].join(" ")}
      >
        <svg className="w-full h-full opacity-40">
          <line x1="96" y1="96" x2="130" y2="130" stroke="white" strokeWidth="0.5" />
          <line x1="96" y1="96" x2="60" y2="130" stroke="white" strokeWidth="0.5" />
          <line x1="96" y1="96" x2="130" y2="60" stroke="white" strokeWidth="0.5" />
          <line x1="96" y1="96" x2="60" y2="60" stroke="white" strokeWidth="0.5" />

          <circle cx="96" cy="96" r="3" fill="#06b6d4" />
          <circle cx="130" cy="130" r="2" fill="white" />
          <circle cx="60" cy="130" r="2" fill="white" />
          <circle cx="130" cy="60" r="2" fill="white" />
          <circle cx="60" cy="60" r="2" fill="white" />
        </svg>
        <div className="absolute top-2 left-2 text-[8px] opacity-30 uppercase tracking-widest">
          Map View
        </div>
      </div>

      <button
        type="button"
        onClick={onToggle}
        className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all text-white/50 hover:text-white shadow-xl"
      >
        <iconify-icon icon="lucide:map" className="text-lg" />
      </button>
    </div>
  );
}
