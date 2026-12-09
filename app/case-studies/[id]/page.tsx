import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RelationshipList } from "@/components/RelationshipList";
import { edges, getNode, nodes } from "@/lib/public-content";

export const dynamicParams = false;

export function generateStaticParams() {
  return nodes.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const node = getNode(id);
  return node ? { title: `${node.title} · Portfolio` } : {};
}

export default async function CaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const node = getNode(id);
  if (!node) notFound();

  const sourcePath = path.join(process.cwd(), "content", "case-studies", `${node.id}.mdx`);
  const document = readFileSync(sourcePath, "utf8");
  const paragraphs = document.split(/\n\s*\n/).map((part) => part.trim()).filter((part) => part && !part.startsWith("# "));

  return (
    <main className="page-shell case-study">
      <p className="eyebrow">Case study</p>
      <h1>{node.title}</h1>
      <section className="case-summary" aria-label="At a glance">
        {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        <p className="node-meta"><span>{node.status === "in-development" ? "In development" : node.status === "shipped" ? "Shipped" : "Planned"}</span><span>Result: {node.result}</span></p>
        <p className="node-source">Source: {node.source}</p>
        {node.links?.filter((link) => link.visibility === "public").map((link) => <a className="evidence-link" href={link.url} key={link.url} target="_blank" rel="noreferrer">{link.label}</a>)}
      </section>
      <RelationshipList node={node} edges={edges} nodes={nodes} basePath="/" />
      <p className="back-link"><Link href="/">Back to all work</Link></p>
    </main>
  );
}
