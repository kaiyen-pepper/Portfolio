import type { PublicNode } from "@/lib/public-content";
import { getProjectTier } from "@/lib/tree-layout";

function statusLabel(status: PositionedNode["status"]): string {
  return status === "in-development" ? "In development" : status === "shipped" ? "Shipped" : "Planned";
}

export function NodeCard<T extends PublicNode>({
  node,
  selected = false,
  dimmed = false,
  onSelect,
  cardRef,
}: {
  node: T;
  selected?: boolean;
  dimmed?: boolean;
  onSelect: (node: T, opener: HTMLButtonElement) => void;
  cardRef?: (element: HTMLButtonElement | null) => void;
}) {
  return (
    <button
      type="button"
      ref={cardRef}
      className={`node-card${selected ? " is-selected" : ""}${dimmed ? " is-dimmed" : ""}`}
      data-tier={getProjectTier(node.dates)}
      aria-expanded={selected}
      aria-haspopup="dialog"
      aria-label={`View details for ${node.title}`}
      onClick={(event) => onSelect(node, event.currentTarget)}
    >
      <span className="node-category">{node.category}</span>
      <span className="node-card-title">{node.title}</span>
      <span className="node-date">{node.dates}</span>
      <span className="node-card-description">{node.one_line}</span>
      <span className="node-meta">
        <span>Status: {statusLabel(node.status)}</span>
        <span>Result: {node.result}</span>
      </span>
    </button>
  );
}
