"use client";

import { NodeCard } from "@/components/NodeCard";
import { RelationshipList } from "@/components/RelationshipList";
import type { PublicEdge, PublicNode } from "@/lib/public-content";

export function WorkView({
  nodes,
  edges,
  selectedId,
  highlightedIds,
  onSelect,
}: {
  nodes: PublicNode[];
  edges: PublicEdge[];
  selectedId: string | null;
  highlightedIds: ReadonlySet<string>;
  onSelect: (node: PublicNode, opener: HTMLButtonElement) => void;
}) {
  return (
    <ol className={`node-list work-list${selectedId ? " has-selection" : ""}`}>
      {nodes.map((node) => (
        <li id={node.id} key={node.id}>
          <NodeCard
            node={node}
            selected={selectedId === node.id}
            dimmed={Boolean(selectedId) && !highlightedIds.has(node.id)}
            onSelect={onSelect}
          />
          <RelationshipList node={node} edges={edges} nodes={nodes} highlightedIds={highlightedIds} />
        </li>
      ))}
    </ol>
  );
}
