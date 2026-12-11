"use client";

import { NodeCard } from "@/components/NodeCard";
import type { PublicNode } from "@/lib/public-content";

export function WorkView({
  nodes,
  selectedId,
  highlightedIds,
  onSelect,
}: {
  nodes: PublicNode[];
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
        </li>
      ))}
    </ol>
  );
}
