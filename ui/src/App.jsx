import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import ForceGraph2D from "react-force-graph-2d";
import { typeColor, typeRadius, HOP_COLORS, DIM_ALPHA } from "./colors.js";
import SidePanel from "./SidePanel.jsx";

// Measure a DOM node so the canvas graph fills its container.
function useSize() {
  const ref = useRef(null);
  const [size, setSize] = useState({ width: 800, height: 600 });
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const update = () =>
      setSize({ width: el.clientWidth, height: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size];
}

// Resolve a link endpoint to a node id (react-force-graph mutates
// source/target into node object references after the first tick).
function endpointId(end) {
  return typeof end === "object" && end !== null ? end.id : end;
}

export default function App() {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [loadError, setLoadError] = useState(null);

  const [selectedId, setSelectedId] = useState(null);
  const [contentById, setContentById] = useState({}); // id -> markdown body

  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchResult, setSearchResult] = useState(null); // full retrieve() payload
  const [searchError, setSearchError] = useState(null);

  const [paneRef, size] = useSize();
  const fgRef = useRef(null);
  const hasFitGraph = useRef(false);

  // Load nodes + edges once on mount.
  useEffect(() => {
    Promise.all([
      fetch("/api/nodes").then((r) => r.json()),
      fetch("/api/edges").then((r) => r.json()),
    ])
      .then(([nodeRows, edgeRows]) => {
        setNodes(nodeRows);
        setEdges(edgeRows);
      })
      .catch((err) =>
        setLoadError(
          `Failed to load graph from API (is \`npm run ui:api\` running on :3001?): ${err.message}`
        )
      );
  }, []);

  // Lazily fetch a node's markdown body when it's first selected, cache it.
  useEffect(() => {
    if (selectedId == null || contentById[selectedId] !== undefined) return;
    let cancelled = false;
    fetch(`/api/content?id=${selectedId}`)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) {
          setContentById((cur) => ({
            ...cur,
            [selectedId]: data.content ?? "",
          }));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setContentById((cur) => ({ ...cur, [selectedId]: "" }));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [selectedId, contentById]);

  // Stable graph payload for the force simulation — only changes when the
  // underlying data changes, so selection/search re-paints don't re-heat it.
  const graphData = useMemo(
    () => ({
      nodes: nodes.map((n) => ({ ...n })),
      links: edges.map((e) => ({
        source: e.src,
        target: e.dst,
        type: e.type,
        weight: e.weight,
      })),
    }),
    [nodes, edges]
  );

  const nodeById = useMemo(() => {
    const m = new Map();
    for (const n of nodes) m.set(n.id, n);
    return m;
  }, [nodes]);

  // Undirected adjacency for neighbor highlighting.
  const neighborMap = useMemo(() => {
    const m = new Map();
    for (const n of nodes) m.set(n.id, new Set());
    for (const e of edges) {
      if (m.has(e.src)) m.get(e.src).add(e.dst);
      if (m.has(e.dst)) m.get(e.dst).add(e.src);
    }
    return m;
  }, [nodes, edges]);

  // Map of nodeId -> { hopDistance, isSeed, distance } for the active search.
  const searchMap = useMemo(() => {
    if (!searchResult) return null;
    const m = new Map();
    for (const n of searchResult.nodes) {
      m.set(n.id, {
        hopDistance: n.hopDistance,
        isSeed: n.isSeed,
        distance: n.distance,
      });
    }
    return m;
  }, [searchResult]);

  const selectedNeighbors = useMemo(
    () => (selectedId != null ? neighborMap.get(selectedId) : null),
    [selectedId, neighborMap]
  );

  const distinctTypes = useMemo(
    () => [...new Set(nodes.map((n) => n.type || "untyped"))].sort(),
    [nodes]
  );

  // ---- Rendering callbacks -------------------------------------------------

  const paintNode = useCallback(
    (node, ctx, globalScale) => {
      const type = node.type || "untyped";
      const radius = typeRadius(type);
      let fill = typeColor(type);
      let alpha = 1;
      let ring = null; // { color, width }

      // Search highlighting takes over the fill / dimming.
      if (searchMap) {
        const hit = searchMap.get(node.id);
        if (!hit) {
          alpha = DIM_ALPHA;
        } else {
          fill = HOP_COLORS[Math.min(hit.hopDistance, HOP_COLORS.length - 1)];
          if (hit.isSeed) ring = { color: "#ffffff", width: 2.5 };
        }
      }

      // Selection / neighbor rings sit on top of search state.
      if (selectedId === node.id) {
        ring = { color: "#ffffff", width: 3 };
      } else if (selectedNeighbors && selectedNeighbors.has(node.id)) {
        ring = { color: "#4c8dff", width: 2 };
        if (searchMap && !searchMap.get(node.id)) alpha = 1; // undim neighbors of selection
      }

      ctx.globalAlpha = alpha;

      ctx.beginPath();
      ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = fill;
      ctx.fill();

      if (ring) {
        ctx.lineWidth = ring.width;
        ctx.strokeStyle = ring.color;
        ctx.stroke();
      }

      // Label — the human title when a note has one, falling back to the
      // wikilink name for notes that predate the title backfill.
      const label = node.title || node.name;
      const fontSize = Math.max(10 / globalScale, 3);
      ctx.font = `${fontSize}px -apple-system, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillStyle = alpha < 1 ? "rgba(230,232,236,0.4)" : "#e6e8ec";
      ctx.fillText(label, node.x, node.y + radius + 1);

      ctx.globalAlpha = 1;
    },
    [searchMap, selectedId, selectedNeighbors]
  );

  // Hit area for clicks (needed because we use a custom nodeCanvasObject).
  const paintPointerArea = useCallback((node, color, ctx) => {
    const radius = typeRadius(node.type || "untyped") + 2;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
    ctx.fill();
  }, []);

  const linkColor = useCallback(
    (link) => {
      const s = endpointId(link.source);
      const t = endpointId(link.target);

      // Emphasize edges incident to the selected node.
      if (selectedId != null && (s === selectedId || t === selectedId)) {
        return "rgba(76,141,255,0.9)";
      }
      // Dim edges that don't connect two in-subgraph nodes during a search.
      if (searchMap) {
        const inSub = searchMap.has(s) && searchMap.has(t);
        return inSub ? "rgba(120,200,140,0.6)" : "rgba(140,147,161,0.08)";
      }
      return "rgba(140,147,161,0.35)";
    },
    [selectedId, searchMap]
  );

  const linkWidth = useCallback(
    (link) => {
      const s = endpointId(link.source);
      const t = endpointId(link.target);
      if (selectedId != null && (s === selectedId || t === selectedId)) return 2;
      return 1;
    },
    [selectedId]
  );

  // ---- Actions -------------------------------------------------------------

  const fitInitialGraph = useCallback(() => {
    const graph = fgRef.current;
    if (hasFitGraph.current || !nodes.length || !graph) return;

    const padding = Math.min(72, size.width / 4, size.height / 4);
    graph.zoomToFit(0, padding);
    // A sparse vault can otherwise fill the viewport with a single node.
    if (graph.zoom() > 4) graph.zoom(4);
    hasFitGraph.current = true;
  }, [nodes.length, size.width, size.height]);

  const handleNodeClick = useCallback((node) => {
    setSelectedId((cur) => (cur === node.id ? null : node.id));
  }, []);

  const handleBackgroundClick = useCallback(() => setSelectedId(null), []);

  const onSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      const q = query.trim();
      if (!q) return;
      setSearching(true);
      setSearchError(null);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
        setSearchResult(data);
      } catch (err) {
        setSearchError(err.message);
        setSearchResult(null);
      } finally {
        setSearching(false);
      }
    },
    [query]
  );

  const clearSearch = useCallback(() => {
    setSearchResult(null);
    setSearchError(null);
    setQuery("");
  }, []);

  const selectedNode = selectedId != null ? nodeById.get(selectedId) : null;
  const selectedSearchInfo =
    selectedNode && searchMap ? searchMap.get(selectedNode.id) : null;

  return (
    <div className="app">
      <div className="graph-pane" ref={paneRef}>
        <div className="toolbar">
          <form onSubmit={onSubmit}>
            <input
              type="text"
              placeholder="Search the vault (runs retrieve())…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" disabled={searching}>
              {searching ? "Searching…" : "Search"}
            </button>
            {searchResult && (
              <button type="button" className="secondary" onClick={clearSearch}>
                Clear
              </button>
            )}
          </form>
          {searchError && (
            <div className="status-msg error">Search failed: {searchError}</div>
          )}
          {searchResult && !searchError && (
            <div className="status-msg">
              {searchResult.nodes.length} node
              {searchResult.nodes.length === 1 ? "" : "s"} activated
              {" · "}
              {searchResult.nodes.filter((n) => n.isSeed).length} seed
            </div>
          )}
          {loadError && <div className="status-msg error">{loadError}</div>}
        </div>

        {size.width > 0 && (
          <ForceGraph2D
            ref={fgRef}
            width={size.width}
            height={size.height}
            graphData={graphData}
            backgroundColor="#14161a"
            nodeRelSize={6}
            nodeCanvasObject={paintNode}
            nodePointerAreaPaint={paintPointerArea}
            linkColor={linkColor}
            linkWidth={linkWidth}
            linkDirectionalParticles={0}
            onNodeClick={handleNodeClick}
            onBackgroundClick={handleBackgroundClick}
            onEngineStop={fitInitialGraph}
            cooldownTicks={120}
          />
        )}

        <div className="legend">
          <h4>Node types</h4>
          {distinctTypes.map((t) => (
            <div className="legend-row" key={t}>
              <span
                className="legend-swatch"
                style={{ background: typeColor(t) }}
              />
              {t}
            </div>
          ))}
          {searchResult && (
            <>
              <h4 style={{ marginTop: 10 }}>Search highlight</h4>
              <div className="legend-row">
                <span
                  className="legend-swatch"
                  style={{
                    background: HOP_COLORS[0],
                    boxShadow: "0 0 0 2px #fff",
                  }}
                />
                seed (isSeed)
              </div>
              <div className="legend-row">
                <span
                  className="legend-swatch"
                  style={{ background: HOP_COLORS[1] }}
                />
                1-hop neighbor
              </div>
              <div className="legend-row">
                <span
                  className="legend-swatch"
                  style={{ background: HOP_COLORS[2] }}
                />
                2-hop neighbor
              </div>
              <div className="legend-row">
                <span
                  className="legend-swatch"
                  style={{ background: "#3a3f4a" }}
                />
                not activated (dimmed)
              </div>
            </>
          )}
        </div>
      </div>

      <SidePanel
        node={selectedNode}
        searchInfo={selectedSearchInfo}
        content={
          selectedNode
            ? contentById[selectedNode.id] ??
              (searchResult
                ? searchResult.nodes.find((n) => n.id === selectedNode.id)
                    ?.content
                : undefined)
            : undefined
        }
        neighbors={
          selectedNode
            ? [...(neighborMap.get(selectedNode.id) || [])]
                .map((id) => nodeById.get(id))
                .filter(Boolean)
            : []
        }
        onSelectNeighbor={(id) => setSelectedId(id)}
        onClose={() => setSelectedId(null)}
      />
    </div>
  );
}
