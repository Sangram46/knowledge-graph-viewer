"use client";

import React, { useState } from "react";
import { Brain, RotateCcw, AlertTriangle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useGraphStore } from "@/store/graphStore";
import { saveGraphData } from "@/lib/storage";
import { seedNodes, seedEdges } from "@/data/seed";

export default function Header() {
  const hydrate = useGraphStore((s) => s.hydrate);
  const [showResetModal, setShowResetModal] = useState(false);

  const handleReset = () => {
    saveGraphData({ nodes: seedNodes, edges: seedEdges });
    useGraphStore.setState({
      nodes: [],
      edges: [],
      selectedNodeId: null,
      highlightedNodeIds: new Set(),
    });
    hydrate();
    setShowResetModal(false);
  };

  return (
    <>
      <header className="flex items-center justify-between px-5 py-3 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200/80 dark:border-slate-700/50 z-20">
        <div className="flex items-center gap-3">
          <motion.div
            initial={{ rotate: -10 }}
            animate={{ rotate: 0 }}
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-200/50 dark:shadow-indigo-900/50"
          >
            <Brain size={20} className="text-white" />
          </motion.div>
          <div>
            <h1 className="text-base font-bold text-slate-800 dark:text-slate-100 leading-tight">
              Knowledge Graph
            </h1>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-tight">
              Interactive topic explorer
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowResetModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-600 transition-all"
            title="Reset to seed data"
          >
            <RotateCcw size={13} />
            Reset
          </motion.button>
        </div>
      </header>

      {/* Reset Confirmation Modal */}
      <AnimatePresence>
        {showResetModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
            onClick={() => setShowResetModal(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 16 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full max-w-sm overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between px-5 pt-5 pb-0">
                <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center shrink-0">
                  <AlertTriangle size={20} className="text-amber-600 dark:text-amber-400" />
                </div>
                <button
                  onClick={() => setShowResetModal(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors -mt-0.5 -mr-1"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="px-5 pt-3 pb-1">
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                  Reset Knowledge Graph?
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                  This will restore the graph to the original seed data.
                  All your custom topics, connections, and layout changes will be permanently removed.
                </p>
              </div>

              {/* Modal Actions */}
              <div className="flex gap-2.5 px-5 pt-4 pb-5">
                <button
                  onClick={() => setShowResetModal(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors shadow-sm shadow-red-200 dark:shadow-red-900/50 flex items-center justify-center gap-1.5"
                >
                  <RotateCcw size={13} />
                  Reset Graph
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
