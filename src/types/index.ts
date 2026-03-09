// ─── Domain Types ─────────────────────────────────────────────────────────────

export interface KBNode {
  id: string;
  title: string;
  note: string;
  /** Persisted position on the canvas */
  x?: number;
  y?: number;
}

export interface KBEdge {
  id: string;
  source: string;
  target: string;
  label: string;
}

export interface GraphData {
  nodes: KBNode[];
  edges: KBEdge[];
}
