import { create } from "zustand";
import { nanoid } from "nanoid";
import { KBNode, KBEdge, GraphData } from "@/types";
import { loadGraphData, saveGraphData } from "@/lib/storage";
import { seedNodes, seedEdges } from "@/data/seed";

// ─── Store Shape ─────────────────────────────────────────────────────────────

interface GraphStore {
  /** All nodes in the knowledge base */
  nodes: KBNode[];
  /** All edges (relationships) */
  edges: KBEdge[];
  /** Currently selected node id */
  selectedNodeId: string | null;
  /** Set of highlighted (connected) node ids when a node is selected */
  highlightedNodeIds: Set<string>;
  /** Whether the store has been hydrated from localStorage */
  hydrated: boolean;

  // ── Hydration ──────────────────────────────────────────────────────────────
  hydrate: () => void;

  // ── Selection ──────────────────────────────────────────────────────────────
  selectNode: (id: string | null) => void;

  // ── CRUD: Nodes ────────────────────────────────────────────────────────────
  addNode: (title: string, note?: string) => string;
  updateNode: (id: string, updates: Partial<Pick<KBNode, "title" | "note">>) => void;
  updateNodePosition: (id: string, x: number, y: number) => void;
  deleteNode: (id: string) => void;

  // ── CRUD: Edges ────────────────────────────────────────────────────────────
  addEdge: (source: string, target: string, label: string) => string;
  updateEdge: (id: string, updates: Partial<Pick<KBEdge, "label">>) => void;
  deleteEdge: (id: string) => void;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function persist(state: { nodes: KBNode[]; edges: KBEdge[] }) {
  saveGraphData({ nodes: state.nodes, edges: state.edges });
}

function computeHighlights(edges: KBEdge[], nodeId: string | null): Set<string> {
  if (!nodeId) return new Set();
  const connected = new Set<string>();
  connected.add(nodeId);
  for (const e of edges) {
    if (e.source === nodeId) connected.add(e.target);
    if (e.target === nodeId) connected.add(e.source);
  }
  return connected;
}

// ─── Store ───────────────────────────────────────────────────────────────────

export const useGraphStore = create<GraphStore>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  highlightedNodeIds: new Set(),
  hydrated: false,

  hydrate: () => {
    const saved = loadGraphData();
    if (saved && saved.nodes.length > 0) {
      set({ nodes: saved.nodes, edges: saved.edges, hydrated: true });
    } else {
      // First visit → use seed data
      const data: GraphData = { nodes: seedNodes, edges: seedEdges };
      saveGraphData(data);
      set({ nodes: data.nodes, edges: data.edges, hydrated: true });
    }
  },

  selectNode: (id) => {
    const { edges } = get();
    set({
      selectedNodeId: id,
      highlightedNodeIds: computeHighlights(edges, id),
    });
  },

  addNode: (title, note = "") => {
    const id = nanoid(8);
    const newNode: KBNode = { id, title, note };
    set((s) => {
      const nodes = [...s.nodes, newNode];
      persist({ nodes, edges: s.edges });
      return { nodes };
    });
    return id;
  },

  updateNode: (id, updates) => {
    set((s) => {
      const nodes = s.nodes.map((n) => (n.id === id ? { ...n, ...updates } : n));
      persist({ nodes, edges: s.edges });
      return { nodes };
    });
  },

  updateNodePosition: (id, x, y) => {
    set((s) => {
      const nodes = s.nodes.map((n) => (n.id === id ? { ...n, x, y } : n));
      persist({ nodes, edges: s.edges });
      return { nodes };
    });
  },

  deleteNode: (id) => {
    set((s) => {
      const nodes = s.nodes.filter((n) => n.id !== id);
      const edges = s.edges.filter((e) => e.source !== id && e.target !== id);
      const selectedNodeId = s.selectedNodeId === id ? null : s.selectedNodeId;
      const highlightedNodeIds = selectedNodeId
        ? computeHighlights(edges, selectedNodeId)
        : new Set<string>();
      persist({ nodes, edges });
      return { nodes, edges, selectedNodeId, highlightedNodeIds };
    });
  },

  addEdge: (source, target, label) => {
    const id = `e-${nanoid(6)}`;
    const newEdge: KBEdge = { id, source, target, label };
    set((s) => {
      const edges = [...s.edges, newEdge];
      const highlightedNodeIds = computeHighlights(edges, s.selectedNodeId);
      persist({ nodes: s.nodes, edges });
      return { edges, highlightedNodeIds };
    });
    return id;
  },

  updateEdge: (id, updates) => {
    set((s) => {
      const edges = s.edges.map((e) => (e.id === id ? { ...e, ...updates } : e));
      persist({ nodes: s.nodes, edges });
      return { edges };
    });
  },

  deleteEdge: (id) => {
    set((s) => {
      const edges = s.edges.filter((e) => e.id !== id);
      const highlightedNodeIds = computeHighlights(edges, s.selectedNodeId);
      persist({ nodes: s.nodes, edges });
      return { edges, highlightedNodeIds };
    });
  },
}));
