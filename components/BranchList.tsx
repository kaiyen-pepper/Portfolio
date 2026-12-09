import { NodeCard } from "@/components/NodeCard";
import { RelationshipList } from "@/components/RelationshipList";
import type { PublicEdge, PublicNode } from "@/lib/public-content";

export function BranchList({ nodes, edges }: { nodes: PublicNode[]; edges: PublicEdge[] }) {
  return (
    <ol className="node-list">
      {nodes.map((node) => (
        <li key={node.id}>
          <NodeCard node={node} />
          <RelationshipList node={node} edges={edges} nodes={nodes} />
        </li>
      ))}
    </ol>
  );
}
