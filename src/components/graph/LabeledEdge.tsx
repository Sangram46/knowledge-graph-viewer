"use client";

import React, { memo } from "react";
import {
  BaseEdge,
  EdgeProps,
  getBezierPath,
  EdgeLabelRenderer,
} from "@xyflow/react";
import { motion } from "framer-motion";
import { useGraphStore } from "@/store/graphStore";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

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
  const highlightedNodeIds = useGraphStore((s) => s.highlightedNodeIds);
  const deleteEdge = useGraphStore((s) => s.deleteEdge);

  const isConnectedToSelected =
    selectedNodeId !== null &&
    (source === selectedNodeId || target === selectedNodeId);
  const isDimmed =
    selectedNodeId !== null &&
    !isConnectedToSelected;

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const label = (data as { label?: string })?.label ?? "";

  return (
    <>
      <BaseEdge
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          stroke: isConnectedToSelected ? "#6366f1" : "#94a3b8",
          strokeWidth: isConnectedToSelected ? 2.5 : 1.5,
          opacity: isDimmed ? 0.15 : 1,
          transition: "all 0.3s ease",
        }}
      />
      <EdgeLabelRenderer>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: isDimmed ? 0.15 : 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          style={{
            position: "absolute",
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            pointerEvents: "all",
          }}
          className="nodrag nopan"
        >
          <div
            className={cn(
              "group flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border shadow-sm",
              isConnectedToSelected
                ? "bg-indigo-100 text-indigo-700 border-indigo-300 dark:bg-indigo-900/80 dark:text-indigo-300 dark:border-indigo-600"
                : "bg-white text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-600"
            )}
          >
            <span>{label}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteEdge(id);
              }}
              className="hidden group-hover:flex items-center justify-center w-3.5 h-3.5 rounded-full bg-red-100 text-red-500 hover:bg-red-500 hover:text-white transition-colors dark:bg-red-900/50 dark:text-red-400"
              title="Delete edge"
            >
              <X size={8} />
            </button>
          </div>
        </motion.div>
      </EdgeLabelRenderer>
    </>
  );
}

export default memo(LabeledEdge);
