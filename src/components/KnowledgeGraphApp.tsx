"use client";

import React, { useEffect } from "react";
import { ReactFlowProvider } from "@xyflow/react";
import { useGraphStore } from "@/store/graphStore";
import GraphCanvas from "@/components/graph/GraphCanvas";
import DetailPanel from "@/components/panels/DetailPanel";
import Toolbar from "@/components/panels/Toolbar";
import Header from "@/components/layout/Header";

export default function KnowledgeGraphApp() {
  const hydrate = useGraphStore((s) => s.hydrate);
  const hydrated = useGraphStore((s) => s.hydrated);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (!hydrated) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-500 dark:text-slate-400">Loading knowledge graph...</p>
        </div>
      </div>
    );
  }

  return (
    <ReactFlowProvider>
      <div className="h-screen w-screen flex flex-col overflow-hidden bg-slate-50 dark:bg-slate-900">
        <Header />
        <div className="flex-1 flex relative overflow-hidden">
          <div className="flex-1 relative">
            <Toolbar />
            <GraphCanvas />
          </div>
          <DetailPanel />
        </div>
      </div>
    </ReactFlowProvider>
  );
}
