"use client";

import dynamic from "next/dynamic";

// Dynamic import to avoid SSR issues with React Flow & Framer Motion
const KnowledgeGraphApp = dynamic(
  () => import("@/components/KnowledgeGraphApp"),
  {
    ssr: false,
    loading: () => (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Loading knowledge graph...
          </p>
        </div>
      </div>
    ),
  }
);

export default function Home() {
  return <KnowledgeGraphApp />;
}
