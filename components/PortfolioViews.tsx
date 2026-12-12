"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { DetailDialog } from "@/components/DetailDialog";
import { TreeView } from "@/components/TreeView";
import { WorkView } from "@/components/WorkView";
import type { PublicEdge, PublicNode } from "@/lib/public-content";
import { OWNER_NAME } from "@/lib/site-config";

function highlightedBranch(nodeId: string | null, edges: PublicEdge[]): ReadonlySet<string> {
  if (!nodeId) return new Set();
  const branch = new Set([nodeId]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const edge of edges) {
      if (edge.kind !== "led_to") continue;
      if (branch.has(edge.from) && !branch.has(edge.to)) {
        branch.add(edge.to);
        changed = true;
      }
      if (branch.has(edge.to) && !branch.has(edge.from)) {
        branch.add(edge.from);
        changed = true;
      }
    }
  }
  return branch;
}

export function PortfolioViews({ nodes, edges, children }: { nodes: PublicNode[]; edges: PublicEdge[]; children: ReactNode }) {
  const [view, setView] = useState<"tree" | "work">("tree");
  const [selectedNode, setSelectedNode] = useState<PublicNode | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const branch = highlightedBranch(selectedNode?.id ?? null, edges);

  useEffect(() => {
    if (!selectedNode && openerRef.current) {
      openerRef.current.focus();
      openerRef.current = null;
    }
  }, [selectedNode]);

  const onSelect = (node: PublicNode, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    setSelectedNode(node);
  };

  return (
    <>
      <nav className="primary-nav" aria-label="Primary">
        <a className="brand" href="#top" aria-label="Portfolio home">{OWNER_NAME}</a>
        <button type="button" className="view-tab" aria-pressed={view === "tree"} onClick={() => setView("tree")}>
          Tree
        </button>
        <button type="button" className="view-tab" aria-pressed={view === "work"} onClick={() => setView("work")}>
          Work
        </button>
      </nav>
      {children}
      <main className="page-shell" id="tree">
        <section aria-label={view === "tree" ? "Tree view" : "Work view"}>
          {view === "tree" ? (
            <TreeView nodes={nodes} edges={edges} selectedId={selectedNode?.id ?? null} highlightedIds={branch} onSelect={onSelect} />
          ) : (
            <>
              <h2 className="section-heading">Selected work</h2>
              <WorkView nodes={nodes} selectedId={selectedNode?.id ?? null} highlightedIds={branch} onSelect={onSelect} />
            </>
          )}
        </section>
      </main>
      <DetailDialog node={selectedNode} nodes={nodes} edges={edges} onDismiss={() => setSelectedNode(null)} />
    </>
  );
}
