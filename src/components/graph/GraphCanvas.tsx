"use client";

import React, { useCallback, useEffect, useMemo, useRef } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  NodeChange,
  EdgeChange,
  BackgroundVariant,
  ConnectionMode,
  Connection,
  MarkerType,
  useReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useGraphStore } from "@/store/graphStore";
import TopicNode from "./TopicNode";
import LabeledEdge from "./LabeledEdge";

// ─── Node Types ──────────────────────────────────────────────────────────────

const nodeTypes = { topic: TopicNode };
const edgeTypes = { labeled: LabeledEdge };

// ─── Layout Helper ───────────────────────────────────────────────────────────

function circularLayout(count: number, centerX = 0, centerY = 0, radius = 280) {
  return Array.from({ length: count }, (_, i) => {
    const angle = (2 * Math.PI * i) / count - Math.PI / 2;
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  });
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function GraphCanvas() {
  const storeNodes = useGraphStore((s) => s.nodes);
  const storeEdges = useGraphStore((s) => s.edges);
  const selectNode = useGraphStore((s) => s.selectNode);
  const updateNodePosition = useGraphStore((s) => s.updateNodePosition);
  const addEdge = useGraphStore((s) => s.addEdge);

  const { fitView } = useReactFlow();

  // Track previous node count to detect additions
  const prevNodeCount = useRef(storeNodes.length);

  // ── Map store data → React Flow nodes ────────────────────────────────────

  const positions = useMemo(
    () => circularLayout(storeNodes.length),
    // Only recalculate when the number of nodes changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [storeNodes.length]
  );

  const flowNodes: Node[] = useMemo(
    () =>
      storeNodes.map((n, i) => ({
        id: n.id,
        type: "topic",
        position: {
          x: n.x ?? positions[i]?.x ?? i * 200,
          y: n.y ?? positions[i]?.y ?? 0,
        },
        data: { label: n.title, note: n.note },
      })),
    [storeNodes, positions]
  );

  const flowEdges: Edge[] = useMemo(
    () =>
      storeEdges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        type: "labeled",
        animated: false,
        data: { label: e.label },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 16,
          height: 16,
          color: "#94a3b8",
        },
      })),
    [storeEdges]
  );

  // ── React Flow internal state ────────────────────────────────────────────

  const [nodes, setNodes, onNodesChange] = useNodesState(flowNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(flowEdges);

  // Sync store → React Flow when store data changes
  useEffect(() => {
    setNodes(flowNodes);
  }, [flowNodes, setNodes]);

  useEffect(() => {
    setEdges(flowEdges);
  }, [flowEdges, setEdges]);

  // Auto fit view on first load and when nodes are added
  useEffect(() => {
    if (storeNodes.length !== prevNodeCount.current) {
      prevNodeCount.current = storeNodes.length;
      setTimeout(() => fitView({ padding: 0.2, duration: 400 }), 50);
    }
  }, [storeNodes.length, fitView]);

  // ── Handlers ─────────────────────────────────────────────────────────────

  const handleNodesChange = useCallback(
    (changes: NodeChange[]) => {
      onNodesChange(changes);
      // Persist position after drag
      for (const change of changes) {
        if (
          change.type === "position" &&
          change.dragging === false &&
          change.position
        ) {
          updateNodePosition(change.id, change.position.x, change.position.y);
        }
      }
    },
    [onNodesChange, updateNodePosition]
  );

  const handleEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      onEdgesChange(changes);
    },
    [onEdgesChange]
  );

  const handleConnect = useCallback(
    (connection: Connection) => {
      if (connection.source && connection.target) {
        addEdge(connection.source, connection.target, "relates to");
      }
    },
    [addEdge]
  );

  const handlePaneClick = useCallback(() => {
    selectNode(null);
  }, [selectNode]);

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={handleNodesChange}
        onEdgesChange={handleEdgesChange}
        onConnect={handleConnect}
        onPaneClick={handlePaneClick}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        connectionMode={ConnectionMode.Loose}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.1}
        maxZoom={2}
        defaultEdgeOptions={{
          type: "labeled",
          animated: false,
        }}
        proOptions={{ hideAttribution: true }}
        className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800"
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="#cbd5e1"
          className="dark:opacity-20"
        />
        <Controls
          className="!bg-white/80 !backdrop-blur-sm !border-slate-200 !rounded-xl !shadow-lg dark:!bg-slate-800/80 dark:!border-slate-600"
          showInteractive={false}
        />
        <MiniMap
          nodeStrokeWidth={3}
          nodeColor={(n) => {
            if (n.type === "topic") return "#6366f1";
            return "#94a3b8";
          }}
          className="!bg-white/80 !backdrop-blur-sm !border-slate-200 !rounded-xl !shadow-lg dark:!bg-slate-800/80 dark:!border-slate-600"
          maskColor="rgba(0,0,0,0.08)"
        />
      </ReactFlow>
    </div>
  );
}
