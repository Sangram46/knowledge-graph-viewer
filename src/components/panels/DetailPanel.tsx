"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGraphStore } from "@/store/graphStore";
import { X, Trash2, Save, FileText, Link } from "lucide-react";

export default function DetailPanel() {
  const selectedNodeId = useGraphStore((s) => s.selectedNodeId);
  const nodes = useGraphStore((s) => s.nodes);
  const edges = useGraphStore((s) => s.edges);
  const selectNode = useGraphStore((s) => s.selectNode);
  const updateNode = useGraphStore((s) => s.updateNode);
  const deleteNode = useGraphStore((s) => s.deleteNode);
  const deleteEdge = useGraphStore((s) => s.deleteEdge);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) ?? null;

  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [hasChanges, setHasChanges] = useState(false);

  // Sync form state when selection changes
  useEffect(() => {
    if (selectedNode) {
      setTitle(selectedNode.title);
      setNote(selectedNode.note);
      setHasChanges(false);
    }
  }, [selectedNode]);

  const connectedEdges = edges.filter(
    (e) => e.source === selectedNodeId || e.target === selectedNodeId
  );

  const connectedNodes = connectedEdges.map((e) => {
    const otherId = e.source === selectedNodeId ? e.target : e.source;
    const otherNode = nodes.find((n) => n.id === otherId);
    return { edge: e, node: otherNode, direction: e.source === selectedNodeId ? "out" : "in" };
  });

  const handleSave = useCallback(() => {
    if (selectedNodeId && hasChanges) {
      updateNode(selectedNodeId, { title: title.trim() || "Untitled", note });
      setHasChanges(false);
    }
  }, [selectedNodeId, title, note, hasChanges, updateNode]);

  const handleDelete = useCallback(() => {
    if (selectedNodeId) {
      deleteNode(selectedNodeId);
    }
  }, [selectedNodeId, deleteNode]);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    setHasChanges(true);
  };

  const handleNoteChange = (val: string) => {
    setNote(val);
    setHasChanges(true);
  };

  // Auto-save on blur
  const handleBlur = () => {
    if (hasChanges) handleSave();
  };

  return (
    <AnimatePresence mode="wait">
      {selectedNode && (
        <motion.div
          key={selectedNode.id}
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="w-[380px] h-full bg-white/95 backdrop-blur-xl border-l border-slate-200 shadow-2xl flex flex-col overflow-hidden dark:bg-slate-900/95 dark:border-slate-700"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-700/50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center">
                <FileText size={16} className="text-indigo-600 dark:text-indigo-400" />
              </div>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Node Details
              </span>
            </div>
            <button
              onClick={() => selectNode(null)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                Title
              </label>
              <input
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                onBlur={handleBlur}
                onKeyDown={(e) => e.key === "Enter" && handleSave()}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-400/50 focus:border-indigo-400 transition-all"
                placeholder="Enter title..."
              />
            </div>

            {/* Note */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                Note
              </label>
              <textarea
                value={note}
                onChange={(e) => handleNoteChange(e.target.value)}
                onBlur={handleBlur}
                rows={6}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-400/50 focus:border-indigo-400 transition-all resize-none"
                placeholder="Write your notes here..."
              />
            </div>

            {/* Save indicator */}
            <AnimatePresence>
              {hasChanges && (
                <motion.button
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  onClick={handleSave}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500 text-white text-xs font-medium hover:bg-indigo-600 transition-colors shadow-sm"
                >
                  <Save size={12} />
                  Save changes
                </motion.button>
              )}
            </AnimatePresence>

            {/* Connected Nodes */}
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <Link size={12} className="text-slate-400" />
                <label className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Connections ({connectedNodes.length})
                </label>
              </div>
              {connectedNodes.length === 0 ? (
                <p className="text-xs text-slate-400 dark:text-slate-500 italic">
                  No connections yet
                </p>
              ) : (
                <div className="space-y-1.5">
                  {connectedNodes.map(({ edge, node, direction }) => (
                    <motion.div
                      key={edge.id}
                      layout
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="group flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                          {direction === "out" ? "→" : "←"}
                        </span>
                        <button
                          onClick={() => node && selectNode(node.id)}
                          className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        >
                          {node?.title ?? "Unknown"}
                        </button>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 bg-slate-200/60 dark:bg-slate-700 px-1.5 py-0.5 rounded-full whitespace-nowrap">
                          {edge.label}
                        </span>
                      </div>
                      <button
                        onClick={() => deleteEdge(edge.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 rounded-md hover:bg-red-100 dark:hover:bg-red-900/30 text-red-400 hover:text-red-600 transition-all"
                        title="Remove connection"
                      >
                        <X size={12} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-700/50">
            <button
              onClick={handleDelete}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 text-xs font-medium transition-colors w-full justify-center"
            >
              <Trash2 size={13} />
              Delete Node
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
