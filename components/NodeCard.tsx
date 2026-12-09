import Link from "next/link";
import type { PublicNode } from "@/lib/public-content";

function statusLabel(status: PublicNode["status"]): string {
  return status === "in-development" ? "In development" : status === "shipped" ? "Shipped" : "Planned";
}

export function NodeCard({ node }: { node: PublicNode }) {
  return (
    <article id={node.id} className="node-card">
      <h3><Link href={`/case-studies/${node.id}`}>{node.title}</Link></h3>
      <p>{node.one_line}</p>
      <p className="node-meta"><span>{statusLabel(node.status)}</span><span>Result: {node.result}</span></p>
      <p className="node-source">Source: {node.source}</p>
      {node.links?.filter((link) => link.visibility === "public").map((link) => (
        <a className="evidence-link" href={link.url} key={link.url} target="_blank" rel="noreferrer">{link.label}</a>
      ))}
    </article>
  );
}
