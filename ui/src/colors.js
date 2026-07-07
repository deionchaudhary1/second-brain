// Stable, sensible color mapping for node types plus the search-highlight
// palette. Kept tiny and deterministic — no dependency on how many types exist.

const TYPE_PALETTE = [
  "#4c8dff", // blue
  "#8b5cf6", // purple
  "#f59e0b", // amber
  "#10b981", // emerald
  "#ef4444", // red
  "#ec4899", // pink
  "#14b8a6", // teal
  "#a3a3a3", // gray
];

// Deterministic hash so a given type always maps to the same palette slot,
// regardless of insertion order.
function hashString(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function typeColor(type) {
  const key = type || "untyped";
  return TYPE_PALETTE[hashString(key) % TYPE_PALETTE.length];
}

export function typeRadius(type) {
  // Room to grow: different types could get different sizes. For now a stable
  // base size; "concept" (the current type) gets a touch larger.
  const key = type || "untyped";
  return key === "concept" ? 7 : 6;
}

// Seed (hop 0), 1-hop, 2-hop+ colors for the retrieval highlight.
export const HOP_COLORS = [
  "#facc15", // seed  — gold
  "#fb923c", // 1-hop — orange
  "#38bdf8", // 2-hop — sky
];

export const DIM_ALPHA = 0.15;
