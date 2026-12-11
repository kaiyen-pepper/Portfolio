"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "@/components/Tree.module.css";
import { Connectors } from "@/components/Connectors";
import { DetailDialog } from "@/components/DetailDialog";
import { NodeCard } from "@/components/NodeCard";
import { RelationshipList } from "@/components/RelationshipList";
import { TreeArt } from "@/components/TreeArt";
import type { PublicEdge, PublicNode } from "@/lib/public-content";
import { createTreeConnectors, type CardBounds, type TreeConnector } from "@/lib/tree-connectors";
import { getApprovedNodeEdges, getHighlightedNodeIds, getTreeNodes, type PositionedNode, type TreeTier } from "@/lib/tree-layout";

const TIERS: TreeTier[] = ["canopy", "mid", "trunk"];
const TIER_LABELS: Record<TreeTier, string> = { canopy: "Canopy", mid: "Mid tree", trunk: "Trunk" };

export function Tree({ nodes, edges }: { nodes: PublicNode[]; edges: PublicEdge[] }) {
  const treeNodes = useMemo(() => getTreeNodes(nodes), [nodes]);
  const approvedEdges = useMemo(() => getApprovedNodeEdges(edges), [edges]);
  const [selectedNode, setSelectedNode] = useState<PositionedNode | null>(null);
  const [connectors, setConnectors] = useState<TreeConnector[]>([]);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const treeRef = useRef<HTMLElement>(null);
  const cardRefs = useRef(new Map<string, HTMLElement>());
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);
  const highlightedIds = useMemo(
    () => getHighlightedNodeIds(selectedNode?.id ?? null, treeNodes, approvedEdges),
    [selectedNode, treeNodes, approvedEdges],
  );
  const relatedNodeIds = new Set(approvedEdges.flatMap((edge) => [edge.from, edge.to]));

  const setCardRef = useCallback((id: string, element: HTMLElement | null) => {
    if (element) cardRefs.current.set(id, element);
    else cardRefs.current.delete(id);
  }, []);

  useEffect(() => {
    if (!selectedNode && returnFocusRef.current) {
      returnFocusRef.current.focus();
      returnFocusRef.current = null;
    }
  }, [selectedNode]);

  useEffect(() => {
    const root = treeRef.current;
    if (!root) return;
    let frame = 0;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const selectedId = selectedNode?.id ?? null;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rootBounds = root.getBoundingClientRect();
        const width = root.clientWidth;
        const height = root.scrollHeight;
        const mobile = width <= 720;
        const bounds = new Map<string, CardBounds>();
        for (const node of treeNodes) {
          const card = cardRefs.current.get(node.id);
          if (!card) continue;
          const rect = card.getBoundingClientRect();
          bounds.set(node.id, {
            left: rect.left - rootBounds.left + root.scrollLeft,
            right: rect.right - rootBounds.left + root.scrollLeft,
            top: rect.top - rootBounds.top + root.scrollTop,
            bottom: rect.bottom - rootBounds.top + root.scrollTop,
          });
          if (reduceMotion.matches) {
            card.style.removeProperty("transform");
            card.style.opacity = selectedId && !highlightedIds.has(node.id) ? "0.45" : "";
          } else {
            const center = (rect.top + rect.bottom) / 2;
            const progress = Math.max(0, 1 - Math.abs(center - window.innerHeight * 0.5) / (window.innerHeight * 0.6));
            const eased = progress * progress * (3 - 2 * progress);
            const scale = 0.5 + 0.5 * eased;
            const rotation = mobile ? 0 : (node.side === "right" ? 1 : -1) * (1 - eased) * 7;
            card.style.transform = `scale(${scale}) rotate(${rotation}deg)`;
            const dimmer = selectedId && !highlightedIds.has(node.id) ? 0.45 : 1;
            card.style.opacity = String((0.35 + 0.65 * eased) * dimmer);
          }
        }
        setCanvasSize({ width, height });
        setConnectors(createTreeConnectors(treeNodes, approvedEdges, bounds, width / 2, mobile));
      });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(root);
    for (const card of cardRefs.current.values()) observer.observe(card);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    reduceMotion.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      reduceMotion.removeEventListener("change", update);
    };
  }, [treeNodes, approvedEdges, selectedNode, highlightedIds]);

  return (
    <>
      <section aria-label="Project tree" className={styles.treeCanvas} ref={treeRef}>
        <TreeArt />
        <Connectors connectors={connectors} highlightedIds={highlightedIds} height={canvasSize.height} width={canvasSize.width} />
        <div className={styles.treeLevels}>
          {TIERS.map((tier) => {
            const tierNodes = treeNodes.filter((node) => node.tier === tier);
            if (!tierNodes.length) return null;
            return (
              <section aria-label={`${TIER_LABELS[tier]} projects`} className={styles.treeLevel} key={tier}>
                {(["left", "center", "right"] as const).map((side) => side === "center" ? (
                  <div aria-hidden="true" className={styles.treeCenter} key="center" />
                ) : (
                  <ul className={`${styles.treeSide} ${side === "left" ? styles.sideLeft : styles.sideRight}`} key={side}>
                    {tierNodes.filter((node) => node.side === side).map((node) => (
                      <li key={node.id}>
                        <NodeCard
                          cardRef={(element) => setCardRef(node.id, element)}
                          dimmed={highlightedIds.size > 0 && !highlightedIds.has(node.id)}
                          node={node}
                          onSelect={(selected, opener) => {
                            returnFocusRef.current = opener;
                            setSelectedNode(selected);
                          }}
                          selected={selectedNode?.id === node.id}
                        />
                      </li>
                    ))}
                  </ul>
                ))}
              </section>
            );
          })}
        </div>
      </section>
      <section aria-labelledby="tree-relationships-heading" className={styles.relationshipIndex}>
        <h2 id="tree-relationships-heading">Approved project relationships</h2>
        <ul className={styles.relationshipList}>
          {nodes.filter((node) => relatedNodeIds.has(node.id)).map((node) => (
            <li className={styles.relationshipItem} key={node.id}><RelationshipList node={node} edges={approvedEdges} nodes={nodes} /></li>
          ))}
        </ul>
      </section>
      <DetailDialog node={selectedNode} onDismiss={() => setSelectedNode(null)} />
    </>
  );
}
