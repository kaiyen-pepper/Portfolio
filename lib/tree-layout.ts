import presentationJson from "@/content/presentation.json";
import type { PublicEdge, PublicNode } from "@/lib/public-content";

export type TreeTier = "canopy" | "mid" | "trunk";
export type TreeSide = "left" | "right";

export interface NodePresentation {
  nodeId: string;
  branch: string;
  dateRange: string;
  tier: TreeTier;
  parentNodeId: string | null;
  side: TreeSide;
  order: number;
}

export type PositionedNode = PublicNode & NodePresentation;

const presentation = presentationJson as NodePresentation[];
const tierOrder: Record<TreeTier, number> = { canopy: 0, mid: 1, trunk: 2 };

export function getTreeNodes(nodes: PublicNode[]): PositionedNode[] {
  const byId = new Map(presentation.map((item) => [item.nodeId, item]));
  return nodes
    .map((node) => {
      const placement = byId.get(node.id);
      if (!placement) throw new Error(`Missing approved tree placement for node "${node.id}".`);
      return { ...node, ...placement };
    })
    .sort((a, b) => tierOrder[a.tier] - tierOrder[b.tier] || a.order - b.order);
}

export function getApprovedNodeEdges(edges: PublicEdge[]): PublicEdge[] {
  return edges.filter((edge) => edge.approved === "yes");
}

export function getHighlightedNodeIds(
  selectedId: string | null,
  nodes: PositionedNode[],
  edges: PublicEdge[],
): Set<string> {
  const highlighted = new Set<string>();
  if (!selectedId) return highlighted;
  highlighted.add(selectedId);
  let current = nodes.find((node) => node.id === selectedId);
  while (current?.parentNodeId) {
    highlighted.add(current.parentNodeId);
    current = nodes.find((node) => node.id === current?.parentNodeId);
  }
  let changed = true;
  while (changed) {
    changed = false;
    for (const node of nodes) {
      if (!node.parentNodeId) continue;
      if (highlighted.has(node.id) && !highlighted.has(node.parentNodeId)) {
        highlighted.add(node.parentNodeId);
        changed = true;
      }
      if (highlighted.has(node.parentNodeId) && !highlighted.has(node.id)) {
        highlighted.add(node.id);
        changed = true;
      }
    }
    for (const edge of edges) {
      if (edge.approved !== "yes") continue;
      if (highlighted.has(edge.from) && !highlighted.has(edge.to)) {
        highlighted.add(edge.to);
        changed = true;
      }
      if (highlighted.has(edge.to) && !highlighted.has(edge.from)) {
        highlighted.add(edge.from);
        changed = true;
      }
    }
  }
  return highlighted;
}
