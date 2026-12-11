import type { PublicEdge } from "@/lib/public-content";
import type { PositionedNode, TreeSide } from "@/lib/tree-layout";

export interface CardBounds {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export interface TreeConnector {
  id: string;
  d: string;
  kind: "branch" | "parent" | "approved";
  nodeIds: string[];
}

function cardAnchor(bounds: CardBounds, side: TreeSide, mobile: boolean) {
  if (mobile) return { x: (bounds.left + bounds.right) / 2, y: bounds.bottom };
  return { x: side === "left" ? bounds.right : bounds.left, y: (bounds.top + bounds.bottom) / 2 };
}

export function createTreeConnectors(
  nodes: PositionedNode[],
  edges: PublicEdge[],
  boundsById: Map<string, CardBounds>,
  trunkX: number,
  mobile: boolean,
): TreeConnector[] {
  const connectors: TreeConnector[] = [];
  const nodesById = new Map(nodes.map((node) => [node.id, node]));
  const parentPairs = new Set<string>();
  const approvedPairs = new Set(edges.filter((edge) => edge.approved === "yes").map((edge) => `${edge.from}->${edge.to}`));

  for (const node of nodes) {
    const bounds = boundsById.get(node.id);
    if (!bounds) continue;
    const start = cardAnchor(bounds, node.side, mobile);
    const controlX = (start.x + trunkX) / 2;
    connectors.push({
      id: `branch:${node.id}`,
      kind: "branch",
      nodeIds: [node.id],
      d: mobile
        ? `M ${start.x} ${start.y} Q ${controlX} ${start.y + 40}, ${trunkX} ${start.y + 70}`
        : `M ${start.x} ${start.y} C ${controlX} ${start.y}, ${controlX} ${start.y}, ${trunkX} ${start.y}`,
    });

    if (!node.parentNodeId) continue;
    const parent = nodesById.get(node.parentNodeId);
    const parentBounds = boundsById.get(node.parentNodeId);
    if (!parent || !parentBounds) continue;
    const end = cardAnchor(parentBounds, parent.side, mobile);
    const pairKey = `${node.id}->${parent.id}`;
    parentPairs.add(pairKey);
    const middleY = (start.y + end.y) / 2;
    connectors.push({
      id: `parent:${pairKey}`,
      kind: approvedPairs.has(pairKey) ? "approved" : "parent",
      nodeIds: [node.id, parent.id],
      d: `M ${start.x} ${start.y} C ${trunkX} ${start.y}, ${trunkX} ${middleY}, ${end.x} ${end.y}`,
    });
  }

  for (const edge of edges) {
    if (edge.approved !== "yes" || parentPairs.has(`${edge.from}->${edge.to}`)) continue;
    const from = nodesById.get(edge.from);
    const to = nodesById.get(edge.to);
    const fromBounds = boundsById.get(edge.from);
    const toBounds = boundsById.get(edge.to);
    if (!from || !to || !fromBounds || !toBounds) continue;
    const start = cardAnchor(fromBounds, from.side, mobile);
    const end = cardAnchor(toBounds, to.side, mobile);
    const controlX = (start.x + end.x) / 2;
    connectors.push({
      id: `approved:${edge.id}`,
      kind: "approved",
      nodeIds: [from.id, to.id],
      d: `M ${start.x} ${start.y} C ${controlX} ${start.y}, ${controlX} ${end.y}, ${end.x} ${end.y}`,
    });
  }

  return connectors;
}
