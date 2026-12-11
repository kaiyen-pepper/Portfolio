import { Tree } from "@/components/Tree";
import type { PublicEdge, PublicNode } from "@/lib/public-content";

export function BranchList({ nodes, edges }: { nodes: PublicNode[]; edges: PublicEdge[] }) {
  return <Tree nodes={nodes} edges={edges} />;
}
