"use client";

import React, { memo, useCallback } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { motion } from "framer-motion";
import { useGraphStore } from "@/store/graphStore";
import { cn } from "@/lib/utils";

interface TopicNodeData {
  label: string;
  note: string;
  [key: string]: unknown;
}

function TopicNode({ id, data }: NodeProps & { data: TopicNodeData }) {
  const selectedNodeId = useGraphStore((s) => s.selectedNodeId);
  const highlightedNodeIds = useGraphStore((s) => s.highlightedNodeIds);
  const selectNode = useGraphStore((s) => s.selectNode);

  const isSelected = selectedNodeId === id;
  const isHighlighted = highlightedNodeIds.has(id);
  const isDimmed = selectedNodeId !== null && !isHighlighted;

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      selectNode(isSelected ? null : id);
    },
    [id, isSelected, selectNode]
  );

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{
        scale: 1,
        opacity: isDimmed ? 0.35 : 1,
      }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      onClick={handleClick}
      className={cn(
        "px-4 py-3 rounded-xl border-2 shadow-lg cursor-pointer select-none min-w-[120px] max-w-[200px] backdrop-blur-sm transition-colors duration-200",
        isSelected
          ? "border-indigo-500 bg-indigo-50/90 shadow-indigo-200/60 ring-2 ring-indigo-400/50 dark:bg-indigo-950/80 dark:border-indigo-400 dark:shadow-indigo-900/40"
          : isHighlighted
          ? "border-emerald-400 bg-emerald-50/80 shadow-emerald-200/50 dark:bg-emerald-950/70 dark:border-emerald-500"
          : "border-slate-200 bg-white/90 hover:border-slate-300 hover:shadow-xl dark:border-slate-600 dark:bg-slate-800/90 dark:hover:border-slate-500"
      )}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2.5 !h-2.5 !bg-indigo-400 !border-2 !border-white dark:!border-slate-800 !-top-1.5"
      />
      <div className="text-center">
        <div className="font-semibold text-sm text-slate-800 dark:text-slate-100 truncate">
          {data.label}
        </div>
        {data.note && (
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-tight">
            {data.note}
          </div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2.5 !h-2.5 !bg-indigo-400 !border-2 !border-white dark:!border-slate-800 !-bottom-1.5"
      />
    </motion.div>
  );
}

export default memo(TopicNode);
