"use client";

import { useEffect, useRef } from "react";
import { NodeCard } from "@/components/NodeCard";
import { RelationshipList } from "@/components/RelationshipList";
import type { PublicEdge, PublicNode } from "@/lib/public-content";

export function TreeView({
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
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const cards = Array.from(list.querySelectorAll<HTMLButtonElement>(".node-card"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduceMotion.matches) {
        cards.forEach((card) => {
          card.style.removeProperty("transform");
          card.style.removeProperty("opacity");
        });
        return;
      }
      const viewportHeight = window.innerHeight;
      cards.forEach((card) => {
        card.style.transform = "none";
        const center = card.getBoundingClientRect().top + card.offsetHeight / 2;
        const position = Math.max(0, 1 - Math.abs(center - viewportHeight * 0.5) / (viewportHeight * 0.6));
        const eased = position * position * (3 - 2 * position);
        card.style.transform = `scale(${0.5 + 0.5 * eased})`;
        const opacity = 0.35 + 0.65 * eased;
        card.style.opacity = String(card.classList.contains("is-dimmed") ? Math.min(0.45, opacity) : opacity);
      });
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduceMotion.addEventListener("change", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduceMotion.removeEventListener("change", schedule);
    };
  }, [nodes, selectedId, highlightedIds]);

  return (
    <ol ref={listRef} className={`node-list tree-list${selectedId ? " has-selection" : ""}`}>
      {nodes.map((node) => (
        <li key={node.id} id={node.id} className="tree-item">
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
