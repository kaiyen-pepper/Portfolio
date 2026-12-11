"use client";

import { useEffect, useRef } from "react";
import { NodeCard } from "@/components/NodeCard";
import type { PublicEdge, PublicNode } from "@/lib/public-content";
import { getProjectTier, getTreePlacement } from "@/lib/tree-layout";

const leafColors = ["var(--color-tree-leaf)", "var(--color-tree-leaf-light)", "var(--color-tree-leaf-dark)"];
const canopyLeaves = Array.from({ length: 46 }, (_, index) => {
  const angle = index * 2.399;
  const spread = Math.sqrt((index + 1) / 46);
  return {
    cx: 600 + Math.cos(angle) * spread * 560,
    cy: 240 + Math.sin(angle) * spread * 220,
    radius: 38 + (index % 4) * 6,
    color: leafColors[index % leafColors.length],
  };
});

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
  const canvasRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const stubRefs = useRef<Record<string, SVGPathElement | null>>({});
  const edgeRefs = useRef<Record<string, SVGPathElement | null>>({});

  useEffect(() => {
    const canvas = canvasRef.current;
    const list = listRef.current;
    const svg = svgRef.current;
    if (!canvas || !list || !svg) return;

    const updateConnectors = () => {
      const canvasRect = canvas.getBoundingClientRect();
      if (!canvasRect.width || !canvasRect.height) return;
      const width = canvasRect.width;
      const height = canvasRect.height;
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      const trunkX = width / 2;
      const cards = new Map<string, { element: HTMLButtonElement; rect: DOMRect; leftSide: boolean }>();

      for (const node of nodes) {
        const item = list.querySelector<HTMLElement>(`#${CSS.escape(node.id)}`);
        const card = item?.querySelector<HTMLButtonElement>(".node-card");
        if (!item || !card) continue;
        const previousTransform = card.style.transform;
        card.style.transform = "none";
        const rect = card.getBoundingClientRect();
        card.style.transform = previousTransform;
        const leftSide = item.classList.contains("tree-item--canopy-left") || item.classList.contains("tree-item--mid-left") || item.classList.contains("tree-item--trunk-left");
        cards.set(node.id, { element: card, rect, leftSide });

        const startX = (leftSide ? rect.right : rect.left) - canvasRect.left;
        const startY = rect.bottom - canvasRect.top - 8;
        const targetX = trunkX + (leftSide ? -32 : 32);
        const endY = startY + Math.min(64, Math.max(36, height * 0.04));
        const stub = stubRefs.current[node.id];
        stub?.setAttribute("d", `M ${startX} ${startY} Q ${(startX + targetX) / 2} ${startY + 12} ${targetX} ${endY}`);
      }

      for (const edge of edges) {
        const path = edgeRefs.current[edge.id];
        const from = cards.get(edge.from);
        const to = cards.get(edge.to);
        if (!path || !from || !to) continue;
        const mobile = window.matchMedia("(max-width: 740px)").matches;
        const fromX = (mobile ? from.rect.left + from.rect.width / 2 : from.leftSide ? from.rect.right - 8 : from.rect.left + 8) - canvasRect.left;
        const fromY = from.rect.bottom - canvasRect.top - 8;
        const toX = (mobile ? to.rect.left + to.rect.width / 2 : to.leftSide ? to.rect.right - 8 : to.rect.left + 8) - canvasRect.left;
        const toY = to.rect.top - canvasRect.top + 8;
        const bend = Math.max(48, Math.abs(toY - fromY) * 0.28);
        const pull = mobile ? 0 : from.leftSide ? 74 : -74;
        path.setAttribute("d", `M ${fromX} ${fromY} C ${fromX + pull} ${fromY + bend}, ${toX + pull} ${toY - bend}, ${toX} ${toY}`);
      }
    };

    const cards = Array.from(list.querySelectorAll<HTMLButtonElement>(".node-card"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const updateScale = () => {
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
        const side = card.closest<HTMLElement>(".tree-item")?.classList.contains("tree-item--canopy-right") || card.closest<HTMLElement>(".tree-item")?.classList.contains("tree-item--mid-right") ? 1 : -1;
        card.style.transform = `scale(${0.5 + 0.5 * eased}) rotate(${side * (1 - eased) * 5}deg)`;
        const opacity = 0.35 + 0.65 * eased;
        card.style.opacity = String(card.classList.contains("is-dimmed") ? Math.min(0.45, opacity) : opacity);
      });
    };
    const scheduleScale = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScale);
    };

    updateConnectors();
    updateScale();
    window.addEventListener("scroll", scheduleScale, { passive: true });
    window.addEventListener("resize", updateConnectors);
    window.addEventListener("resize", scheduleScale);
    reduceMotion.addEventListener("change", scheduleScale);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleScale);
      window.removeEventListener("resize", updateConnectors);
      window.removeEventListener("resize", scheduleScale);
      reduceMotion.removeEventListener("change", scheduleScale);
    };
  }, [nodes, edges, selectedId, highlightedIds]);

  const visibleNodes = nodes.filter((node) => getTreePlacement(node.id));

  return (
    <div className="tree-canvas" ref={canvasRef}>
      <svg ref={svgRef} className="tree-art" viewBox="0 0 1200 1600" aria-hidden="true" preserveAspectRatio="none">
        <g className="tree-canopy">
          {canopyLeaves.map((leaf, index) => (
            <circle key={index} cx={leaf.cx} cy={leaf.cy} r={leaf.radius} fill={leaf.color} />
          ))}
        </g>
        <g className="tree-limbs">
          <path d="M600 500 C485 388 400 340 306 278 M600 500 C715 385 806 332 896 264 M600 534 C475 506 382 470 294 422 M600 540 C724 510 824 464 918 405" />
        </g>
        <path className="tree-trunk-art" d="M552 382 C552 680 584 980 510 1338 L692 1338 C615 980 650 682 648 382 Z" />
        <g className="tree-bark">
          <path d="M574 472 Q598 580 580 710 M624 470 Q605 602 632 742 M570 790 Q596 888 573 1008 M630 804 Q604 922 632 1052 M566 1090 Q592 1184 565 1272 M631 1092 Q608 1206 636 1292" />
        </g>
        <g className="tree-roots">
          <path d="M540 1325 Q442 1387 358 1504 M562 1328 Q510 1400 480 1534 M584 1330 Q563 1420 562 1550 M608 1330 Q630 1417 637 1548 M633 1328 Q692 1400 730 1538 M656 1325 Q760 1374 850 1490 M520 1335 Q438 1358 316 1430 M680 1335 Q774 1362 900 1425" />
        </g>
        <g className="tree-stubs">
          {nodes.map((node) => (
            <path key={node.id} ref={(element) => { stubRefs.current[node.id] = element; }} className="tree-stub" />
          ))}
        </g>
        <g className="tree-relationships">
          {edges.map((edge) => (
            <path
              key={edge.id}
              ref={(element) => { edgeRefs.current[edge.id] = element; }}
              className={`tree-relationship${highlightedIds.has(edge.from) && highlightedIds.has(edge.to) ? " is-highlighted" : ""}`}
            />
          ))}
        </g>
      </svg>
      <ol ref={listRef} className={`node-list tree-list${selectedId ? " has-selection" : ""}`}>
        {visibleNodes.map((node) => {
          const placement = getTreePlacement(node.id);
          if (!placement) return null;
          return (
          <li id={node.id} key={node.id} className={`tree-item tree-item--${placement}`}>
            <NodeCard
              node={node}
              selected={selectedId === node.id}
              dimmed={Boolean(selectedId) && !highlightedIds.has(node.id)}
              onSelect={onSelect}
            />
          </li>
          );
        })}
      </ol>
    </div>
  );
}
