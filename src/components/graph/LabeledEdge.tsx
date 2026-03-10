"use client";

import React, { memo, useCallback, useState } from "react";
import { EdgeProps, getBezierPath, EdgeLabelRenderer } from "@xyflow/react";
import { motion, AnimatePresence } from "framer-motion";
import { useGraphStore } from "@/store/graphStore";
import { X, ArrowRight, Trash2 } from "lucide-react";

function LabeledEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  markerEnd,
  source,
  target,
}: EdgeProps) {
  const selectedNodeId = useGraphStore((s) => s.selectedNodeId);
  const nodes = useGraphStore((s) => s.nodes);
  const deleteEdge = useGraphStore((s) => s.deleteEdge);
  const [showPopup, setShowPopup] = useState(false);

  const isConnectedToSelected =
    selectedNodeId !== null &&
    (source === selectedNodeId || target === selectedNodeId);
  const isDimmed = selectedNodeId !== null && !isConnectedToSelected;

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const label = (data as { label?: string })?.label ?? "";
  const pathId = `edge-path-${id}`;
  const strokeColor = isConnectedToSelected ? "#6366f1" : "#94a3b8";
  const opacity = isDimmed ? 0.15 : 1;

  const sourceName = nodes.find((n) => n.id === source)?.title ?? "Unknown";
  const targetName = nodes.find((n) => n.id === target)?.title ?? "Unknown";

  const onDelete = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      deleteEdge(id);
      setShowPopup(false);
    },
    [deleteEdge, id]
  );

  // Place the label pill at 65% along the straight line (where edges are most spread out)
  const t = 0.5;
  const pillX = sourceX + (targetX - sourceX) * t;
  const pillY = sourceY + (targetY - sourceY) * t;

  return (
    <>
      {/* Edge path */}
      <path
        id={pathId}
        d={edgePath}
        fill="none"
        stroke={strokeColor}
        strokeWidth={isConnectedToSelected ? 2.5 : 1.5}
        markerEnd={markerEnd as string}
        style={{ opacity, transition: "all 0.3s ease" }}
      />

      {/* Label pill + popup via EdgeLabelRenderer (HTML layer, always horizontal & readable) */}
      <EdgeLabelRenderer>
        {/* The label pill on the edge */}
        <div
          style={{
            position: "absolute",
            transform: `translate(-50%, -50%) translate(${pillX}px,${pillY}px)`,
            pointerEvents: "all",
            opacity,
            transition: "opacity 0.3s ease",
          }}
          className="nodrag nopan"
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowPopup((v) => !v);
            }}
            className={`
              px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap
              border shadow-sm cursor-pointer transition-all duration-200
              hover:shadow-md hover:scale-105
              ${
                isConnectedToSelected
                  ? "bg-indigo-500 text-white border-indigo-400 shadow-indigo-200/50"
                  : "bg-slate-700 text-white border-slate-600 shadow-slate-300/30 hover:bg-slate-600"
              }
            `}
          >
            {label}
          </button>
        </div>

        {/* Popup when label is clicked */}
        <AnimatePresence>
          {showPopup && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 4 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              style={{
                position: "absolute",
                transform: `translate(-50%, 0) translate(${pillX}px,${pillY + 18}px)`,
                pointerEvents: "all",
                zIndex: 50,
              }}
              className="nodrag nopan"
            >
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 p-3.5 min-w-[200px] max-w-[260px]">
                {/* Close */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowPopup(false);
                  }}
                  className="absolute top-2 right-2 p-0.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X size={12} />
                </button>

                {/* Relationship display */}
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-2">
                  <span className="font-semibold text-slate-700 dark:text-slate-200 truncate max-w-[80px]">
                    {sourceName}
                  </span>
                  <ArrowRight size={12} className="shrink-0 text-slate-400" />
                  <span className="font-semibold text-slate-700 dark:text-slate-200 truncate max-w-[80px]">
                    {targetName}
                  </span>
                </div>

                {/* Label highlight */}
                <div className="px-2.5 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800/50">
                  <p className="text-sm font-bold text-indigo-700 dark:text-indigo-300 text-center">
                    {label}
                  </p>
                </div>

                {/* Delete action */}
                <button
                  onClick={onDelete}
                  className="mt-2.5 w-full flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 border border-transparent hover:border-red-200 dark:hover:border-red-800/40 transition-all"
                >
                  <Trash2 size={11} />
                  Remove connection
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </EdgeLabelRenderer>
    </>
  );
}

export default memo(LabeledEdge);
