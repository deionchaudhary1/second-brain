import React from "react";
import { typeColor } from "./colors.js";

// Read-only inspector for a selected node: frontmatter + content + neighbors.
export default function SidePanel({
  node,
  searchInfo,
  content,
  neighbors,
  onSelectNeighbor,
  onClose,
}) {
  if (!node) {
    return (
      <div className="side-panel empty">
        Click a node to inspect its frontmatter, content, and neighbors.
        <br />
        <br />
        Use the search box to run the real <code>retrieve()</code> and highlight
        the activated subgraph.
      </div>
    );
  }

  return (
    <div className="side-panel">
      <button className="close-btn" onClick={onClose} title="Close">
        ×
      </button>
      <h2>{node.title || node.name}</h2>
      <span
        className="type-badge"
        style={{ background: typeColor(node.type || "untyped") }}
      >
        {node.type || "untyped"}
      </span>
      {node.date && <span className="date-badge">{node.date}</span>}

      {searchInfo && (
        <div className="status-msg" style={{ marginBottom: 10 }}>
          {searchInfo.isSeed
            ? "Seed node"
            : `${searchInfo.hopDistance}-hop neighbor`}
          {searchInfo.distance != null &&
            ` · distance ${searchInfo.distance.toFixed(4)}`}
        </div>
      )}

      <div className="field-label">Description</div>
      <div className="description">
        {node.description || <em>(none)</em>}
      </div>

      {/* The wikilink key, shown because it is what [[links]] must match — it is
          the note's identity, whereas the heading above is only a display label. */}
      <div className="field-label">Wikilink name</div>
      <div className="description">
        <code>{node.name}</code>
      </div>

      <div className="field-label">Path</div>
      <div className="description">
        <code>{node.path}</code>
      </div>

      <div className="field-label">Tags</div>
      <div className="tags">
        {node.tags && node.tags.length ? (
          node.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))
        ) : (
          <em style={{ color: "var(--text-dim)" }}>(none)</em>
        )}
      </div>

      <div className="field-label">
        Neighbors ({neighbors.length})
      </div>
      <ul className="neighbors" style={{ paddingLeft: 18, margin: 0 }}>
        {neighbors.length ? (
          neighbors.map((n) => (
            <li key={n.id} onClick={() => onSelectNeighbor(n.id)}>
              {n.title || n.name}
            </li>
          ))
        ) : (
          <li style={{ color: "var(--text-dim)", cursor: "default" }}>
            (no linked neighbors)
          </li>
        )}
      </ul>

      <div className="field-label">Content</div>
      <div className="content">
        {content === undefined ? (
          <em style={{ color: "var(--text-dim)" }}>Loading…</em>
        ) : content === "" ? (
          <em style={{ color: "var(--text-dim)" }}>(empty)</em>
        ) : (
          content
        )}
      </div>
    </div>
  );
}
