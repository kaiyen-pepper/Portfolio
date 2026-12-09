import Link from "next/link";
import type { PublicEdge, PublicNode } from "@/lib/public-content";

export function RelationshipList({ node, edges, nodes, basePath = "" }: { node: PublicNode; edges: PublicEdge[]; nodes: PublicNode[]; basePath?: string }) {
  const related = edges.filter((edge) => edge.from === node.id || edge.to === node.id);
  if (!related.length) return null;

  return (
    <section className="relationships" aria-labelledby={`relationships-${node.id}`}>
      <h4 id={`relationships-${node.id}`}>Related work</h4>
      <ul>
        {related.map((edge) => {
          const otherId = edge.from === node.id ? edge.to : edge.from;
          const other = nodes.find((candidate) => candidate.id === otherId);
          if (!other) return null;
          const relationship = edge.kind === "led_to" ? `${edge.from === node.id ? "Leads to" : "Follows"}: ${edge.label}` : `${edge.kind}: ${edge.label}`;
          return <li key={edge.id}><span>{relationship}</span> · <Link href={`${basePath}#${other.id}`}>{other.title}</Link></li>;
        })}
      </ul>
    </section>
  );
}
