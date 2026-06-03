"use client";

import { EmptyState } from "@/components/empty-state";
import { ExplorationTree } from "@/components/exploration-tree";
import { HeaderSearch } from "@/components/header-search";
import { MinimapDock } from "@/components/minimap";
import { useRabbitHole } from "@/hooks/useRabbitHole";

export function RabbitHoleApp() {
  const rabbitHole = useRabbitHole();

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderSearch
        query={rabbitHole.query}
        onQueryChange={rabbitHole.setQuery}
        onBeginExploration={rabbitHole.beginExploration}
        onKeyDown={rabbitHole.handleQueryKeyDown}
      />

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-12 space-y-12 pb-32">
        {!rabbitHole.hasStarted ? (
          <EmptyState suggestions={rabbitHole.startingThreads} />
        ) : (
          <ExplorationTree
            rootQuestion={rabbitHole.rootQuestion}
            branchCards={rabbitHole.branchCards}
            activeBranchId={rabbitHole.activeBranchId}
            onBranchSelect={rabbitHole.handleBranchCardSelect}
            skeletonState={rabbitHole.skeletonState}
            skeletonGroupRef={rabbitHole.skeletonGroupRef}
          />
        )}
      </main>

      <MinimapDock isOpen={rabbitHole.isMinimapOpen} onToggle={rabbitHole.toggleMinimap} />
    </div>
  );
}
