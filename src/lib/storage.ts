import { GraphData } from "@/types";

const STORAGE_KEY = "kb-graph-data";

/**
 * Load graph data from localStorage. Returns null if nothing is stored.
 */
export function loadGraphData(): GraphData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GraphData;
    // basic shape validation
    if (Array.isArray(parsed.nodes) && Array.isArray(parsed.edges)) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Persist graph data to localStorage.
 */
export function saveGraphData(data: GraphData): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("Failed to save graph data", e);
  }
}
